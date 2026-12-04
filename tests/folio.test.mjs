import test from "node:test";
import assert from "node:assert/strict";
import { readFile, mkdtemp, rm, readdir } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { topics, routes, validEdition, getEdition, setEdition, resetEdition, isCustomEdition } from "../dist/edition.mjs";
import fallbackEdition from "../dist/fallback.mjs";
import { initial, runSample, emptyInterestWeights, applyFeedback, rankStories, buildProfileExport } from "../dist/model.mjs";
import { discover, classify, selectCandidates } from "../dist/discovery.mjs";
import { courses, readingProgress, paperUrlKey, resolvePaperUrl, setPaperUrlOverride } from "../dist/papers.mjs";
import { buildVerificationPrompt, formatObsidianMarkdown, obsidianFilename, normalizeURL, OBSIDIAN_INBOX_PATH, getObsidianInboxPath, setObsidianInboxPath } from "../dist/notebook.mjs";
import { parseFeedXml, dedupeCandidates, selectEditionStories, toEditionDocument, buildEdition, isJapaneseText, localizeDocuments, formatHeadline, updateEditionArchive, decodeEntities, MAX_NEWS_TITLE_LEN, MAX_PAPER_TITLE_LEN, MAX_CLAIM_LEN } from "../scripts/build-edition.mjs";
import { syncNotesToObsidian, resolveObsidianOutDir } from "../scripts/sync-obsidian.mjs";
import {
  THEMES, normalizeTheme, resolveEffectiveTheme,
  markStoryRead, pagerDotState,
  WATCH_PRESETS, addDaysToDate, daysBetween, normalizeWatchReminders,
  upsertWatchReminder, completeWatchReminder, snoozeWatchReminder, removeWatchReminder, partitionWatchReminders,
  isEnglishPrimarySource, buildGoogleTranslateUrl, buildEnglishReadingCoachPrompt,
  classifyCardSwipe, searchWorkspace, KEYBOARD_SHORTCUTS,
} from "../dist/features.mjs";

function memoryStorage() {
  const map = new Map();
  return {
    getItem: k => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: k => map.delete(k),
  };
}

test("topics are reorganized into 3 non-overlapping categories and edition data uses 1 primary topic + tags", async () => {
  assert.deepEqual(Object.keys(topics), ["tech", "economy", "world"]);
  const raw = await readFile(new URL("../dist/data/edition.json", import.meta.url), "utf8");
  const json = JSON.parse(raw);

  assert.equal(validEdition(json), true);
  assert.equal(validEdition(fallbackEdition), true);
  for (const doc of json.documents) {
    assert.equal(doc.topics.length, 1, `Expected single primary topic for ${doc.id}`);
    assert.ok(Object.hasOwn(topics, doc.topics[0]), `Invalid topic ${doc.topics[0]}`);
    assert.ok(Array.isArray(doc.tags) && doc.tags.length >= 1, `Missing tags for ${doc.id}`);
  }
  const coveredTopics = new Set(json.documents.map(d => d.topics[0]));
  assert.deepEqual([...coveredTopics].sort(), ["economy", "tech", "world"]);
  for (const t of Object.keys(topics)) {
    const expected = json.documents.filter(d => d.topics[0] === t).length;
    const proposal = structuredClone(initial.proposals[0]);
    proposal.collect.topic = t;
    proposal.collect.sources = [...new Set(routes(t).map(r => r[2]))];
    const sample = runSample(proposal, json.issueDate);
    assert.equal(sample.shown.length, expected, `All ${t} stories should pass runSample`);
  }
});

test("validEdition preserves backward compatibility with legacy edition schema", () => {
  const legacy = {
    issueDate: "2026-12-02",
    documents: [
      {
        id: "legacy-1",
        topics: ["tech"],
        subfield: "エージェント",
        kind: "research",
        publisher: "Example Lab",
        title: "Legacy format article",
        claim: "A legacy claim without optional fields.",
        insight: "Still works cleanly.",
        limit: "None.",
        url: "https://example.com/legacy",
        excerpt: "legacy",
        fit: [80, 70, 60],
        publishedAt: "2026-12-01",
        eventDate: "2026-12-01",
        channel: "official",
        judgment: "正確",
        scores: { reach: 80, severity: 75, urgency: 70 },
        evidence: [{ publisher: "Example Lab", url: "https://example.com/legacy", result: "support" }],
      },
    ],
  };
  assert.equal(validEdition(legacy), true);
});

test("validEdition rejects unsafe URLs, removed topics, and invalid structured fields", () => {
  const base = structuredClone(fallbackEdition);

  const badUrl = structuredClone(base);
  badUrl.documents[0].url = "javascript:alert(1)";
  assert.equal(validEdition(badUrl), false);

  const badTopic = structuredClone(base);
  badTopic.documents[0].topics = ["market"];
  assert.equal(validEdition(badTopic), false);

  const badGrade = structuredClone(base);
  badGrade.documents[0].grade = "Z";
  assert.equal(validEdition(badGrade), false);

  const badMode = structuredClone(base);
  badMode.documents[0].selection_mode = "random";
  assert.equal(validEdition(badMode), false);

  const badTags = structuredClone(base);
  badTags.documents[0].tags = [123];
  assert.equal(validEdition(badTags), false);
});

test("setEdition and resetEdition dynamically switch active edition for runSample", async () => {
  const custom = {
    issueDate: "2026-12-03",
    documents: [
      {
        id: "custom-1",
        topics: ["tech"],
        tags: ["カスタム"],
        subfield: "エージェント",
        kind: "research",
        publisher: "Custom Lab",
        grade: "S",
        selection_mode: "interest",
        title: "カスタムブリーフィング記事",
        claim: "カスタム記事の主張",
        insight: "影響",
        limit: "検証範囲",
        url: "https://example.com/custom-1",
        excerpt: "custom",
        fit: [90, 80, 70],
        publishedAt: "2026-12-03",
        eventDate: "2026-12-03",
        channel: "official",
        judgment: "正確",
        scores: { reach: 90, severity: 85, urgency: 80 },
        evidence: [{ publisher: "Custom Lab", url: "https://example.com/custom-1", result: "support" }],
      },
    ],
  };

  try {
    setEdition(custom, false);
    assert.equal(isCustomEdition(), true);
    assert.equal(getEdition().issueDate, "2026-12-03");
    const result = runSample(initial.proposals[0]);
    assert.equal(result.shown.length, 1);
    assert.equal(result.shown[0].record_id, "custom-1");
  } finally {
    await resetEdition();
    assert.equal(isCustomEdition(), false);
  }
});

test("applyFeedback, rankStories (7:3), and buildProfileExport work together", () => {
  let weights = emptyInterestWeights();
  const docA = { id: "a", topics: ["tech"], subfield: "エージェント", publisher: "OpenAI", tags: ["SDK"], grade: "A" };
  const docB = { id: "b", topics: ["tech"], subfield: "エージェント", publisher: "OpenAI", tags: ["SDK"], grade: "B" };
  const docC = { id: "c", topics: ["tech"], subfield: "ハードウェア", publisher: "NVIDIA", tags: ["半導体"], grade: "S" };
  const docD = { id: "d", topics: ["tech"], subfield: "モデル・研究", publisher: "SpamSource", tags: ["研究"], grade: "B" };

  weights = applyFeedback(weights, docA, "useful");
  assert.equal(weights.feedback.a, "useful");
  assert.equal(weights.subfields["エージェント"], 1);
  assert.equal(weights.tags["SDK"], 1);
  assert.equal(weights.sources["OpenAI"], 1);

  const toggledOff = applyFeedback(weights, docA, "useful");
  assert.equal(toggledOff.feedback.a, undefined);
  assert.equal(toggledOff.subfields["エージェント"], undefined);

  weights = applyFeedback(weights, docD, "dismiss");
  assert.equal(weights.feedback.d, "dismiss");

  const records = [
    { record_id: "a", document: docA, personal_score: 88, impact_score: 80 },
    { record_id: "b", document: docB, personal_score: 84, impact_score: 70 },
    { record_id: "c", document: docC, personal_score: 65, impact_score: 95 },
    { record_id: "d", document: docD, personal_score: 90, impact_score: 75 },
  ];

  const ranked = rankStories(records, weights);
  assert.equal(ranked.length, 4);
  const active = ranked.slice(0, 3);
  assert.equal(active.filter(r => r.slot === "interest").length, 2);
  assert.equal(active.filter(r => r.slot === "explore").length, 1);
  assert.equal(active.find(r => r.slot === "explore").record_id, "c");
  assert.equal(ranked[3].record_id, "d");
  assert.equal(ranked[3].slot, "dismissed");

  // Profile export aggregates feedback + saved notebook items + blocked sources
  const heavilyDismissed = { ...weights, sources: { ...weights.sources, SpamSource: -3 } };
  const exported = buildProfileExport(heavilyDismissed, [{ kind: "NVIDIA", memo: "半導体 | 経済安保" }]);
  assert.equal(exported.schema_version, 1);
  assert.equal(exported.source_weights["NVIDIA"], 1);
  assert.equal(exported.tag_weights["半導体"], 1);
  assert.deepEqual(exported.blocked_sources, ["SpamSource"]);
});

test("buildVerificationPrompt generates structured Deep Research fact-check prompt for X posts", () => {
  const item = {
    title: "X投稿（@analyst）: 新型GPUが来月出荷",
    author: "@analyst",
    url: "https://x.com/analyst/status/1234567890",
    publishedAt: "2026-12-01",
    original: "新型GPUが来月20万基出荷されるらしい。",
    memo: "半導体 要確認",
    kind: "SNS・個人投稿",
  };
  const prompt = buildVerificationPrompt(item);
  assert.match(prompt, /@analyst/);
  assert.match(prompt, /https:\/\/x\.com\/analyst\/status\/1234567890/);
  assert.match(prompt, /新型GPUが来月20万基出荷されるらしい/);
  assert.match(prompt, /正確 \/ おおむね正確 \/ 一部誤り・ミスリーディング \/ 誤り \/ 情報不足・確認不能/);
});

test("formatObsidianMarkdown, obsidianFilename, configurable path, and syncNotesToObsidian export safely without overwriting", async () => {
  assert.equal(OBSIDIAN_INBOX_PATH, "~/Documents/Obsidian/Vault/00 Inbox");
  const storage = memoryStorage();
  assert.equal(getObsidianInboxPath(storage), OBSIDIAN_INBOX_PATH);
  setObsidianInboxPath("/vault/00 Inbox", storage);
  assert.equal(getObsidianInboxPath(storage), "/vault/00 Inbox");
  setObsidianInboxPath("", storage);
  assert.equal(getObsidianInboxPath(storage), OBSIDIAN_INBOX_PATH);

  assert.throws(() => resolveObsidianOutDir("", {}));
  assert.equal(resolveObsidianOutDir("", { OBSIDIAN_INBOX_DIR: path.join(os.tmpdir(), "env-inbox") }), path.resolve(path.join(os.tmpdir(), "env-inbox")));
  const item = {
    title: 'X投稿: "20万基稼働" の検証 / メモ',
    author: "@source",
    sourceType: "x",
    url: "https://x.com/source/status/999",
    publishedAt: "2026-12-01",
    savedAt: "2026-12-02T01:00:00Z",
    kind: "SNS・個人投稿",
    original: "既に20万基が稼働している。",
    memo: "半導体 | 経済安保",
    reviews: [
      {
        at: "2026-12-02T02:00:00Z",
        claimType: "事実",
        judgment: "一部誤り・ミスリーディング",
        claim: "20万基が稼働中",
        reason: "複数年の配備計画であり稼働済みではない。",
        evidence: "https://blogs.nvidia.com/blog/israel-ai-infrastructure-200k-plan/",
      },
    ],
  };

  const md = formatObsidianMarkdown(item);
  assert.ok(md.startsWith("---\n"));
  assert.match(md, /type: "x-post"/);
  assert.match(md, /status: "verified"/);
  assert.match(md, /\[\[Folio\]\]/);

  const filename = obsidianFilename(item);
  assert.ok(filename.startsWith("2026-12-01_"));
  assert.ok(filename.endsWith(".md"));

  const tmpDir = await mkdtemp(path.join(os.tmpdir(), "folio-obsidian-"));
  try {
    const first = await syncNotesToObsidian([item], tmpDir);
    assert.equal(first.written.length, 1);
    assert.equal(first.skipped.length, 0);
    const files = await readdir(tmpDir);
    assert.deepEqual(files, [filename]);

    // Second run must skip existing file without overwriting
    const second = await syncNotesToObsidian([item], tmpDir);
    assert.equal(second.written.length, 0);
    assert.equal(second.skipped.length, 1);
  } finally {
    await rm(tmpDir, { recursive: true, force: true });
  }
});

test("papers.mjs uses free MIT PDF for As We May Think and supports URL overrides while preserving original key", () => {
  const bush = courses.thinking.papers.find(p => p[0] === "As We May Think");
  assert.ok(bush);
  assert.equal(bush[4], "https://web.mit.edu/STS.035/www/PDFs/think.pdf");
  assert.equal(courses.thinking.papers.length, 16);

  const storage = memoryStorage();
  const orig = "https://ieeexplore.ieee.org/document/4075498";
  setPaperUrlOverride(orig, "https://example.org/free-tron.pdf", storage);
  assert.equal(storage.getItem(paperUrlKey(orig)), "https://example.org/free-tron.pdf");
  assert.equal(resolvePaperUrl(orig, storage), "https://example.org/free-tron.pdf");
  assert.throws(() => setPaperUrlOverride(orig, "javascript:alert(1)", storage));
  setPaperUrlOverride(orig, "", storage);
  assert.equal(resolvePaperUrl(orig, storage), orig);

  const start = readingProgress("thinking", []);
  assert.equal(start.position, 1);
  assert.equal(start.total, 16);
});

test("discovery.mjs classifies 3 topics, relaxes selectCandidates to 15, and handles partial HF failures", async () => {
  assert.equal(classify("Large language model inference"), "tech");
  assert.equal(classify("Monetary policy and inflation"), "economy");
  assert.equal(classify("Global trade and export controls"), "world");

  const now = new Date("2026-12-03T06:00:00Z");
  const manyRows = Array.from({ length: 18 }, (_, i) => ({
    title: `Large language model system study ${i + 1}`,
    url: `https://example.org/paper-${i + 1}`,
    source: `Source-${Math.floor(i / 4)}`,
    date: "2026-12-03",
    topic: "tech",
  }));
  const picked = selectCandidates(manyRows, "tech", now);
  assert.equal(picked.length, 15);

  const originalFetch = globalThis.fetch;
  let hfCalls = 0;
  globalThis.fetch = async (url) => {
    const href = String(url);
    if (href.includes("huggingface.co/api/daily_papers")) {
      hfCalls += 1;
      if (hfCalls === 1) {
        return {
          ok: true,
          json: async () => [
            { paper: { id: "2612.00001", title: "Large language model agentic benchmark", publishedAt: "2026-12-02T01:00:00Z" } },
          ],
        };
      }
      throw new Error("HF rate limit");
    }
    if (href.includes("api.crossref.org")) return { ok: true, json: async () => ({ message: { items: [] } }) };
    if (href.includes("pypi.org")) return { ok: true, json: async () => ({ info: { version: "1.0.1", package_url: "https://pypi.org/p/x" }, urls: [] }) };
    throw new Error("Unexpected URL: " + href);
  };

  try {
    const res = await discover("tech", new Date("2026-12-02T03:00:00Z"));
    assert.equal(hfCalls, 4);
    assert.equal(res.failed.includes("Hugging Face"), false);
    assert.equal(res.items.length, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("build-edition.mjs parses RSS/Atom XML, deduplicates, and selects 30 stories with 7:3 split per topic", async () => {
  const rssXml = `<rss><channel>
    <item>
      <title><![CDATA[OpenAI &amp; Agents SDK Release]]></title>
      <link>https://example.com/a?utm_source=rss</link>
      <description><![CDATA[<p>New agent SDK for reliable workflows.</p>]]></description>
      <pubDate>Wed, 02 Dec 2026 09:00:00 GMT</pubDate>
    </item>
  </channel></rss>`;
  const atomXml = `<feed>
    <entry>
      <title>EU Digital Policy Agreement</title>
      <link rel="alternate" href="https://example.eu/policy/1" />
      <summary>Provisional agreement reached on digital border systems.</summary>
      <updated>2026-12-02T10:00:00Z</updated>
    </entry>
  </feed>`;

  const rssItems = parseFeedXml(rssXml, { id: "r1", topic: "tech", kind: "engineering", publisher: "OpenAI", baseTags: ["AI基盤"] }, "2026-12-03");
  assert.equal(rssItems.length, 1);
  assert.equal(rssItems[0].title, "OpenAI & Agents SDK Release");
  assert.equal(rssItems[0].summary, "New agent SDK for reliable workflows.");

  const atomItems = parseFeedXml(atomXml, { id: "a1", topic: "world", kind: "government", publisher: "EU理事会", baseTags: ["欧州"] }, "2026-12-03");
  assert.equal(atomItems.length, 1);
  assert.equal(atomItems[0].url, "https://example.eu/policy/1");

  const deduped = dedupeCandidates([
    { title: "OpenAI Agents SDK Release", url: "https://example.com/a?utm_source=rss" },
    { title: "OpenAI Agents SDK Release", url: "https://example.com/a/" },
    { title: "OpenAI Agents SDK Release!", url: "https://example.com/duplicate-title" },
  ]);
  assert.equal(deduped.length, 1);

  // Build 15 candidates per topic (45 total) + 1 blocked source -> expect 30 stories (7 interest / 3 explore per topic)
  const topicSubjects = {
    tech: [
      "Quantum compiler release", "Neural chip fab expansion", "Autonomous coding benchmark",
      "Distributed inference runtime", "Memory bandwidth breakthrough", "Agent sandbox architecture",
      "Transformer quantization study", "Open weights evaluation suite", "Kernel scheduler patch",
      "Optical interconnect trial", "WebGPU shader pipeline", "Formal verification prover",
      "Edge NPU power telemetry", "Vector index compression", "Zero copy RPC protocol",
    ],
    economy: [
      "Eurozone consumer price index", "Central bank liquidity facility", "Semiconductor capex guidance",
      "Corporate bond issuance surge", "Retail sales quarterly revision", "Manufacturing PMI rebound",
      "Sovereign yield curve shift", "Venture funding late stage", "Logistics freight index drop",
      "Household wage growth survey", "Commercial real estate refinancing", "Bank capital reserve rule",
      "Energy utility tariff filing", "Export revenue balance sheet", "Private credit default rate",
    ],
    world: [
      "Maritime treaty amendment", "Solar grid capacity outlook", "Arctic shipping corridor report",
      "Urban transit electrification", "Biotech patent framework", "Satellite spectrum allocation",
      "Deep sea cable resilience", "Cross border data accord", "Outbound investment screening",
      "Digital border credential", "Disaster risk data portal", "Critical mineral stockpiling",
      "Carbon border adjustment", "Regional trade customs pact", "Humanitarian aid logistics",
    ],
  };
  const mockCandidates = [];
  for (const [topic, kind] of [["tech", "engineering"], ["economy", "government"], ["world", "org"]]) {
    for (let i = 1; i <= 15; i += 1) {
      mockCandidates.push({
        title: `${topicSubjects[topic][i - 1]} update #${i}`,
        url: `https://example.org/${topic}/${i}`,
        summary: `Detailed primary release summary number ${i} for ${topic}.`,
        publishedAt: "2026-12-03",
        topic,
        kind,
        publisher: i <= 8 ? `Preferred-${topic}-${i % 3}` : `Novel-${topic}-${i % 3}`,
        tags: i <= 8 ? ["半導体", "エージェント"] : ["新規領域"],
        subfield: i <= 8 ? "エージェント" : "未開拓分野",
      });
    }
    mockCandidates.push({
      title: `Blocked source story for ${topic}`,
      url: `https://blocked.example/${topic}/1`,
      summary: "Should be excluded.",
      publishedAt: "2026-12-03",
      topic,
      kind,
      publisher: "BlockedOrg",
      tags: ["半導体"],
    });
  }

  const profile = {
    schema_version: 1,
    topic_weights: { tech: 1, economy: 1, world: 1 },
    subfield_weights: { "エージェント": 3 },
    tag_weights: { "半導体": 3, "エージェント": 2 },
    source_weights: { "Preferred-tech-1": 2 },
    blocked_sources: ["BlockedOrg"],
  };

  const { selected, summaryByTopic } = selectEditionStories(mockCandidates, profile, { perTopic: 10, issueDate: "2026-12-03" });
  assert.equal(selected.length, 30);
  assert.equal(selected.some(s => s.publisher === "BlockedOrg"), false);

  for (const topic of ["tech", "economy", "world"]) {
    assert.equal(summaryByTopic[topic].selected, 10);
    assert.equal(summaryByTopic[topic].interest, 7);
    assert.equal(summaryByTopic[topic].explore, 3);
  }

  const edition = {
    issueDate: "2026-12-03",
    documents: selected.map(item => toEditionDocument(item, "2026-12-03")),
  };
  assert.equal(validEdition(edition), true);

  // Verify buildEdition continues even when one source fails
  const mockSources = [
    { id: "ok-rss", name: "Mock RSS", topic: "tech", kind: "engineering", publisher: "MockLab", type: "rss", url: "https://mock.test/rss", baseTags: ["AI"] },
    { id: "bad-rss", name: "Broken RSS", topic: "world", kind: "org", publisher: "Broken", type: "rss", url: "https://broken.test/rss", baseTags: [] },
  ];
  const report = await buildEdition({
    sources: mockSources,
    issueDate: "2026-12-03",
    writeOutput: false,
    translate: false,
    fetchImpl: async url => {
      if (String(url).includes("broken.test")) throw new Error("timeout");
      return { ok: true, text: async () => rssXml };
    },
  });
  assert.equal(report.edition.documents.length, 1);
  assert.equal(report.failedSources.length, 1);
  assert.equal(report.failedSources[0].name, "Broken RSS");

  // Verify zero-dependency Japanese localization preserves original_title and skips already-Japanese stories
  assert.equal(isJapaneseText("日銀当座預金増減要因"), true);
  assert.equal(isJapaneseText("OpenAI Releases New Agent SDK"), false);
  const localized = await localizeDocuments([
    { id: "en-1", publisher: "OpenAI", title: "OpenAI Releases New Agent SDK", claim: "OpenAIによる一次発表・公開資料：「OpenAI Releases New Agent SDK」。" },
    { id: "ja-1", publisher: "日本銀行", title: "日銀当座預金増減要因", claim: "日本銀行による公表資料。" },
  ], {
    fetchImpl: async () => ({
      ok: true,
      json: async () => [[["OpenAIが新しいエージェントSDKを公開", "OpenAI Releases New Agent SDK"]]],
    }),
  });
  assert.equal(localized[0].title, "OpenAIが新しいエージェントSDKを公開");
  assert.equal(localized[0].original_title, "OpenAI Releases New Agent SDK");
  assert.match(localized[0].claim, /公式公開資料/);
  assert.equal(localized[1].title, "日銀当座預金増減要因");
  assert.equal(localized[1].original_title, undefined);

  const compressed = formatHeadline("連邦準備制度理事会は、米国の銀行と信用組合が仲介業者を利用して連邦準備制度の即時決済インフラである FedNow を通じて資金を送金することを許可する規則を最終決定しました。", { kind: "government" });
  assert.ok(compressed.startsWith("米FRB、"));
  assert.ok(compressed.length <= MAX_NEWS_TITLE_LEN);
});

test("PWA manifest, PNG icons, sw.js cache, docs, workflows, and public privacy checks pass", async () => {
  const sw = await readFile(new URL("../dist/sw.js", import.meta.url), "utf8");
  assert.match(sw, /const cacheName = "folio-shell-pwa-v8";/);
  assert.match(sw, /SKIP_WAITING/);
  assert.match(sw, /self\.registration\.scope/);
  assert.match(sw, /\.\/manifest\.webmanifest/);
  assert.match(sw, /\.\/features\.mjs/);
  assert.match(sw, /\.\/data\/archive\/index\.json/);
  assert.match(sw, /\.\/icon-192\.png/);
  assert.match(sw, /\.\/icon-512\.png/);

  const manifest = JSON.parse(await readFile(new URL("../dist/manifest.webmanifest", import.meta.url), "utf8"));
  assert.equal(manifest.name, "Folio — Personal Intelligence Desk");
  assert.equal(manifest.short_name, "Folio");
  assert.equal(manifest.start_url, "./");
  assert.equal(manifest.scope, "./");
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.background_color, "#f8f7fa");
  assert.equal(manifest.theme_color, "#eeeaf7");
  assert.ok(manifest.icons.some(i => i.src === "./icon-192.png" && i.sizes === "192x192"));
  assert.ok(manifest.icons.some(i => i.src === "./icon-512.png" && i.sizes === "512x512"));

  for (const size of [192, 512]) {
    const png = await readFile(new URL(`../dist/icon-${size}.png`, import.meta.url));
    assert.deepEqual([...png.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
    assert.equal(png.readUInt32BE(16), size);
    assert.equal(png.readUInt32BE(20), size);
  }

  const indexHtml = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
  assert.match(indexHtml, /rel="manifest" href="\.\/manifest\.webmanifest"/);
  assert.match(indexHtml, /rel="apple-touch-icon" href="\.\/icon-192\.png"/);

  const rawEdition = JSON.parse(await readFile(new URL("../dist/data/edition.json", import.meta.url), "utf8"));
  assert.equal(rawEdition.documents.length, 30);
  assert.equal(rawEdition.documents.every(d => isJapaneseText(d.title)), true);
  // Ensure objective S/A/B/C distribution per topic (no S inflation; C grade exists)
  for (const t of Object.keys(topics)) {
    const docs = rawEdition.documents.filter(d => d.topics[0] === t);
    const counts = { S: 0, A: 0, B: 0, C: 0 };
    for (const d of docs) {
      counts[d.grade] = (counts[d.grade] || 0) + 1;
      const limit = d.kind === "research" ? MAX_PAPER_TITLE_LEN : MAX_NEWS_TITLE_LEN;
      assert.ok(d.title.length <= limit, `Title too long in ${d.id}: ${d.title.length} > ${limit}`);
      assert.ok(d.claim.length <= MAX_CLAIM_LEN, `Claim too long in ${d.id}: ${d.claim.length} > ${MAX_CLAIM_LEN}`);
    }
    assert.equal(counts.S, 2, `Expected 2 S-grade stories in ${t}`);
    assert.equal(counts.A, 3, `Expected 3 A-grade stories in ${t}`);
    assert.equal(counts.B, 3, `Expected 3 B-grade stories in ${t}`);
    assert.equal(counts.C, 2, `Expected 2 C-grade stories in ${t}`);
  }
  const css = await readFile(new URL("../dist/style.css", import.meta.url), "utf8");
  assert.match(css, /\.news-list \.news-card h2 button\{[^}]*-webkit-line-clamp:2/);
  assert.match(css, /grid-template-rows:\s*auto auto auto 1fr auto auto/);

  const agents = await readFile(new URL("../AGENTS.md", import.meta.url), "utf8");
  assert.match(agents, /OBSIDIAN_INBOX_DIR/);
  assert.match(agents, /node --test/);

  const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");
  assert.match(readme, /```mermaid/);
  assert.match(readme, /node --test/);
  const license = await readFile(new URL("../LICENSE", import.meta.url), "utf8");
  assert.match(license, /MIT License/);
  const gitignore = await readFile(new URL("../.gitignore", import.meta.url), "utf8");
  assert.match(gitignore, /AGENTS\.local\.md/);
  assert.match(gitignore, /\.env/);

  const profileRaw = await readFile(new URL("../data/profile.json", import.meta.url), "utf8");
  const profile = JSON.parse(profileRaw);
  assert.equal(profile.schema_version, 1);
  assert.ok(profile.topic_weights && profile.tag_weights && profile.source_weights && Array.isArray(profile.blocked_sources));

  const ciYml = await readFile(new URL("../.github/workflows/ci.yml", import.meta.url), "utf8");
  assert.match(ciYml, /node --test/);
  const dailyYml = await readFile(new URL("../.github/workflows/daily-edition.yml", import.meta.url), "utf8");
  assert.match(dailyYml, /30 21 \* \* \*/);
  assert.match(dailyYml, /node scripts\/build-edition\.mjs/);
  assert.match(dailyYml, /deploy-pages\.yml/);
  const pagesYml = await readFile(new URL("../.github/workflows/deploy-pages.yml", import.meta.url), "utf8");
  assert.match(pagesYml, /workflow_call/);
  assert.match(pagesYml, /deploy-pages/);

  const app = await readFile(new URL("../dist/app.mjs", import.meta.url), "utf8");
  assert.match(app, /function pageSize\(\) \{ return 1; \}/);
  assert.match(app, /ArrowRight/);
  assert.match(app, /端末内保存/);
  assert.equal(app.includes("<span>非公開</span>"), false);
  assert.equal(app.includes("${cards || '<p class=\"empty\">この条件で掲載する新着はありません。</p>'}${pagerHtml}"), true);
  assert.equal(normalizeURL("https://example.com/a"), "https://example.com/a");
  assert.throws(() => normalizeURL("javascript:alert(1)"));

  // Public privacy scan: ensure no personal absolute paths exist in tracked public files
  const personalPathPattern = new RegExp(["C:\\\\" + "Users\\\\", "/" + "Users/", "My" + "Obsidian", "appg" + "prj_"].join("|"), "i");
  const publicFiles = [
    "../AGENTS.md", "../README.md", "../LICENSE", "../.gitignore", "../data/profile.json",
    "../.github/workflows/ci.yml", "../.github/workflows/daily-edition.yml", "../.github/workflows/deploy-pages.yml",
    "../scripts/build-edition.mjs", "../scripts/sync-obsidian.mjs", "../tests/folio.test.mjs",
    "../dist/index.html", "../dist/manifest.webmanifest", "../dist/sw.js", "../dist/app.mjs",
    "../dist/features.mjs", "../dist/notebook.mjs", "../dist/edition.mjs", "../dist/model.mjs", "../dist/papers.mjs",
    "../dist/discovery.mjs", "../dist/offline.mjs", "../dist/style.css",
  ];
  for (const rel of publicFiles) {
    const content = await readFile(new URL(rel, import.meta.url), "utf8");
    assert.equal(personalPathPattern.test(content), false, `Personal path or private ID leaked in ${rel}`);
  }
});

test("v1.1 features: themes, pager dots, Watch reminders, English coach, swipe classifier, 0ms search, and archive pruning", async () => {
  // Themes
  assert.equal(THEMES.length, 4);
  assert.equal(normalizeTheme("sepia"), "sepia");
  assert.equal(normalizeTheme("unknown"), "auto");
  assert.equal(resolveEffectiveTheme("auto", true), "dark");
  assert.equal(resolveEffectiveTheme("auto", false), "light");
  assert.equal(resolveEffectiveTheme("sepia", true), "sepia");

  // Keyboard shortcuts catalog
  assert.ok(KEYBOARD_SHORTCUTS.length >= 10);
  assert.ok(KEYBOARD_SHORTCUTS.some(s => s.keys.includes("Ctrl+K")));

  // Pager progress dots
  let reads = markStoryRead([], "story-1");
  reads = markStoryRead(reads, "story-2");
  reads = markStoryRead(reads, "story-1");
  assert.deepEqual(reads, ["story-2", "story-1"]);
  const readSet = new Set(reads);
  assert.equal(pagerDotState("story-1", { feedbackMap: { "story-1": "useful" }, readSet }), "useful");
  assert.equal(pagerDotState("story-1", { feedbackMap: { "story-1": "dismiss" }, readSet }), "dismiss");
  assert.equal(pagerDotState("story-2", { feedbackMap: {}, readSet }), "read");
  assert.equal(pagerDotState("story-3", { feedbackMap: {}, readSet }), "unread");

  // Watch reminders (3 / 7 / 30 days)
  assert.deepEqual(WATCH_PRESETS.map(p => p.days), [3, 7, 30]);
  assert.equal(addDaysToDate("2026-12-03", 7), "2026-12-10");
  assert.equal(daysBetween("2026-12-03", "2026-12-10"), 7);
  let reminders = upsertWatchReminder([], {
    docId: "doc-a",
    title: "FedNow規則",
    url: "https://www.federalreserve.gov/newsevents/pressreleases/test.htm",
    publisher: "米FRB",
    topic: "economy",
    metrics: ["参加銀行数の推移"],
    note: "来週チェック",
    days: 3,
  }, "2026-12-03");
  assert.equal(reminders.length, 1);
  assert.equal(reminders[0].dueDate, "2026-12-06");
  // Updating same docId updates in place without duplicates
  reminders = upsertWatchReminder(reminders, {
    docId: "doc-a",
    title: "FedNow規則",
    url: "https://www.federalreserve.gov/newsevents/pressreleases/test.htm",
    metrics: ["参加銀行数の推移"],
    days: 7,
  }, "2026-12-03");
  assert.equal(reminders.length, 1);
  assert.equal(reminders[0].dueDate, "2026-12-10");
  assert.equal(partitionWatchReminders(reminders, "2026-12-09").upcoming.length, 1);
  assert.equal(partitionWatchReminders(reminders, "2026-12-10").due.length, 1);
  reminders = snoozeWatchReminder(reminders, reminders[0].id, 3, "2026-12-10");
  assert.equal(reminders[0].dueDate, "2026-12-13");
  // Snoozing an upcoming reminder extends forward from its dueDate, never backward
  reminders = snoozeWatchReminder(reminders, reminders[0].id, 3, "2026-12-03");
  assert.equal(reminders[0].dueDate, "2026-12-16");
  reminders = completeWatchReminder(reminders, reminders[0].id, "2026-12-13");
  assert.equal(partitionWatchReminders(reminders, "2026-12-13").done.length, 1);
  reminders = removeWatchReminder(reminders, reminders[0].id);
  assert.equal(reminders.length, 0);
  // Reject unsafe URLs in stored reminders
  const sanitized = normalizeWatchReminders([{ id: "w1", docId: "d1", title: "x", url: "javascript:alert(1)", dueDate: "2026-12-10" }]);
  assert.equal(sanitized[0].url, "");

  // English primary-source detection & self-reliance reading coach prompt
  const enDoc = {
    title: "米FRB、FedNow仲介送金を解禁",
    original_title: "Federal Reserve Board finalizes rule allowing banks to send funds via FedNow intermediaries",
    publisher: "米FRB",
    url: "https://www.federalreserve.gov/newsevents/pressreleases/other20261203a.htm",
    claim: "中小金融機関の即時決済参加が進む。",
    terms: [{ term: "FedNow", definition: "米FRBが運営する24時間即時決済インフラ" }],
  };
  const jaDoc = {
    title: "5年利付国債の発行予定額",
    publisher: "財務省",
    url: "https://www.mof.go.jp/jgbs/auction/calendar/20261203.htm",
  };
  assert.equal(isEnglishPrimarySource(enDoc), true);
  assert.equal(isEnglishPrimarySource({ ...enDoc, url: "javascript:alert(1)" }), false);
  assert.equal(isEnglishPrimarySource(jaDoc), false);
  assert.equal(decodeEntities("safe &#99999999; &#x110000; &amp;"), "safe   &");
  const credFiltered = selectCandidates([
    { title: "Large language model benchmark", url: "https://user:pass@example.org/p1", source: "Test", date: "2026-12-03", topic: "tech" },
    { title: "Large language model safety", url: "https://example.org/p2", source: "Test", date: "2026-12-03", topic: "tech" },
  ], "tech", new Date("2026-12-03T06:00:00Z"));
  assert.equal(credFiltered.length, 1);
  assert.equal(credFiltered[0].url, "https://example.org/p2");
  assert.match(buildGoogleTranslateUrl(enDoc.url), /^https:\/\/translate\.google\.com\/translate\?sl=en&tl=ja&u=/);
  assert.equal(buildGoogleTranslateUrl("javascript:alert(1)"), "");
  const coachPrompt = buildEnglishReadingCoachPrompt(enDoc);
  assert.match(coachPrompt, /英語のまま読めるようになる/);
  assert.match(coachPrompt, /スラッシュリーディング/);
  assert.match(coachPrompt, /自力読解ミニクイズ/);
  assert.match(coachPrompt, /FedNow/);

  // Swipe gesture classifier (including 24px edge-swipe back guard)
  assert.equal(classifyCardSwipe({ dx: -80, dy: 10, dt: 220, startX: 200, viewportWidth: 390 }), "next");
  assert.equal(classifyCardSwipe({ dx: 80, dy: -12, dt: 220, startX: 200, viewportWidth: 390 }), "prev");
  assert.equal(classifyCardSwipe({ dx: 90, dy: 5, dt: 200, startX: 12, viewportWidth: 390 }), null);
  assert.equal(classifyCardSwipe({ dx: -90, dy: 5, dt: 200, startX: 380, viewportWidth: 390 }), null);
  assert.equal(classifyCardSwipe({ dx: -40, dy: 80, dt: 200, startX: 200, viewportWidth: 390 }), null);

  // 0ms cross-workspace search
  const rawEdition = JSON.parse(await readFile(new URL("../dist/data/edition.json", import.meta.url), "utf8"));
  const hitsFed = searchWorkspace("FedNow", { documents: rawEdition.documents, savedItems: [], courses, topicLabels: topics });
  assert.ok(hitsFed.some(h => h.type === "story"));
  assert.ok(hitsFed.some(h => h.type === "term"));
  const hitsDark = searchWorkspace("ダーク", { documents: rawEdition.documents, savedItems: [], courses, topicLabels: topics });
  assert.ok(hitsDark.some(h => h.type === "command" && h.id === "cmd:theme:dark"));
  const hitsPaper = searchWorkspace("Memex", { documents: rawEdition.documents, savedItems: [], courses, topicLabels: topics });
  assert.ok(hitsPaper.some(h => h.type === "paper"));

  // Archive index validity & pruning logic
  const seededIndex = JSON.parse(await readFile(new URL("../dist/data/archive/index.json", import.meta.url), "utf8"));
  assert.ok(Array.isArray(seededIndex.editions) && seededIndex.editions.length >= 1);
  const seededArch = JSON.parse(await readFile(new URL(`../dist/data/archive/${seededIndex.editions[0].file}`, import.meta.url), "utf8"));
  assert.equal(validEdition(seededArch), true);

  const tmpArch = await mkdtemp(path.join(os.tmpdir(), "folio-arch-"));
  try {
    const mkEd = date => ({ ...structuredClone(rawEdition), issueDate: date });
    await updateEditionArchive(mkEd("2026-12-01"), { archiveDir: tmpArch, maxDays: 2 });
    await updateEditionArchive(mkEd("2026-12-02"), { archiveDir: tmpArch, maxDays: 2 });
    const latestIdx = await updateEditionArchive(mkEd("2026-12-03"), { archiveDir: tmpArch, maxDays: 2 });
    assert.deepEqual(latestIdx.editions.map(e => e.issueDate), ["2026-12-03", "2026-12-02"]);
    const remainingFiles = (await readdir(tmpArch)).sort();
    assert.deepEqual(remainingFiles, ["2026-12-02.json", "2026-12-03.json", "index.json"]);
  } finally {
    await rm(tmpArch, { recursive: true, force: true });
  }
});
