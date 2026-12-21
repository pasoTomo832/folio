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
import { buildVerificationPrompt, formatObsidianMarkdown, obsidianFilename, normalizeURL, OBSIDIAN_INBOX_PATH, getObsidianInboxPath, setObsidianInboxPath, getObsidianAutoExport, setObsidianAutoExport } from "../dist/notebook.mjs";
import { parseFeedXml, dedupeCandidates, selectEditionStories, toEditionDocument, buildEdition, isJapaneseText, localizeDocuments, formatHeadline, formatClaim, formatLogicText, updateEditionArchive, decodeEntities, MAX_NEWS_TITLE_LEN, MAX_PAPER_TITLE_LEN, MAX_CLAIM_LEN } from "../scripts/build-edition.mjs";
import { parseDateToJst, dateFromUrl, parseFeedXml } from "../scripts/build-edition.mjs";
import { syncNotesToObsidian, resolveObsidianOutDir } from "../scripts/sync-obsidian.mjs";
import {
  THEMES, normalizeTheme, resolveEffectiveTheme,
  markStoryRead, pagerDotState,
  WATCH_PRESETS, addDaysToDate, daysBetween, normalizeWatchReminders,
  upsertWatchReminder, completeWatchReminder, snoozeWatchReminder, removeWatchReminder, partitionWatchReminders,
  isEnglishPrimarySource, buildGoogleTranslateUrl, buildEnglishReadingCoachPrompt,
  classifyCardSwipe, searchWorkspace, KEYBOARD_SHORTCUTS, parseSharedClipParams,
} from "../dist/features.mjs";
import {
  encodeSyncToken, decodeSyncToken, extractSyncToken, summarizeSyncPayload, mergeSyncData,
  encodeQrMatrix, generateQrSvg,
} from "../dist/sync.mjs";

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
    assert.ok(sample.shown.length > 0 && sample.shown.length <= expected, `${t} stories should pass runSample`);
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
        publisher: i <= 8 ? `Preferred-${topic}-${i}` : `Novel-${topic}-${i}`,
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
  assert.match(localized[0].claim, /一次発表・公開資料|公式公開資料/);
  assert.equal(localized[1].title, "日銀当座預金増減要因");
  assert.equal(localized[1].original_title, undefined);

  const compressed = formatHeadline("連邦準備制度理事会は、米国の銀行と信用組合が仲介業者を利用して連邦準備制度の即時決済インフラである FedNow を通じて資金を送金することを許可する規則を最終決定しました。", { kind: "government" });
  assert.ok(compressed.startsWith("米FRB、"));
  assert.ok(compressed.length <= MAX_NEWS_TITLE_LEN);
});

test("PWA manifest, PNG icons, sw.js cache, docs, workflows, and public privacy checks pass", async () => {
  const sw = await readFile(new URL("../dist/sw.js", import.meta.url), "utf8");
  assert.match(sw, /const cacheName = "folio-shell-pwa-v10";/);
  assert.match(sw, /\.\/fallback\.mjs/);
  assert.match(sw, /new Request\(matchUrl,/);
  assert.match(sw, /SKIP_WAITING/);
  assert.match(sw, /self\.registration\.scope/);
  assert.match(sw, /\.\/manifest\.webmanifest/);
  assert.match(sw, /\.\/features\.mjs/);
  assert.match(sw, /\.\/sync\.mjs/);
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
  assert.equal(manifest.share_target?.action, "./");
  assert.equal(manifest.share_target?.method, "GET");
  assert.equal(manifest.share_target?.params?.url, "share_url");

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
  assert.ok(rawEdition.documents.every(d => typeof d.title === "string" && d.title.trim().length > 0));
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
    assert.ok(counts.S <= 2, `Expected at most 2 S-grade stories in ${t} (absolute grade, zero allowed)`);
    assert.equal(counts.S + counts.A + counts.B + counts.C, docs.length, `Grades must cover all stories in ${t}`);
  }
  const css = await readFile(new URL("../dist/style.css", import.meta.url), "utf8");
  assert.doesNotMatch(css, /-webkit-line-clamp/);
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
  assert.match(dailyYml, /47 17 \* \* \*/);
  assert.match(dailyYml, /27 21 \* \* \*/);
  assert.match(dailyYml, /06:20 JST/);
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
    "../dist/features.mjs", "../dist/sync.mjs", "../dist/notebook.mjs", "../dist/edition.mjs", "../dist/model.mjs", "../dist/papers.mjs",
    "../dist/discovery.mjs", "../dist/offline.mjs", "../dist/style.css",
  ];
  for (const rel of publicFiles) {
    const content = await readFile(new URL(rel, import.meta.url), "utf8");
    assert.equal(personalPathPattern.test(content), false, `Personal path or private ID leaked in ${rel}`);
  }
});


test("phase0: freshness gate, publisher cap, archive exclusion, and no headline truncation", () => {
  const subjects = ["quantum compilers", "harbor logistics", "glacier sensors", "orchard robotics", "telescope arrays", "battery recycling", "submarine cables", "volcano monitoring", "textile automation", "wetland restoration", "satellite navigation", "fusion diagnostics", "coral mapping", "railway signaling", "drought forecasting", "protein folding", "urban transit", "wildfire detection"];
  let subjectIndex = 0;
  const mk = (i, publisher, publishedAt, extra = {}) => ({
    title: `${publisher} announces ${subjects[subjectIndex++ % subjects.length]} program ${i}`,
    url: `https://example.org/${publisher}/${i}`,
    summary: "A sufficiently detailed summary for selection testing purposes.",
    publishedAt, topic: "tech", kind: "ir", publisher,
    tags: ["半導体", "エージェント"], subfield: "エージェント", ...extra,
  });
  const profile = {
    topic_weights: { tech: 1, economy: 1, world: 1 },
    subfield_weights: { "エージェント": 2 },
    tag_weights: { "半導体": 2, "エージェント": 2 },
    source_weights: { NVIDIA: 1 },
    blocked_sources: [],
  };
  const candidates = [
    // Old NVIDIA stories must not beat fresh ones on stacked weights.
    mk(1, "NVIDIA", "2026-12-10"), mk(2, "NVIDIA", "2026-12-11"), mk(3, "NVIDIA", "2026-12-12"),
    // Fresh NVIDIA stories: publisher cap allows at most 2.
    mk(4, "NVIDIA", "2026-12-19"), mk(5, "NVIDIA", "2026-12-19"), mk(6, "NVIDIA", "2026-12-19"), mk(7, "NVIDIA", "2026-12-19"),
    ...Array.from({ length: 10 }, (_, i) => mk(i + 1, `Fresh-${i + 1}`, "2026-12-19")),
    // Already published in a past edition: excluded.
    mk(99, "Fresh-99", "2026-12-19", { url: "https://example.org/already-published" }),
  ];
  const { selected } = selectEditionStories(candidates, profile, {
    perTopic: 10, issueDate: "2026-12-19",
    excludeUrls: ["https://example.org/already-published"],
  });
  const tech = selected.filter(s => s.topic === "tech");
  assert.equal(tech.length, 10);
  assert.ok(tech.every(s => s.daysOld <= 2), "all stories within freshness gate");
  assert.ok(tech.filter(s => s.publisher === "NVIDIA").length <= 2, "publisher cap");
  assert.equal(tech.some(s => s.url.includes("already-published")), false);

  const longTitle = "Perplexity Computer は NVIDIA の高速化コンピューティングと Nemotron オープンモデルで生産性を高める";
  assert.equal(formatHeadline(longTitle, { kind: "ir" }), longTitle);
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
  // Use a fixed fixture document: the daily edition rotates stories, so the
  // search test must not depend on a specific story being in today's edition.
  const rawEdition = JSON.parse(await readFile(new URL("../dist/data/edition.json", import.meta.url), "utf8"));
  const fedNowDoc = {
    id: "fixture-fednow",
    topics: ["economy"],
    subfield: "決済",
    publisher: "米FRB",
    title: "米FRB、FedNow即時決済を拡大",
    claim: "FedNowによる即時決済の参加機関が増えた。",
    tags: ["決済"],
    terms: [{ term: "FedNow", definition: "米FRBが運営する即時決済インフラ" }],
  };
  const hitsFed = searchWorkspace("FedNow", { documents: [fedNowDoc], savedItems: [], courses, topicLabels: topics });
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

test("v1.2 features: serverless URL/QR sync (with full QR decoder round-trip), PWA Share Target parser, and Obsidian auto-export", async () => {
  // 1. Serverless sync encode/decode + safe merge + unsafe URL stripping
  const snapshot = {
    theme: "dark",
    weights: { topics: { tech: 2 }, subfields: { "エージェント": 3 }, tags: { "半導体": 1 }, sources: { OpenAI: 2 }, feedback: { "tech-1": "useful" } },
    readStories: ["tech-1", "economy-2"],
    watchReminders: [{ id: "watch-tech-1", docId: "tech-1", title: "OpenAI SDK", url: "https://openai.com/news/", publisher: "OpenAI", topic: "tech", metrics: ["SDK v2"], note: "確認", daysPreset: 7, createdAt: "2026-12-03", dueDate: "2026-12-10", status: "active" }],
    paperCourse: "systems",
    readPapers: ["https://arxiv.org/abs/1706.03762", "javascript:alert(1)"],
    paperOverrides: { "https://ieeexplore.ieee.org/document/4075498": "https://example.org/free.pdf", "https://example.org/bad": "javascript:alert(1)" },
    settings: { topic: "economy", time: "06:45", threshold: 65, format: "brief", interests: [6, 3, 1] },
    obsidianAuto: true,
  };
  const token = await encodeSyncToken(snapshot);
  assert.match(token, /^(?:z1|j1)\.[A-Za-z0-9_-]+$/);
  const fullUrl = `https://pasotomo832.github.io/folio/#sync=${token}`;
  assert.equal(extractSyncToken(fullUrl), token);
  const decoded = await decodeSyncToken(fullUrl);
  assert.equal(decoded.t, "dark");
  assert.equal(decoded.w.feedback["tech-1"], "useful");
  assert.deepEqual(decoded.rp, ["https://arxiv.org/abs/1706.03762"]);
  assert.deepEqual(decoded.po, { "https://ieeexplore.ieee.org/document/4075498": "https://example.org/free.pdf" });
  assert.equal(decoded.s.time, "06:45");
  assert.equal(decoded.oa, true);

  const summary = summarizeSyncPayload(decoded);
  assert.equal(summary.feedbackCount, 1);
  assert.equal(summary.activeReminders, 1);
  assert.equal(summary.readPapersCount, 1);

  const merged = mergeSyncData({
    theme: "light",
    weights: { feedback: { "world-9": "dismiss" } },
    readStories: ["world-9"],
    watchReminders: [],
    paperCourse: "thinking",
    readPapers: ["https://web.mit.edu/STS.035/www/PDFs/think.pdf"],
    paperOverrides: {},
  }, decoded);
  assert.equal(merged.theme, "dark");
  assert.equal(merged.weights.feedback["world-9"], "dismiss");
  assert.equal(merged.weights.feedback["tech-1"], "useful");
  assert.equal(merged.readStories.includes("world-9") && merged.readStories.includes("tech-1"), true);
  assert.equal(merged.readPapers.length, 2);

  // Syncing from a default mobile device must NOT clobber PC theme, obsidianAuto, or stronger negative weights
  const mobileToken = await encodeSyncToken({
    theme: "auto",
    obsidianAuto: false,
    weights: { topics: { tech: 1 }, sources: { Spam: -1 }, feedback: { "mobile-1": "dismiss" } },
  });
  const decodedMobile = await decodeSyncToken(mobileToken);
  assert.equal(decodedMobile.t, undefined);
  assert.equal(decodedMobile.oa, undefined);
  const pcMerged = mergeSyncData({
    theme: "sepia",
    obsidianAuto: true,
    weights: { topics: { tech: 4 }, sources: { Spam: -4 }, feedback: { "pc-1": "dismiss", "pc-2": "useful" } },
  }, decodedMobile);
  assert.equal(pcMerged.theme, "sepia");
  assert.equal(pcMerged.obsidianAuto, true);
  assert.equal(pcMerged.weights.sources.Spam, -5);
  assert.equal(pcMerged.weights.topics.tech, 5);

  // Prioritizes active Watch reminders even when >30 done reminders exist
  const manyDone = Array.from({ length: 35 }, (_, i) => ({
    id: `done-${i}`, docId: `d-${i}`, title: `Done ${i}`, dueDate: "2026-11-01", status: "done",
  }));
  const activeOne = { id: "active-1", docId: "a-1", title: "Active Watch", dueDate: "2026-12-20", status: "active" };
  const remToken = await encodeSyncToken({ watchReminders: [...manyDone, activeOne] });
  const decodedRem = await decodeSyncToken(remToken);
  assert.equal(decodedRem.r.some(r => r.id === "active-1"), true);

  await assert.rejects(() => decodeSyncToken("invalid-token"));
  await assert.rejects(() => decodeSyncToken("z1.AAAA"), /展開に失敗|形式が不正/);

  // 2. Independent ISO/IEC 18004 QR Code verifier (format, unmask, zig-zag, RS syndromes, UTF-8 round-trip)
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  { let x = 1; for (let i = 0; i < 255; i += 1) { GF_EXP[i] = x; GF_LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; } for (let i = 255; i < 512; i += 1) GF_EXP[i] = GF_EXP[i - 255]; }
  const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]]);
  const ALIGN = [null,[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90]];
  const TBL = [null,[19,7,1,19,0,0],[34,10,1,34,0,0],[55,15,1,55,0,0],[80,20,1,80,0,0],[108,26,1,108,0,0],[136,18,2,68,0,0],[156,20,2,78,0,0],[194,24,2,97,0,0],[232,30,2,116,0,0],[274,18,2,68,2,69],[324,20,4,81,0,0],[370,24,2,92,2,93],[428,26,4,107,0,0],[461,30,3,115,1,116],[523,22,5,87,1,88],[589,24,5,98,1,99],[647,28,1,107,5,108],[721,30,5,120,1,121],[795,28,3,113,4,114],[861,28,3,107,5,108]];
  const maskFns = [
    (r, c) => (r + c) % 2 === 0, (r) => r % 2 === 0, (_, c) => c % 3 === 0, (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0, (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0, (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
  ];
  function verifyAndDecodeQr(qr) {
    const { version, size, modules } = qr;
    // Read both format copies and verify identical ECC L + mask
    let fmt1 = 0;
    for (let i = 0; i <= 5; i += 1) fmt1 = (fmt1 << 1) | modules[8][i];
    fmt1 = (fmt1 << 1) | modules[8][7];
    fmt1 = (fmt1 << 1) | modules[8][8];
    fmt1 = (fmt1 << 1) | modules[7][8];
    for (let i = 0; i <= 5; i += 1) fmt1 = (fmt1 << 1) | modules[5 - i][8];
    let fmt2 = 0;
    for (let i = 0; i <= 6; i += 1) fmt2 = (fmt2 << 1) | modules[size - 1 - i][8];
    for (let i = 0; i <= 7; i += 1) fmt2 = (fmt2 << 1) | modules[8][size - 8 + i];
    assert.equal(fmt1, fmt2, `Format copies mismatch at V${version}`);
    const unmaskedFmt = fmt1 ^ 0x5412;
    const data5 = unmaskedFmt >>> 10;
    assert.equal(data5 >>> 3, 0b01, "Expected ECC Level L");
    const maskIdx = data5 & 0b111;
    assert.equal(maskIdx, qr.mask);

    // Build function mask & read zig-zag unmasked bits
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));
    const mark = (r, c) => { if (r >= 0 && c >= 0 && r < size && c < size) isFunc[r][c] = 1; };
    for (const [tr, tc] of [[0, 0], [0, size - 7], [size - 7, 0]]) for (let dr = -1; dr <= 7; dr += 1) for (let dc = -1; dc <= 7; dc += 1) mark(tr + dr, tc + dc);
    for (let i = 8; i < size - 8; i += 1) { mark(6, i); mark(i, 6); }
    const a = ALIGN[version];
    for (let i = 0; i < a.length; i += 1) for (let j = 0; j < a.length; j += 1) {
      if ((i === 0 && j === 0) || (i === 0 && j === a.length - 1) || (i === a.length - 1 && j === 0)) continue;
      for (let dr = -2; dr <= 2; dr += 1) for (let dc = -2; dc <= 2; dc += 1) mark(a[i] + dr, a[j] + dc);
    }
    mark(4 * version + 9, 8);
    for (let i = 0; i <= 8; i += 1) { mark(8, i); mark(i, 8); }
    for (let i = size - 8; i < size; i += 1) { mark(8, i); mark(i, 8); }
    if (version >= 7) {
      for (let i = 0; i < 18; i += 1) { const r = Math.floor(i / 3), c = size - 11 + (i % 3); mark(r, c); mark(c, r); }
    }
    const rawBits = [];
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let step = 0; step < size; step += 1) {
        const r = upward ? size - 1 - step : step;
        for (let dc = 0; dc < 2; dc += 1) {
          const c = right - dc;
          if (!isFunc[r][c]) rawBits.push(modules[r][c] ^ (maskFns[maskIdx](r, c) ? 1 : 0));
        }
      }
      upward = !upward;
    }
    const [totalData, ecLen, g1b, g1d, g2b, g2d] = TBL[version];
    const totalCW = totalData + (g1b + g2b) * ecLen;
    const cw = [];
    for (let i = 0; i < totalCW; i += 1) {
      let b = 0;
      for (let j = 0; j < 8; j += 1) b = (b << 1) | rawBits[i * 8 + j];
      cw.push(b);
    }
    // De-interleave blocks & check all RS syndromes === 0
    const blockSpecs = [...Array(g1b).fill(g1d), ...Array(g2b).fill(g2d)];
    const dBlocks = blockSpecs.map(() => []);
    const eBlocks = blockSpecs.map(() => []);
    let ptr = 0;
    const maxD = Math.max(...blockSpecs);
    for (let i = 0; i < maxD; i += 1) {
      for (let b = 0; b < blockSpecs.length; b += 1) if (i < blockSpecs[b]) dBlocks[b].push(cw[ptr++]);
    }
    for (let i = 0; i < ecLen; i += 1) {
      for (let b = 0; b < blockSpecs.length; b += 1) eBlocks[b].push(cw[ptr++]);
    }
    for (let b = 0; b < blockSpecs.length; b += 1) {
      const fullBlock = [...dBlocks[b], ...eBlocks[b]];
      for (let s = 0; s < ecLen; s += 1) {
        let evalVal = 0;
        const alpha = GF_EXP[s];
        for (const coef of fullBlock) evalVal = gfMul(evalVal, alpha) ^ coef;
        assert.equal(evalVal, 0, `RS syndrome non-zero for V${version} block ${b} root ${s}`);
      }
    }
    const dataBits = [];
    for (const byte of dBlocks.flat()) for (let b = 7; b >= 0; b -= 1) dataBits.push((byte >>> b) & 1);
    const readInt = (start, len) => { let v = 0; for (let i = 0; i < len; i += 1) v = (v << 1) | dataBits[start + i]; return v; };
    assert.equal(readInt(0, 4), 0b0100, "Expected Byte mode");
    const lenBits = version <= 9 ? 8 : 16;
    const byteCount = readInt(4, lenBits);
    const outBytes = new Uint8Array(byteCount);
    for (let i = 0; i < byteCount; i += 1) outBytes[i] = readInt(4 + lenBits + i * 8, 8);
    return new TextDecoder().decode(outBytes);
  }

  for (const sampleText of ["https://folio.test/#sync=z1.abc", fullUrl, "https://pasotomo832.github.io/folio/#sync=" + "A".repeat(310)]) {
    const matrix = encodeQrMatrix(sampleText);
    assert.ok(matrix);
    assert.equal(verifyAndDecodeQr(matrix), sampleText);
  }
  const svgOut = generateQrSvg(fullUrl);
  assert.ok(svgOut && svgOut.svg.includes('<rect width="') && svgOut.svg.includes('fill="#ffffff"') && svgOut.svg.includes('fill="#111111"'));
  assert.equal(generateQrSvg("x".repeat(900)), null);

  // 3. PWA Share Target parser
  const xShare = parseSharedClipParams(new URLSearchParams("share_text=" + encodeURIComponent("注目発表まとめ https://x.com/openai/status/1234567890。")));
  assert.equal(xShare.url, "https://x.com/openai/status/1234567890");
  assert.equal(xShare.author, "@openai");
  assert.equal(xShare.kind, "SNS・個人投稿");
  assert.equal(xShare.sourceType, "x");
  assert.match(xShare.title, /X投稿（@openai）/);

  const webShare = parseSharedClipParams(new URLSearchParams("share_title=FRB+Press&share_url=https%3A%2F%2Fwww.federalreserve.gov%2Fnewsevents.htm"));
  assert.equal(webShare.title, "FRB Press");
  assert.equal(webShare.url, "https://www.federalreserve.gov/newsevents.htm");
  assert.equal(webShare.kind, "一次情報");

  const parenShare = parseSharedClipParams(new URLSearchParams("share_text=" + encodeURIComponent("詳細 (https://en.wikipedia.org/wiki/AI_(disambiguation))！")));
  assert.equal(parenShare.url, "https://en.wikipedia.org/wiki/AI_(disambiguation)");
  assert.equal(parenShare.original.includes("wikipedia.org"), false);

  const xAnonShare = parseSharedClipParams(new URLSearchParams("share_url=" + encodeURIComponent("https://x.com/i/status/999999")));
  assert.equal(xAnonShare.author, "");
  assert.equal(xAnonShare.sourceType, "x");

  const unsafeShare = parseSharedClipParams(new URLSearchParams("share_url=javascript:alert(1)"));
  assert.equal(unsafeShare, null);

  // 4. Obsidian auto-export toggle persistence
  const store = memoryStorage();
  assert.equal(getObsidianAutoExport(store), false);
  setObsidianAutoExport(true, store);
  assert.equal(getObsidianAutoExport(store), true);
  setObsidianAutoExport(false, store);
  assert.equal(getObsidianAutoExport(store), false);
});

test("phase1-2: broad sources, strict publisher cap, no boilerplate detail text", async () => {
  const { SOURCES } = await import("../scripts/build-edition.mjs");
  assert.ok(SOURCES.length >= 40, `expected 40+ sources, got ${SOURCES.length}`);
  for (const topic of ["tech", "economy", "world"]) {
    assert.ok(SOURCES.filter(s => s.topic === topic).length >= 10, `${topic} needs 10+ sources`);
  }
  const doc = toEditionDocument({
    title: "Test announcement", url: "https://example.org/x", summary: "A detailed summary that explains the background and the concrete numbers involved in this announcement for readers.",
    publishedAt: "2026-12-20", topic: "tech", kind: "engineering", publisher: "Example",
    tags: ["AI基盤"], subfield: "基盤・運用", interestScore: 80, importanceScore: 80, daysOld: 0,
  }, "2026-12-20");
  assert.equal(doc.background.includes("自動収集"), false);
  assert.equal(doc.insight.includes("原文と発表日を確認"), false);
  assert.equal(doc.limit.includes("自動収集"), false);
  // No template filler at the source: empty sections stay empty
  // and the UI hides them, instead of repeating one sentence.
  assert.equal(doc.insight, "");
  assert.equal(doc.limit, "");
  assert.deepEqual(doc.watch_metrics, []);
  assert.equal(doc.background, "");
  // Logic notation: sentence periods become arrows, no ellipsis.
  assert.equal(formatClaim("低気圧が接近した。関東で雪が強まる。"), "低気圧が接近した → 関東で雪が強まる");
  assert.equal(formatLogicText("背景の経緯である。なぜ今かというと制度が変わったためである。").includes("。"), false);
  assert.equal(formatClaim("途中で切れた文章…").includes("…"), false);
});

test("unconfirmed publish date is excluded, URL date wins over feed date", () => {
  assert.equal(parseDateToJst("", "2026-12-20"), null);
  assert.equal(parseDateToJst("not a date", "2026-12-20"), null);
  assert.equal(dateFromUrl("https://www.federalreserve.gov/newsevents/pressreleases/monetary20261124a.htm"), "2026-11-24");
  const xml = `<rss><channel><item><title>Old minutes</title><link>https://www.federalreserve.gov/newsevents/pressreleases/monetary20261124a.htm</link><description>x</description><pubDate>Sat, 20 Dec 2026 00:00:00 GMT</pubDate></item><item><title>No date story</title><link>https://example.com/a</link><description>y</description></item></channel></rss>`;
  const items = parseFeedXml(xml, { topic: "economy", kind: "government", publisher: "FRB", baseTags: [] }, "2026-12-20");
  assert.equal(items[0].publishedAt, "2026-11-24");
  assert.equal(items[1].publishedAt, null);
});
