import { documents, topics, routes, fresh, jstDate, relevance, defaults, issueDate } from "./edition.mjs";
export const layers = [
  {
    id: "collect", name: "収集", english: "COLLECT", icon: "inbox",
    summary: "官公庁・企業IRなどから一次情報を取り込む。",
    input: "公式発表・統計・研究資料",
    output: "原文レコード",
    handoff: "原文レコードを処理層へ渡し、保存層に原文メタデータを残す。",
    fields: [["source_url", "原文URL", "URL"], ["published_at", "原文の公開日時", "日時"], ["collected_at", "取得日時", "日時"], ["source_kind", "発表元の分類", "分類"]],
  },
  {
    id: "process", name: "処理", english: "PROCESS", icon: "filter",
    summary: "主張と根拠を照合し、社会への影響を採点する。",
    input: "原文レコード・独立した補助資料",
    output: "検証結果・スコア",
    handoff: "主張単位の判定、根拠URL、スコアを保存層へ渡す。保留も記録する。",
    fields: [["claim", "照合する主張", "文字列"], ["verdict", "確認・保留・矛盾の判定", "分類"], ["evidence_urls", "確認に使った一次資料", "URL[]"], ["impact_score", "社会影響度スコア", "0–100"]],
  },
  {
    id: "store", name: "保存", english: "STORE", icon: "database",
    summary: "原文・判定・根拠を紐づけ、後から追跡できるようにする。",
    input: "原文メタデータ・検証結果・スコア",
    output: "追跡可能な記録",
    handoff: "表示層は保存済みの記録を読み出す。同じ原文URLの重複は収集時に除く。",
    fields: [["record_id", "原文と検証結果を紐づけるID", "ID"], ["source_url", "原文URL", "URL"], ["published_at", "原文の公開日時", "日時"], ["collected_at", "取得日時", "日時"], ["checked_at", "検証日時", "日時"], ["evidence_urls", "検証に使った一次資料", "URL[]"]],
  },
  {
    id: "display", name: "表示", english: "DISPLAY", icon: "layout",
    summary: "検証済みの記事を重要度順に並べ、注目トピックにまとめる。",
    input: "保存済みの検証結果",
    output: "注目トピック",
    handoff: "スコアがしきい値以上の確認済み記事を表示し、原文URLと根拠を添える。",
    fields: [["title", "記事の見出し", "文字列"], ["impact_score", "表示順と足切りに使う値", "0–100"], ["source_url", "原文への参照", "URL"], ["published_at", "原文の公開日時", "日時"], ["evidence_urls", "根拠への参照", "URL[]"]],
  },
];

export const sources = {
  government: "官公庁・公的機関",
  ir: "企業IR・適時開示",
  research: "論文・研究機関", engineering: "開発元・技術ブログ", code: "ソース・差分", org: "国際機関", civil: "市民団体", press: "独立報道",
};
export const transport = { feeds: "公式RSS・API", official: "公式RSS・API＋公式ページ" };
export const storageTargets = { sqlite: "SQLite", postgres: "PostgreSQL", markdown: "Markdown + JSON" };
export const formats = { brief: "注目トピック", list: "記事一覧" };
export const metrics = { reach: "影響範囲", severity: "影響の大きさ", urgency: "時間的な緊急性" };

export const initial = {
  schema_version: 1,
  selected: "baseline",
  proposals: [
    {
      id: "baseline", name: "基本設定",
      collect: { time: "07:00", topic: "tech", sources: [...new Set(routes("tech").map(row => row[2]))], via: "official" },
      process: { evidence: 1, reach: 40, severity: 40, urgency: 20 },
      store: { target: "sqlite", snapshot: false },
      display: { format: "brief", threshold: 60 },
    },
  ],
};

export const interestWeightsKey = "folio:interest-weights";
export const emptyInterestWeights = () => ({ topics: {}, subfields: {}, tags: {}, sources: {}, feedback: {} });

export function normalizeInterestWeights(raw) {
  const base = emptyInterestWeights();
  if (!raw || typeof raw !== "object") return base;
  const banned = new Set(["__proto__", "constructor", "prototype"]);
  for (const bucket of ["topics", "subfields", "tags", "sources"]) {
    if (raw[bucket] && typeof raw[bucket] === "object") {
      for (const [k, v] of Object.entries(raw[bucket])) {
        if (banned.has(k)) continue;
        if (Number.isFinite(v)) base[bucket][k] = Math.max(-10, Math.min(10, v));
      }
    }
  }
  if (raw.feedback && typeof raw.feedback === "object") {
    for (const [k, v] of Object.entries(raw.feedback)) {
      if (banned.has(k)) continue;
      if (v === "useful" || v === "dismiss") base.feedback[k] = v;
    }
  }
  return base;
}

export function applyFeedback(weights, doc, kind) {
  const next = normalizeInterestWeights(weights);
  if (!doc || !doc.id || !["useful", "dismiss"].includes(kind)) return next;
  const prev = next.feedback[doc.id];
  const nextKind = prev === kind ? null : kind;
  const deltaOf = k => (k === "useful" ? 1 : k === "dismiss" ? -1 : 0);
  const diff = deltaOf(nextKind) - deltaOf(prev);
  const bump = (bucket, key, amount) => {
    if (!key || !amount) return;
    const val = Math.max(-10, Math.min(10, (bucket[key] || 0) + amount));
    if (val === 0) delete bucket[key];
    else bucket[key] = val;
  };
  for (const t of doc.topics || []) bump(next.topics, t, diff);
  if (doc.subfield) bump(next.subfields, doc.subfield, diff);
  if (doc.publisher) bump(next.sources, doc.publisher, diff);
  for (const tag of doc.tags || []) bump(next.tags, tag, diff);
  if (nextKind) next.feedback[doc.id] = nextKind;
  else delete next.feedback[doc.id];
  return next;
}

export function buildProfileExport(weights, savedItems = []) {
  const w = normalizeInterestWeights(weights);
  const topic_weights = { tech: 1, economy: 1, world: 1 };
  for (const [k, v] of Object.entries(w.topics)) {
    if (Object.hasOwn(topic_weights, k)) topic_weights[k] = Math.max(-10, Math.min(10, topic_weights[k] + v));
  }
  const subfield_weights = { ...w.subfields };
  const tag_weights = { ...w.tags };
  const source_weights = { ...w.sources };
  const bump = (map, key, amount = 1) => {
    if (!key) return;
    map[key] = Math.max(-10, Math.min(10, (map[key] || 0) + amount));
  };
  for (const item of savedItems || []) {
    if (!item || item.removedAt) continue;
    if (item.kind && item.kind !== "SNS・個人投稿" && item.kind !== "個人メモ") bump(source_weights, item.kind, 1);
    for (const part of String(item.memo || "").split(/[|,、#\s]+/)) {
      const clean = part.trim();
      if (clean && clean.length <= 24 && !clean.includes(":") && !Object.values(topics).includes(clean)) {
        bump(tag_weights, clean, 1);
      }
    }
  }
  const blocked_sources = Object.entries(source_weights)
    .filter(([, score]) => score <= -3)
    .map(([name]) => name)
    .sort();
  return {
    schema_version: 1,
    updated_at: new Date().toISOString(),
    topic_weights,
    subfield_weights,
    tag_weights,
    source_weights,
    blocked_sources,
  };
}

export function rankStories(records, weights, options = {}) {
  const w = normalizeInterestWeights(weights);
  const hasFeedback = Object.keys(w.feedback).length > 0;
  const customInterests = Boolean(options.customInterests);
  const hasPresetModes = records.some(r => {
    const mode = (r.document || r).selection_mode;
    return mode === "interest" || mode === "explore";
  });
  if (!hasFeedback && !customInterests && hasPresetModes) {
    const gradeOrder = { S: 4, A: 3, B: 2, C: 1 };
    return [...records]
      .sort((a, b) => (gradeOrder[(b.document || b).grade] || 0) - (gradeOrder[(a.document || a).grade] || 0) || (b.impact_score ?? 0) - (a.impact_score ?? 0))
      .map(r => {
        const mode = (r.document || r).selection_mode || "interest";
        return { ...r, interest_score: r.personal_score ?? 50, slot: mode };
      });
  }
  const gradeBonus = { S: 15, A: 8, B: 2, C: 0 };
  const scored = records.map(record => {
    const doc = record.document || record;
    const id = record.record_id || doc.id;
    const fb = w.feedback[id] || null;
    const topicWeight = (doc.topics || []).reduce((sum, t) => sum + (w.topics[t] || 0), 0);
    const subfieldWeight = doc.subfield ? (w.subfields[doc.subfield] || 0) : 0;
    const sourceWeight = doc.publisher ? (w.sources[doc.publisher] || 0) : 0;
    const tagWeights = (doc.tags || []).map(tag => w.tags[tag] || 0);
    const tagWeight = tagWeights.reduce((sum, v) => sum + v, 0);
    const weightSignal = topicWeight + subfieldWeight + tagWeight + sourceWeight;
    const specificSignal = subfieldWeight + tagWeight + sourceWeight;
    const interestScore = (record.personal_score ?? 50) + weightSignal * 6 + (fb === "useful" ? 12 : fb === "dismiss" ? -40 : 0);
    const importanceScore = (record.impact_score ?? 50) + (gradeBonus[doc.grade] ?? 0);
    const untouched = fb !== "useful" && fb !== "dismiss" && specificSignal <= 0;
    return { record, id, fb, interestScore, importanceScore, specificSignal, untouched };
  });

  const dismissed = scored.filter(item => item.fb === "dismiss")
    .sort((a, b) => b.importanceScore - a.importanceScore)
    .map(item => ({ ...item.record, interest_score: item.interestScore, slot: "dismissed" }));

  const active = scored.filter(item => item.fb !== "dismiss");
  if (active.length <= 2) {
    return [
      ...active
        .sort((a, b) => b.interestScore - a.interestScore || b.importanceScore - a.importanceScore)
        .map(item => ({ ...item.record, interest_score: item.interestScore, slot: "interest" })),
      ...dismissed,
    ];
  }

  const exploreTarget = Math.max(1, Math.round(active.length * 0.3));
  const byInterest = [...active].sort((a, b) => b.interestScore - a.interestScore || b.importanceScore - a.importanceScore);
  const interestTarget = active.length - exploreTarget;

  // Prefer untouched / low-weight high-importance items for the 30% exploration pool.
  const explorePoolCandidates = [...active].sort((a, b) =>
    Number(b.untouched) - Number(a.untouched) ||
    a.specificSignal - b.specificSignal ||
    b.importanceScore - a.importanceScore
  );

  // Pick top interest stories first, ensuring we reserve room for high-importance exploration picks.
  const exploreSelected = [];
  const exploreIds = new Set();
  const topInterestGuard = new Set(byInterest.slice(0, Math.max(1, Math.min(2, interestTarget))).map(item => item.id));
  for (const cand of explorePoolCandidates) {
    if (exploreSelected.length >= exploreTarget) break;
    if (topInterestGuard.has(cand.id)) continue;
    exploreSelected.push(cand);
    exploreIds.add(cand.id);
  }
  const interestSelected = byInterest.filter(item => !exploreIds.has(item.id));

  // Interleave ~7:3 (2 interest, 1 explore) so even a single 3-card page reflects the 7:3 mix.
  const interleaved = [];
  let iIdx = 0;
  let eIdx = 0;
  while (iIdx < interestSelected.length || eIdx < exploreSelected.length) {
    for (let k = 0; k < 2 && iIdx < interestSelected.length; k += 1) {
      const item = interestSelected[iIdx++];
      interleaved.push({ ...item.record, interest_score: item.interestScore, slot: "interest" });
    }
    if (eIdx < exploreSelected.length) {
      const item = exploreSelected[eIdx++];
      interleaved.push({ ...item.record, interest_score: item.interestScore, slot: "explore" });
    }
  }
  return [...interleaved, ...dismissed];
}

export function cron(time) {
  const [hour, minute] = time.split(":").map(Number);
  return `${minute} ${hour} * * *`;
}

export function runSample(proposal, asOf=issueDate) {
  const { collect, process, store, display } = proposal;
  const runAt = new Date().toISOString();
  const checkedAt = issueDate;
  const seen = new Set();
  let filtered = 0;
  let duplicates = 0;
  const records = [];

  for (const document of documents) {
    if (!fresh(document.eventDate, asOf, 30) || !fresh(document.publishedAt, asOf, 30) || !document.topics.includes(topics[collect.topic]?collect.topic:"tech") || !collect.sources.includes(document.kind) || (collect.via === "feeds" && document.channel !== "feeds")) {
      filtered += 1;
      continue;
    }
    if (seen.has(document.url)) {
      duplicates += 1;
      continue;
    }
    seen.add(document.url);

    const supports = new Set(document.evidence.filter(item => item.result === "support").map(item => item.publisher));
    const disagreement = document.evidence.some(item => item.result === "contradict");
    const verdict = disagreement ? "conflict" : supports.size >= process.evidence ? "verified" : "hold";
    const weightTotal = Object.keys(metrics).reduce((total, metric) => total + process[metric], 0);
    const weighted = Object.keys(metrics).reduce((total, metric) => total + document.scores[metric] * process[metric], 0);
    const score = Math.round(weighted / weightTotal);
    const record = {
      document,
      record_id: document.id,
      title: document.title,
      source_kind: sources[document.kind],
      source_url: document.url,
      published_at: document.publishedAt,
      collected_at: issueDate,
      checked_at: checkedAt,
      claim: document.claim,
      verdict,
      evidence_urls: document.evidence.map(item => item.url),
      evidence: document.evidence,
      impact_score: score,
      personal_score:relevance(document,proposal.display.interests || defaults),
      judgment:verdict==="verified"?document.judgment:verdict==="conflict"?"一部誤り・ミスリーディング":"情報不足・確認不能",
    };
    if (store.snapshot) record.source_excerpt = document.excerpt;
    records.push(record);
  }

  const shown = records.filter(record => record.verdict === "verified" && record.impact_score >= display.threshold)
    .sort((first, second) => second.personal_score - first.personal_score || second.impact_score - first.impact_score);
  const counts = {
    candidate: documents.length,
    filtered,
    duplicates,
    stored: records.length,
    verified: records.filter(record => record.verdict === "verified").length,
    hold: records.filter(record => record.verdict === "hold").length,
    conflict: records.filter(record => record.verdict === "conflict").length,
    shown: shown.length,
  };
  return { runAt, records, shown, counts };
}

export function compareRows(first, second) {
  const fields = [
    ["collect", "分野", p => topics[p.collect.topic] || topics.tech],
    ["collect", "定期実行", proposal => `毎日 ${proposal.collect.time} JST`],
    ["collect", "情報源", proposal => Object.keys(sources).filter(key => proposal.collect.sources.includes(key)).map(key => sources[key]).join(" / ") || "なし"],
    ["collect", "取得経路", proposal => transport[proposal.collect.via]],
    ["process", "確認に必要な一次資料", proposal => `${proposal.process.evidence} 件以上（独立した発表元）`],
    ["process", "影響度の配点（範囲／大きさ／緊急性）", proposal => Object.keys(metrics).map(key => proposal.process[key]).join(" / ")],
    ["store", "保存先", proposal => storageTargets[proposal.store.target]],
    ["store", "原文の抜粋", proposal => proposal.store.snapshot ? "保存する" : "保存しない"],
    ["display","関心の重み（開発／CS／産業）",p=>(p.display.interests || defaults).join(" / ")],
    ["display", "表示形式", proposal => formats[proposal.display.format]],
    ["display", "表示の最低スコア", proposal => `${proposal.display.threshold} / 100`],
  ];
  return fields.map(([layer, label, format]) => {
    const left = format(first);
    const right = format(second);
    return { layer, label, left, right, changed: left !== right };
  });
}
