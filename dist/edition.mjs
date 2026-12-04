// The issue and its summaries are editorial snapshots. Scores are editorial inputs.

export const topics = {
  tech: "AI・開発",
  economy: "経済・経営",
  world: "世界・政策",
};
export const pools = {
  tech: [["NVIDIA 技術発表","https://developer.nvidia.com/blog/","ir"],["Ai2 Research","https://allenai.org/blog","research"],["arXiv 新着論文","https://arxiv.org/list/cs.AI/recent","research"],["CPython ソース","https://github.com/python/cpython","code"],["GitHub Engineering","https://github.blog/engineering/","engineering"]],
  economy: [["キオクシア IR","https://www.kioxia-holdings.com/ja-jp/ir.html","ir"],["日本銀行","https://www.boj.or.jp/","government"],["米SEC EDGAR","https://www.sec.gov/edgar/search/","ir"],["取引所開示 JPX","https://www.jpx.co.jp/","ir"],["世界銀行","https://www.worldbank.org/en/news","org"],["経済研究論文","https://search.crossref.org/?q=monetary+policy","research"]],
  world: [["政策研究論文","https://search.crossref.org/?q=trade+policy","research"],["EU理事会","https://www.consilium.europa.eu/en/press/","government"],["国連貿易開発会議","https://unctad.org/news","org"],["世界銀行","https://www.worldbank.org/en/news","org"],["Amnesty International","https://www.amnesty.org/en/latest/","civil"],["Reuters World","https://www.reuters.com/world/","press"]],
};
export function routes(topic) {
  const rows = topic === "all" ? Object.values(pools).flat() : pools[topic] || [];
  return [...new Map(rows.map(row=>[row[1],row])).values()];
}
export const research = { title:"SWE-sweep：課題を渡さずにバグを見つけられるか", url:"https://arxiv.org/abs/2611.35250", date:"2026-11-25", text:"100リポジトリ・22言語の評価。論文が報告する最良の修正率は4.7%。課題を与えた場合の修正能力と、自力で課題を見つける能力を分けて測る。"};

export const subfields = ["モデル・研究","エージェント","ソフトウェア","ハードウェア","基盤・運用"];
export const judgments = ["正確","おおむね正確","一部誤り・ミスリーディング","誤り","情報不足・確認不能"];
export const jstDate = (date=new Date()) => new Date(date.getTime()+9*3600000).toISOString().slice(0,10);
export function fresh(date, asOf = jstDate(), maxDays = 1){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return false;
  const days=(Date.parse(asOf)-Date.parse(date))/86400000;
  return days>=0 && days<=maxDays;
}
export const editionStorageKey = "folio:edition";
export const grades = ["S", "A", "B", "C"];
export const scenarioTypes = ["基本", "楽観", "悲観"];
export const selectionModes = ["interest", "explore"];

export function validEdition(data) {
  if (!data || typeof data !== "object") return false;
  const urlOK = value => {
    try {
      const url = new URL(value);
      return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password;
    } catch {
      return false;
    }
  };
  const strArr = value => Array.isArray(value) && value.every(item => typeof item === "string");
  if (data.source_bias_note !== undefined && typeof data.source_bias_note !== "string") return false;
  if (data.structural_shifts !== undefined) {
    if (!Array.isArray(data.structural_shifts) || !data.structural_shifts.every(shift =>
      shift && typeof shift === "object" && /^[a-zA-Z0-9_-]+$/.test(shift.id) &&
      typeof shift.title === "string" && typeof shift.summary === "string" && strArr(shift.related_ids)
    )) return false;
  }
  return fresh(data.issueDate, data.issueDate) && Array.isArray(data.documents) && data.documents.every(doc =>
    doc && typeof doc === "object" &&
    /^[a-zA-Z0-9_-]+$/.test(doc.id) && urlOK(doc.url) && Array.isArray(doc.topics) && doc.topics.length >= 1 && doc.topics.every(t => Object.hasOwn(topics, t)) &&
    (doc.tags === undefined || strArr(doc.tags)) &&
    typeof doc.title === "string" && judgments.includes(doc.judgment) &&
    Array.isArray(doc.fit) && doc.fit.length === 3 && doc.fit.every(Number.isFinite) &&
    doc.scores && ["reach", "severity", "urgency"].every(k => Number.isFinite(doc.scores[k])) &&
    Array.isArray(doc.evidence) && doc.evidence.every(e => e && urlOK(e.url)) &&
    fresh(doc.eventDate, doc.eventDate) && fresh(doc.publishedAt, doc.publishedAt) &&
    (doc.grade === undefined || grades.includes(doc.grade)) &&
    (doc.misconceptions === undefined || strArr(doc.misconceptions)) &&
    (doc.background === undefined || typeof doc.background === "string") &&
    (doc.formula === undefined || typeof doc.formula === "string") &&
    (doc.terms === undefined || (Array.isArray(doc.terms) && doc.terms.every(t => t && typeof t.term === "string" && typeof t.definition === "string"))) &&
    (doc.analysis === undefined || (Array.isArray(doc.analysis) && doc.analysis.every(a => a && typeof a.label === "string" && typeof a.text === "string"))) &&
    (doc.scenarios === undefined || (Array.isArray(doc.scenarios) && doc.scenarios.every(s => s && scenarioTypes.includes(s.type) && typeof s.condition === "string"))) &&
    (doc.watch_metrics === undefined || strArr(doc.watch_metrics)) &&
    (doc.selection_mode === undefined || selectionModes.includes(doc.selection_mode)) &&
    (doc.original_title === undefined || typeof doc.original_title === "string"));
}

let defaultEdition;
let customEdition = false;
let archiveDate = "";
let archiveIndexCache = null;

async function fetchDefaultEdition({ force = false } = {}) {
  if (defaultEdition && !force) return defaultEdition;
  try {
    const response = await fetch(new URL("./data/edition.json", import.meta.url), { credentials: "same-origin", cache: force ? "no-cache" : "default", signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw Error("edition");
    const data = await response.json();
    if (!validEdition(data)) throw Error("edition");
    defaultEdition = data;
    return data;
  } catch {
    if (defaultEdition) return defaultEdition;
    return (await import("./fallback.mjs")).default;
  }
}

export async function listArchiveEditions({ force = false } = {}) {
  if (archiveIndexCache && !force) return archiveIndexCache;
  try {
    const response = await fetch(new URL("./data/archive/index.json", import.meta.url), { credentials: "same-origin", cache: "no-cache", signal: AbortSignal.timeout(4000) });
    if (!response.ok) throw Error("archive-index");
    const data = await response.json();
    const rows = Array.isArray(data?.editions)
      ? data.editions.filter(row => row && /^\d{4}-\d{2}-\d{2}$/.test(row.issueDate) && typeof row.file === "string" && /^\d{4}-\d{2}-\d{2}\.json$/.test(row.file))
      : [];
    archiveIndexCache = rows;
    return rows;
  } catch {
    if (archiveIndexCache?.length) return archiveIndexCache;
    const currentDefault = await fetchDefaultEdition();
    return currentDefault ? [{ issueDate: currentDefault.issueDate, count: currentDefault.documents.length, file: `${currentDefault.issueDate}.json` }] : [];
  }
}

export async function loadArchiveEdition(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dateStr || ""))) {
    throw Error("過去号の日付形式が正しくありません。");
  }
  const latest = await fetchDefaultEdition();
  const clearCustomStorage = () => {
    if (typeof localStorage !== "undefined") {
      try { localStorage.removeItem(editionStorageKey); } catch {}
    }
  };
  if (latest && latest.issueDate === dateStr) {
    clearCustomStorage();
    activeEdition = latest;
    issueDate = latest.issueDate;
    documents = latest.documents;
    customEdition = false;
    archiveDate = "";
    return activeEdition;
  }
  const response = await fetch(new URL(`./data/archive/${dateStr}.json`, import.meta.url), { credentials: "same-origin", signal: AbortSignal.timeout(5000) });
  if (!response.ok) throw Error(`過去号（${dateStr}）を読み込めませんでした。`);
  const data = await response.json();
  if (!validEdition(data)) throw Error(`過去号（${dateStr}）の形式が正しくありません。`);
  clearCustomStorage();
  activeEdition = data;
  issueDate = data.issueDate;
  documents = data.documents;
  customEdition = false;
  archiveDate = data.issueDate === latest?.issueDate ? "" : data.issueDate;
  return activeEdition;
}

async function loadEdition() {
  try {
    if (typeof localStorage !== "undefined") {
      const saved = localStorage.getItem(editionStorageKey);
      if (saved) {
        const data = JSON.parse(saved);
        if (validEdition(data)) {
          customEdition = true;
          return data;
        }
      }
    }
  } catch {
    // Ignore storage errors and fall back to bundled edition.
  }
  return fetchDefaultEdition();
}

let activeEdition = await loadEdition();
export let issueDate = activeEdition.issueDate;
export let documents = activeEdition.documents;
export const getEdition = () => activeEdition;
export const isCustomEdition = () => customEdition;
export const isArchiveEdition = () => Boolean(archiveDate);
export const getActiveArchiveDate = () => archiveDate;
export function setEdition(data, persistToStorage = true) {
  if (!validEdition(data)) throw Error("ブリーフィングJSONの形式が正しくありません。");
  if (persistToStorage && typeof localStorage !== "undefined") {
    localStorage.setItem(editionStorageKey, JSON.stringify(data));
  }
  activeEdition = data;
  issueDate = data.issueDate;
  documents = data.documents;
  customEdition = true;
  archiveDate = "";
  return activeEdition;
}
export async function resetEdition() {
  if (typeof localStorage !== "undefined") {
    try { localStorage.removeItem(editionStorageKey); } catch {}
  }
  const data = await fetchDefaultEdition({ force: true });
  activeEdition = data;
  issueDate = data.issueDate;
  documents = data.documents;
  customEdition = false;
  archiveDate = "";
  return activeEdition;
}
export const defaults=[5,3,2];
export function relevance(doc,weights=defaults){
  const total=weights.reduce((a,b)=>a+b,0);
  return Math.round(doc.fit.reduce((sum,fit,i)=>sum+fit*weights[i],0)/(total||1));
}
