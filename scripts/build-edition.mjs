import { readFile, writeFile, mkdir, readdir, unlink } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { jstDate, validEdition, topics } from "../dist/edition.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PROFILE_PATH = path.join(ROOT, "data", "profile.json");
const EDITION_JSON_PATH = path.join(ROOT, "dist", "data", "edition.json");
const ARCHIVE_DIR_PATH = path.join(ROOT, "dist", "data", "archive");
const FALLBACK_MJS_PATH = path.join(ROOT, "dist", "fallback.mjs");
export const MAX_ARCHIVE_DAYS = 14;

export const DEFAULT_PROFILE = {
  schema_version: 1,
  updated_at: "2026-01-01T00:00:00.000Z",
  topic_weights: { tech: 1, economy: 1, world: 1 },
  subfield_weights: {},
  tag_weights: {},
  source_weights: {},
  blocked_sources: [],
};

export const SOURCES = [
  // tech (AI・開発)
  { id: "hf-daily", name: "Hugging Face Daily Papers", topic: "tech", kind: "research", publisher: "Hugging Face / arXiv", type: "hf", url: "https://huggingface.co/api/daily_papers", baseTags: ["論文", "AI研究"] },
  { id: "arxiv-ai", name: "arXiv cs.AI", topic: "tech", kind: "research", publisher: "arXiv cs.AI", type: "rss", url: "https://rss.arxiv.org/rss/cs.AI", baseTags: ["論文", "AI研究"] },
  { id: "arxiv-cl", name: "arXiv cs.CL", topic: "tech", kind: "research", publisher: "arXiv cs.CL", type: "rss", url: "https://rss.arxiv.org/rss/cs.CL", baseTags: ["論文", "LLM"] },
  { id: "arxiv-se", name: "arXiv cs.SE", topic: "tech", kind: "research", publisher: "arXiv cs.SE", type: "rss", url: "https://rss.arxiv.org/rss/cs.SE", baseTags: ["ソフトウェア", "論文"] },
  { id: "openai-news", name: "OpenAI News", topic: "tech", kind: "engineering", publisher: "OpenAI", type: "rss", url: "https://openai.com/news/rss.xml", baseTags: ["AI基盤", "公式発表"] },
  { id: "nvidia-blog", name: "NVIDIA Blog", topic: "tech", kind: "ir", publisher: "NVIDIA", type: "rss", url: "https://blogs.nvidia.com/feed/", baseTags: ["半導体", "インフラ"] },
  { id: "github-eng", name: "GitHub Engineering", topic: "tech", kind: "engineering", publisher: "GitHub Engineering", type: "rss", url: "https://github.blog/engineering/feed/", baseTags: ["開発基盤", "ソフトウェア"] },
  { id: "deepmind-blog", name: "Google DeepMind Blog", topic: "tech", kind: "research", publisher: "Google DeepMind", type: "rss", url: "https://deepmind.google/blog/rss.xml", baseTags: ["AI研究", "モデル"] },
  { id: "hf-blog", name: "Hugging Face Blog", topic: "tech", kind: "engineering", publisher: "Hugging Face", type: "rss", url: "https://huggingface.co/blog/feed.xml", baseTags: ["オープンモデル", "開発基盤"] },

  // economy (経済・経営)
  { id: "boj-rss", name: "日本銀行", topic: "economy", kind: "government", publisher: "日本銀行", type: "rss", url: "https://www.boj.or.jp/rss/whatsnew.xml", baseTags: ["金融政策", "日本経済"] },
  { id: "mof-rss", name: "財務省", topic: "economy", kind: "government", publisher: "財務省", type: "rss", url: "https://www.mof.go.jp/news.rss", baseTags: ["財政", "日本経済"] },
  { id: "fed-rss", name: "Federal Reserve", topic: "economy", kind: "government", publisher: "米FRB", type: "rss", url: "https://www.federalreserve.gov/feeds/press_all.xml", baseTags: ["金融政策", "米国経済"] },
  { id: "ecb-rss", name: "ECB Press", topic: "economy", kind: "government", publisher: "欧州中央銀行（ECB）", type: "rss", url: "https://www.ecb.europa.eu/rss/press.html", baseTags: ["金融政策", "欧州"] },
  { id: "sec-rss", name: "SEC Press Releases", topic: "economy", kind: "ir", publisher: "米SEC", type: "rss", url: "https://www.sec.gov/news/pressreleases.rss", baseTags: ["企業開示", "規制"] },
  { id: "wb-economy", name: "世界銀行（経済）", topic: "economy", kind: "org", publisher: "世界銀行", type: "worldbank", url: "https://search.worldbank.org/api/v2/wds?format=json&rows=20&srt=docdt&order=desc&qterm=inflation+monetary+policy+growth", baseTags: ["マクロ経済", "国際機関"] },

  // world (世界・政策)
  { id: "eu-council", name: "EU理事会", topic: "world", kind: "government", publisher: "EU理事会", type: "rss", url: "https://www.consilium.europa.eu/en/rss/pressreleases.ashx", baseTags: ["欧州", "政策"] },
  { id: "un-news", name: "UN News", topic: "world", kind: "org", publisher: "国連ニュース", type: "rss", url: "https://news.un.org/feed/subscribe/en/news/all/rss.xml", baseTags: ["国連", "国際情勢"] },
  { id: "undrr-rss", name: "UNDRR", topic: "world", kind: "org", publisher: "国連防災機関（UNDRR）", type: "rss", url: "https://www.undrr.org/rss.xml", baseTags: ["防災・気候", "国連"] },
  { id: "wb-world", name: "世界銀行（国際政策）", topic: "world", kind: "org", publisher: "世界銀行", type: "worldbank", url: "https://search.worldbank.org/api/v2/wds?format=json&rows=20&srt=docdt&order=desc&qterm=global+trade+policy+climate+governance", baseTags: ["貿易・政策", "国際機関"] },
  { id: "ms-research", name: "Microsoft Research", topic: "tech", kind: "research", publisher: "Microsoft Research", type: "rss", url: "https://www.microsoft.com/en-us/research/feed/", baseTags: ["AI研究", "開発基盤"] },
  { id: "google-research", name: "Google Research", topic: "tech", kind: "research", publisher: "Google Research", type: "rss", url: "https://research.google/blog/rss/", baseTags: ["AI研究", "モデル"] },
  { id: "apple-ml", name: "Apple Machine Learning", topic: "tech", kind: "research", publisher: "Apple ML", type: "rss", url: "https://machinelearning.apple.com/rss.xml", baseTags: ["AI研究", "オンデバイス"] },
  { id: "aws-blog", name: "AWS Blog", topic: "tech", kind: "engineering", publisher: "AWS", type: "rss", url: "https://aws.amazon.com/blogs/aws/feed/", baseTags: ["クラウド", "インフラ"] },
  { id: "cloudflare-blog", name: "Cloudflare Blog", topic: "tech", kind: "engineering", publisher: "Cloudflare", type: "rss", url: "https://blog.cloudflare.com/rss/", baseTags: ["インフラ", "セキュリティ"] },
  { id: "netflix-tech", name: "Netflix TechBlog", topic: "tech", kind: "engineering", publisher: "Netflix", type: "rss", url: "https://netflixtechblog.com/feed", baseTags: ["ソフトウェア", "インフラ"] },
  { id: "mit-news", name: "MIT News", topic: "tech", kind: "research", publisher: "MIT News", type: "rss", url: "https://news.mit.edu/rss/feed", baseTags: ["研究", "科学"] },
  { id: "digital-jp", name: "デジタル庁", topic: "tech", kind: "government", publisher: "デジタル庁", type: "rss", url: "https://www.digital.go.jp/rss/news.xml", baseTags: ["政策", "日本"] },
  { id: "bis", name: "BIS", topic: "economy", kind: "org", publisher: "国際決済銀行（BIS）", type: "rss", url: "https://www.bis.org/doclist/all_pressrels.rss", baseTags: ["金融政策", "国際機関"] },
  { id: "bls", name: "BLS", topic: "economy", kind: "government", publisher: "米労働統計局（BLS）", type: "rss", url: "https://www.bls.gov/feed/bls_latest.rss", baseTags: ["物価", "雇用"] },
  { id: "bbc-business", name: "BBC Business", topic: "economy", kind: "press", publisher: "BBC", type: "rss", url: "https://feeds.bbci.co.uk/news/business/rss.xml", baseTags: ["市場・経営", "国際経済"] },
  { id: "guardian-business", name: "Guardian Business", topic: "economy", kind: "press", publisher: "Guardian", type: "rss", url: "https://www.theguardian.com/business/rss", baseTags: ["市場・経営", "欧州"] },
  { id: "cnbc", name: "CNBC", topic: "economy", kind: "press", publisher: "CNBC", type: "rss", url: "https://www.cnbc.com/id/100003114/device/rss/rss.html", baseTags: ["市場・経営", "米国経済"] },
  { id: "marketwatch", name: "MarketWatch", topic: "economy", kind: "press", publisher: "MarketWatch", type: "rss", url: "https://feeds.content.dowjones.io/public/rss/mw_topstories", baseTags: ["市場・経営", "米国経済"] },
  { id: "ft", name: "Financial Times", topic: "economy", kind: "press", publisher: "FT", type: "rss", url: "https://www.ft.com/rss/home", baseTags: ["市場・経営", "国際経済"] },
  { id: "wsj-world", name: "WSJ World News", topic: "world", kind: "press", publisher: "WSJ", type: "rss", url: "https://feeds.a.dj.com/rss/RSSWorldNews.xml", baseTags: ["国際情勢", "米国"] },
  { id: "bbc-world", name: "BBC World", topic: "world", kind: "press", publisher: "BBC", type: "rss", url: "https://feeds.bbci.co.uk/news/world/rss.xml", baseTags: ["国際情勢"] },
  { id: "guardian-world", name: "Guardian World", topic: "world", kind: "press", publisher: "Guardian", type: "rss", url: "https://www.theguardian.com/world/rss", baseTags: ["国際情勢", "欧州"] },
  { id: "aljazeera", name: "Al Jazeera", topic: "world", kind: "press", publisher: "Al Jazeera", type: "rss", url: "https://www.aljazeera.com/xml/rss/all.xml", baseTags: ["国際情勢", "中東"] },
  { id: "dw-world", name: "DW World", topic: "world", kind: "press", publisher: "DW", type: "rss", url: "https://rss.dw.com/rdf/rss-en-world", baseTags: ["国際情勢", "欧州"] },
  { id: "nhk", name: "NHKニュース", topic: "world", kind: "press", publisher: "NHK", type: "rss", url: "https://www.nhk.or.jp/rss/news/cat0.xml", baseTags: ["日本", "国際情勢"] },
  { id: "who", name: "WHO", topic: "world", kind: "org", publisher: "WHO", type: "rss", url: "https://www.who.int/rss-feeds/news-english.xml", baseTags: ["保健", "国際機関"] },
  { id: "nasa", name: "NASA", topic: "world", kind: "government", publisher: "NASA", type: "rss", url: "https://www.nasa.gov/rss/dyn/breaking_news.rss", baseTags: ["宇宙", "科学"] },
  { id: "wto", name: "WTO", topic: "world", kind: "org", publisher: "WTO", type: "rss", url: "https://www.wto.org/library/rss/latest_news_e.xml", baseTags: ["貿易・政策", "国際機関"] },
];

export function decodeEntities(text) {
  return String(text ?? "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) && code >= 0 && code <= 0x10FFFF ? String.fromCodePoint(code) : "";
    })
    .replace(/&#(\d+);/g, (_, num) => {
      const code = Number.parseInt(num, 10);
      return Number.isFinite(code) && code >= 0 && code <= 0x10FFFF ? String.fromCodePoint(code) : "";
    })
    .replace(/&(amp|lt|gt|quot|apos|nbsp);/g, (_, name) => ({
      amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
    })[name] || " ");
}

export function stripByline(text) {
  return String(text || "")
    .replace(/^By\s+[A-Z][\w.'-]+(?:\s+[A-Z][\w.'-]+){0,3}(?:,\s*[A-Z][\w.'-]+(?:\s+[A-Z][\w.'-]+){0,3})+(?:,?\s+and\s+[A-Z][\w.'-]+(?:\s+[A-Z][\w.'-]+){0,3})?\s+/, "")
    .replace(/^[\p{L} .'-]+(?:、[\p{L} .'-]+){3,}著\s*/u, "")
    .trim();
}

export function stripHtml(text) {
  return decodeEntities(text)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function isJapaneseText(text) {
  const s = String(text || "");
  if (!s.trim()) return true;
  const kanaCount = (s.match(/[\u3040-\u309F\u30A0-\u30FF]/g) || []).length;
  const cjkCount = (s.match(/[\u4E00-\u9FFF]/g) || []).length;
  return kanaCount >= 2 || (cjkCount >= 4 && !/[a-zA-Z]{6,}/.test(s));
}

export function isSupportedLanguage(text) {
  const s = String(text || "").trim();
  if (!s) return false;
  // Filter out Cyrillic/Arabic noise from non-EN/JA academic aggregators
  if (/[\u0400-\u04FF\u0600-\u06FF]{4,}/.test(s)) return false;
  return true;
}

function firstTagContent(block, tagNames) {
  for (const tag of tagNames) {
    const escaped = tag.replace(":", "\\:");
    const match = block.match(new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, "i"));
    if (match && match[1].trim()) return match[1].trim();
  }
  return "";
}

function extractLink(block) {
  const atomAlt = block.match(/<link\b[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)["'][^>]*\/?>/i)
    || block.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']alternate["'][^>]*\/?>/i);
  if (atomAlt) return decodeEntities(atomAlt[1]).trim();
  const atomAny = block.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*\/?>/i);
  if (atomAny) return decodeEntities(atomAny[1]).trim();
  const rssLink = firstTagContent(block, ["link", "guid"]);
  return decodeEntities(rssLink).trim();
}

export function parseDateToJst(raw, fallbackDate) {
  if (!raw) return null;
  const trimmed = String(raw).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed > fallbackDate ? fallbackDate : trimmed;
  const parsed = Date.parse(trimmed);
  if (!Number.isFinite(parsed)) return null;
  const dateStr = jstDate(new Date(parsed));
  return dateStr > fallbackDate ? fallbackDate : dateStr;
}

export function dateFromUrl(url) {
  const m = String(url || "").match(/(20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
}

export function parseFeedXml(xmlText, source, issueDate = jstDate()) {
  const items = [];
  const blocks = [
    ...String(xmlText || "").matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi),
    ...String(xmlText || "").matchAll(/<entry(?:\s[^>]*)?>([\s\S]*?)<\/entry>/gi),
  ];
  for (const match of blocks) {
    const block = match[1];
    const title = stripHtml(firstTagContent(block, ["title"]));
    const url = extractLink(block);
    const summary = stripHtml(firstTagContent(block, ["description", "summary", "content:encoded", "content"]))
      .replace(/^arXiv:\S+\s+Announce Type:\s*[\w-]+\s+Abstract:\s*/i, "")
      .trim();
    const dateRaw = firstTagContent(block, ["pubDate", "published", "updated", "dc:date", "date"]);
    const feedDate = parseDateToJst(dateRaw, issueDate);
    const urlDate = dateFromUrl(url);
    const publishedAt = [feedDate, urlDate].filter(Boolean).sort()[0] || null;
    if (!title || !url || !isSupportedLanguage(title)) continue;
    items.push({
      title: title.replace(/…+/g, "").replace(/\.\.\./g, "。").slice(0, 180),
      url,
      summary: stripByline(summary).replace(/…+/g, "").slice(0, 1500),
      publishedAt,
      topic: source.topic,
      kind: source.kind,
      publisher: source.publisher,
      baseTags: source.baseTags || [],
      sourceId: source.id,
      channel: "feeds",
    });
  }
  return items;
}

export function normalizeCandidateUrl(rawUrl) {
  try {
    const url = new URL(String(rawUrl || "").trim());
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) return "";
    url.hash = "";
    for (const key of [...url.searchParams.keys()]) {
      if (/^(utm_|fbclid|gclid|ref|source)/i.test(key)) url.searchParams.delete(key);
    }
    return url.origin + url.pathname.replace(/\/+$/, "") + (url.search ? url.search : "");
  } catch {
    return "";
  }
}

export function normalizeTitleKey(title) {
  return String(title || "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

export function titleSimilarity(a, b) {
  const s1 = normalizeTitleKey(a);
  const s2 = normalizeTitleKey(b);
  if (!s1 || !s2) return 0;
  if (s1 === s2) return 1;
  if (s1.length < 3 || s2.length < 3) return 0;
  const bigrams = s => {
    const set = new Set();
    for (let i = 0; i < s.length - 1; i += 1) set.add(s.slice(i, i + 2));
    return set;
  };
  const b1 = bigrams(s1);
  const b2 = bigrams(s2);
  let shared = 0;
  for (const gram of b1) if (b2.has(gram)) shared += 1;
  return (2 * shared) / (b1.size + b2.size);
}

export function dedupeCandidates(candidates) {
  const kept = [];
  const seenUrls = new Set();
  const seenTitles = [];
  for (const item of candidates) {
    const normUrl = normalizeCandidateUrl(item.url);
    if (!normUrl || seenUrls.has(normUrl)) continue;
    const titleKey = normalizeTitleKey(item.title);
    if (!titleKey) continue;
    if (seenTitles.some(prev => titleSimilarity(prev, item.title) >= 0.82)) continue;
    seenUrls.add(normUrl);
    seenTitles.push(item.title);
    kept.push({ ...item, url: normUrl });
  }
  return kept;
}

const TAG_RULES = [
  [/\b(agent|agentic|tool[- ]?use|workflow|mcp)\b|エージェント/i, "エージェント"],
  [/\b(gpu|cuda|blackwell|rubin|chip|semiconductor|tsmc|nvidia|hardware)\b|半導体|GPU/i, "半導体"],
  [/\b(llm|language model|vlm|transformer|reasoning|inference|multimodal|benchmark|reinforcement learning)\b|言語モデル|推論/i, "LLM"],
  [/\b(open[- ]?source|open[- ]?weight|github|compiler|software|code|sdk|api|modernization)\b|オープン|開発基盤/i, "開発基盤"],
  [/\b(security|safety|alignment|privacy|cyber|vulnerability)\b|セキュリティ|安全性/i, "セキュリティ"],
  [/\b(inflation|cpi|hicp|interest rate|monetary|central bank|fed|fednow|ecb|boj|bond|treasury|yield)\b|物価|金利|金融政策|日銀|国債/i, "金融政策"],
  [/\b(trade|tariff|export control|sanction|supply chain|investment|odi|fdi|geopolit)\b|貿易|関税|規制|経済安保|対外投資/i, "経済安保"],
  [/\b(eu|europe|eurostat|european|brussels|council)\b|欧州|EU/i, "欧州"],
  [/\b(climate|energy|power|grid|carbon|disaster|resilience|undrr)\b|気候|電力|エネルギー|災害|防災/i, "エネルギー・気候"],
  [/\b(regulation|policy|act|law|treaty|digital id|governance|compliance|sec|mou|supervisory)\b|政策|法案|規則|制度|規制/i, "規制・政策"],
  [/\b(capex|earnings|revenue|market|cloud|datacenter|startup|venture|swap|adviser|proxy|mortgage|credit)\b|決算|投資|市場|経営/i, "市場・経営"],
];

const GLOSSARY_RULES = [
  [/\b(agentic|agent)\b|エージェント/i, { term: "AIエージェント", definition: "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。" }],
  [/\b(vlm|vision[- ]?language|visual)\b/i, { term: "VLM", definition: "Vision-Language Model。画像・画面とテキストを同時に理解・処理するマルチモーダルモデル。" }],
  [/\b(reinforcement learning|\brl\b)\b|強化学習/i, { term: "強化学習（RL）", definition: "環境からの報酬信号をもとにAIの行動・推論方針を最適化する学習手法。" }],
  [/\b(physical ai|robot)\b|フィジカルAI/i, { term: "フィジカルAI", definition: "ロボットや工場設備など物理世界のセンサー・制御と連動して動くAI基盤。" }],
  [/\b(open model|open[- ]?weight|open[- ]?source)\b|オープンモデル/i, { term: "オープンモデル", definition: "モデルの重みやコードが公開され、自社環境で検証・カスタマイズ・運用できるAIモデル。" }],
  [/\b(fednow)\b/i, { term: "FedNow", definition: "米連邦準備制度（FRB）が24時間365日稼働で提供する銀行間即時決済インフラ。" }],
  [/\b(proxy voting)\b|議決権行使/i, { term: "議決権行使助言", definition: "機関投資家・投資顧問が株主総会で受託者責任に基づき議決権を行使する際のガバナンス実務。" }],
  [/\b(security-based swap|swap)\b|スワップ/i, { term: "証券ベーススワップ", definition: "単一証券や狭い指数の価格変動を交換するデリバティブ契約。米SECの報告規制対象。" }],
  [/\b(mou|memorandum of understanding)\b|覚書/i, { term: "監督協力覚書（MOU）", definition: "各国の金融監督当局間で情報共有・検査協力の枠組みを定める公式合意文書。" }],
  [/\b(ecb|eurozone|euro area)\b|欧州中央銀行/i, { term: "ECB", definition: "欧州中央銀行（European Central Bank）。ユーロ圏の金融政策と銀行監督を担う。" }],
  [/\b(sec)\b/i, { term: "米SEC", definition: "米国証券取引委員会。上場企業の開示、投資顧問、証券市場の監視を担う規制当局。" }],
  [/\b(undrr|disaster risk|resilience)\b|防災/i, { term: "UNDRR", definition: "国連防災機関。気候変動・自然災害に対する各国のレジリエンス強化と国際枠組みを推進。" }],
  [/\b(council|parliament|eu rules|directive)\b|EU理事会/i, { term: "EU理事会", definition: "EU加盟国政府の閣僚で構成され、欧州議会とともにEU法案を採択する意思決定機関。" }],
  [/日銀当座預金|国債金利/i, { term: "金融調節・国債金利", definition: "日銀当座預金の増減や国債利回りの推移は、市場の流動性と金利見通しを測る基本指標。" }],
];

export function inferSubfield(title, summary, topic) {
  const text = `${title} ${summary}`;
  if (topic === "tech") {
    if (/\b(agent|agentic|tool|mcp)\b|エージェント/i.test(text)) return "エージェント";
    if (/\b(gpu|chip|hardware|cuda|semiconductor|nvidia|datacenter|rubin)\b|半導体/i.test(text)) return "ハードウェア";
    if (/\b(cloud|kubernetes|infra|serving|inference|deploy|security|ec2)\b|基盤|運用/i.test(text)) return "基盤・運用";
    if (/\b(software|code|compiler|github|sdk|api|engineering|modernization)\b|ソフトウェア/i.test(text)) return "ソフトウェア";
    return "モデル・研究";
  }
  if (topic === "economy") {
    if (/\b(inflation|cpi|hicp|monetary|rate|boj|fed|fednow|ecb)\b|金融|物価|日銀/i.test(text)) return "金融・物価";
    if (/\b(sec|filing|earnings|capex|market|stock|company|swap|adviser|proxy)\b|開示|決算|経営/i.test(text)) return "企業・市場";
    if (/\b(fiscal|budget|tax|debt|ministry of finance)\b|財政|税制|財務|国債/i.test(text)) return "財政・マクロ";
    return "経済・産業";
  }
  if (/\b(trade|tariff|export|sanction|odi|investment)\b|貿易|経済安保|投資規制/i.test(text)) return "通商・経済安保";
  if (/\b(digital|ai act|cyber|privacy|data)\b|デジタル|規制/i.test(text)) return "デジタル政策";
  if (/\b(climate|disaster|energy|environment|undrr)\b|気候|災害|環境|防災/i.test(text)) return "気候・防災";
  return "国際・外交";
}

export function inferTags(title, summary, baseTags = []) {
  const text = `${title} ${summary}`;
  const set = new Set();
  for (const [regex, label] of TAG_RULES) {
    if (regex.test(text)) set.add(label);
    if (set.size >= 4) break;
  }
  for (const tag of baseTags) {
    if (set.size >= 4) break;
    if (tag) set.add(tag);
  }
  if (!set.size) set.add("一次情報");
  return [...set].slice(0, 4);
}

export function inferTerms(title, summary) {
  const text = `${title} ${summary}`;
  const matched = [];
  const seen = new Set();
  for (const [regex, entry] of GLOSSARY_RULES) {
    if (regex.test(text) && !seen.has(entry.term)) {
      seen.add(entry.term);
      matched.push(entry);
      if (matched.length >= 3) break;
    }
  }
  return matched;
}

export async function translateTextToJa(text, fetchImpl = fetch) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (!clean || isJapaneseText(clean)) return clean;

  // 1) Public Google Translate endpoint (zero-dependency, no API key required)
  try {
    const url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ja&dt=t&q=" + encodeURIComponent(clean.slice(0, 500));
    const res = await fetchImpl(url, {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      headers: { "User-Agent": "FolioBot/1.0" },
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const data = await res.json();
      const translated = Array.isArray(data?.[0]) ? data[0].map(part => part?.[0] || "").join("").trim() : "";
      if (translated && isJapaneseText(translated)) return translated;
    }
  } catch {
    // Fallback to next provider
  }

  // 2) Fallback: MyMemory public translation API
  try {
    const url = "https://api.mymemory.translated.net/get?langpair=en|ja&q=" + encodeURIComponent(clean.slice(0, 450));
    const res = await fetchImpl(url, {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const data = await res.json();
      const translated = String(data?.responseData?.translatedText || "").trim();
      if (translated && isJapaneseText(translated) && !/MYMEMORY WARNING/i.test(translated)) return translated;
    }
  } catch {
    // Keep original if offline
  }

  return clean;
}

export const MAX_NEWS_TITLE_LEN = 80;
export const MAX_PAPER_TITLE_LEN = 100;
export const MAX_CLAIM_LEN = 360;

export function truncateClean(text, maxLen) {
  const s = String(text || "").replace(/\s+/g, " ").trim();
  if (s.length <= maxLen) return s;
  const slice = s.slice(0, maxLen);
  const sentenceEnd = Math.max(slice.lastIndexOf("。"), slice.lastIndexOf(". "), slice.lastIndexOf("！"), slice.lastIndexOf("？"));
  if (sentenceEnd >= Math.floor(maxLen * 0.4)) return slice.slice(0, sentenceEnd + 1).trim();
  const breakAt = Math.max(slice.lastIndexOf("、"), slice.lastIndexOf("："), slice.lastIndexOf(" "), slice.lastIndexOf("・"));
  const cut = breakAt >= Math.floor(maxLen * 0.6) ? slice.slice(0, breakAt) : slice;
  return cut.replace(/[、：:・\-\s]+$/, "") + "。";
}

export function formatHeadline(rawTitle, doc = {}) {
  let t = String(rawTitle || "").replace(/\s+/g, " ").trim();
  const isPaper = doc.kind === "research";
  // Fix common machine-translation artifacts
  t = t
    .replace(/議会と議会/g, "EU理事会と欧州議会")
    .replace(/市議会と議会/g, "EU理事会と欧州議会")
    .replace(/連邦準備制度理事会は、/g, "米FRB、")
    .replace(/連邦準備制度理事会、/g, "米FRB、")
    .replace(/米国証券取引委員会（SEC）/g, "米SEC")
    .replace(/証券取引委員会は本日、/g, "米SEC、")
    .replace(/メディア勧告\s*[-–—:]\s*/g, "EU日程：")
    .replace(/メディアアドバイザリー\s*[-–—:]\s*/g, "EU日程：");

  if (!isPaper) {
    t = t
      .replace(/を発表しました。?$/g, "を発表")
      .replace(/を最終決定しました。?$/g, "を最終決定")
      .replace(/を採択しました。?$/g, "を採択")
      .replace(/に合意しました。?$/g, "に合意")
      .replace(/を提案しました。?$/g, "を提案")
      .replace(/を進化させます。?$/g, "へ拡大")
      .replace(/。$/g, "");
  }
  const limit = isPaper ? MAX_PAPER_TITLE_LEN : MAX_NEWS_TITLE_LEN;
  return truncateClean(t, limit);
}

// Article text uses logic symbols instead of sentence periods:
// ➡ major consequence / turn, → small sequence / cause,
// ↔ contrast, ∵ reason, ∴ conclusion. The semantic symbols
// (➡/↔/∵/∴) are chosen by the editorial layer; the no-LLM
// fallback can only mark plain sequence, so it uses → and
// never invents a contrast or conclusion it cannot verify.
export function formatLogicText(rawText, maxLen = MAX_CLAIM_LEN) {
  const t = String(rawText || "").replace(/\s+/g, " ").trim()
    .replace(/…+/g, "").replace(/\.{3,}/g, "")
    .replace(/議会と議会|市議会と議会/g, "EU理事会と欧州議会")
    .replace(/モデル\s*トレイ/g, "モデル学習");
  if (!t) return "";
  return truncateClean(t, maxLen)
    .replace(/。\s*(?=\S)/g, " → ")
    .replace(/。+$/g, "")
    .replace(/\s*→\s*$/g, "")
    .trim();
}

export function formatClaim(rawClaim, title = "", doc = {}) {
  const c = formatLogicText(rawClaim, MAX_CLAIM_LEN);
  if (!c) return `${doc.publisher || "一次機関"}による公式発表 → 詳細は原文リンクで確認`;
  return c;
}

export async function translateWithGemini(docs, fetchImpl = fetch) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  const targets = docs.map((d, idx) => ({ idx, kind: d.kind, publisher: d.publisher, title: d.title, claim: d.claim, excerpt: (d.excerpt || "").slice(0, 1200) }));
  if (!targets.length) return docs;
  try {
    const prompt = [
      "あなたは朝刊の編集者です。以下の記事一覧を、読者が原文を開かなくても要点・背景・影響まで把握できる日本語の朝刊記事に編集してください。入力の claim / excerpt は一次資料・報道の本文抜粋です。そこに書かれていない事実・数値を invent しないでください。",
      "ルール:",
      `- title: 釣りタイトル禁止。ただし読者が「これは読むべきだ」と分かる具体性のある見出しにする。誰が・何を・どう変えたか、数値や固有名詞があれば入れる。直訳調・官僚調（〜について、〜に関するお知らせ）は避ける。24〜${MAX_NEWS_TITLE_LEN}文字。論文は内容が伝わる簡潔な題（${MAX_PAPER_TITLE_LEN}文字以内）。`,
      "- claim: 確定事実。何が起きたか・決まったかを数値・日付・対象込みで。文区切りは「。」でなく記号で論理関係を示す: ➡大きな帰結・本筋の転換、→小さな順接・因果、↔逆接・対比、∵理由、∴結論。末尾の「。」なし。1秒で関係が分かる形。見出しの繰り返し禁止。",
      "- background: 背景・概念。この出来事がなぜ今起きたか、前提となる経緯や用語の意味を120〜300文字。前提知識ゼロの読者が興味を持てる水準で。文区切りは「。」でなく記号で論理関係を示す: ➡大きな帰結・本筋の転換、→小さな順接・因果、↔逆接・対比、∵理由、∴結論。末尾の「。」なし。「自動収集」「選出されました」のような制作過程の説明は絶対に書かない。",
      "- insight: なぜ重要か。読者の仕事・投資・生活・理解にどう関わるか、次に何が変わりうるかを80〜200文字。記号表記はbackgroundと同じ、末尾の「。」なし。当たり前の一般論禁止。",
      "- limit: 未確認点・注意点。この記事だけでは分からないこと、続報で確認すべき点を短く。末尾の「。」なし。なければ空文字にする。",
      "- watch: 次に見る指標・出来事を2つ、短い名詞句で。",
      '出力は JSON 配列 [{"idx":0,"title":"...","claim":"...","background":"...","insight":"...","limit":"...","watch":["...","..."]}] のみとしてください。',
      JSON.stringify(targets),
    ].join("\n");
    const res = await fetchImpl("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
      method: "POST",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json" },
      }),
      signal: AbortSignal.timeout(60000),
    });
    if (!res.ok) { console.error(`Gemini editorial layer failed: HTTP ${res.status} ${(await res.text()).slice(0, 300)}`); return null; }
    const body = await res.json();
    const raw = body?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    const byIdx = new Map(parsed.map(item => [item.idx, item]));
    return docs.map((doc, idx) => {
      const tr = byIdx.get(idx);
      if (!tr) return { ...doc, title: formatHeadline(doc.title, doc), claim: formatClaim(doc.claim, doc.title, doc) };
      const title = formatHeadline(typeof tr.title === "string" && tr.title.trim() ? tr.title.trim() : doc.title, doc);
      const pick = (v, fallback, max) => (typeof v === "string" && v.trim() ? formatLogicText(v.trim(), max) : fallback);
      return {
        ...doc,
        original_title: !isJapaneseText(doc.title) ? doc.title : doc.original_title,
        title,
        claim: pick(tr.claim, formatClaim(doc.claim, title, doc), 320),
        background: pick(tr.background, doc.background, 340),
        insight: pick(tr.insight, doc.insight, 240),
        limit: pick(tr.limit, doc.limit, 160),
        watch_metrics: Array.isArray(tr.watch) && tr.watch.length ? tr.watch.slice(0, 3).map(String) : doc.watch_metrics,
      };
    });
  } catch (err) {
    console.error(`Gemini editorial layer error: ${err.message}`);
    return null;
  }
}

// --- No-key background backfill -------------------------------------------
// Root cause of emptyBackground (24/30 on 2026-12-22): toEditionDocument
// and the fallback below only build background from RSS summary
// sentences [2..5], and most feeds ship 1-2 sentence summaries. When
// the Gemini editorial layer is unavailable (key unset/failing), the
// only remaining primary-source text is the article page itself, so
// for selected docs whose background is still empty we fetch that one
// page and reuse its own sentences (meta description / lead
// paragraphs) that do not duplicate the claim. No invented text, no
// template filler: any failure leaves background empty as before.
// This runs only in the no-key path below, so a working Gemini layer
// still wins and no article pages are fetched in that case.
const ARTICLE_BOILERPLATE = /cookie|subscribe|sign up|sign in|log in|copyright|all rights reserved|share this|related articles|advertisement|privacy policy|terms of (use|service)|クッキー|プライバシー|著作権|関連記事|会員登録|ログイン|広告/i;

export function extractArticleText(html) {
  const raw = String(html || "").slice(0, 400000);
  const metas = [];
  for (const m of raw.matchAll(/<meta\b[^>]*>/gi)) {
    const tag = m[0];
    const key = (tag.match(/(?:property|name)\s*=\s*["']([^"']+)["']/i) || [])[1] || "";
    if (!/^(og:description|twitter:description|description)$/i.test(key)) continue;
    const content = (tag.match(/content\s*=\s*["']([^"']+)["']/i) || [])[1];
    if (content) metas.push(decodeEntities(content).replace(/\s+/g, " ").trim());
  }
  const body = raw
    .replace(/<(script|style|nav|header|footer|aside|noscript|svg|form|button)\b[\s\S]*?<\/\1>/gi, " ");
  const paragraphs = [];
  for (const m of body.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) {
    const text = stripHtml(m[1]);
    const minLen = isJapaneseText(text) ? 30 : 50;
    if (text.length < minLen || ARTICLE_BOILERPLATE.test(text)) continue;
    if (/^(by|published|updated|share|follow)\b/i.test(text)) continue;
    paragraphs.push(text);
    if (paragraphs.length >= 8) break;
  }
  return [...new Set([...metas, ...paragraphs])].join(" ");
}

function overlapTokens(text) {
  const s = String(text || "").toLowerCase();
  if (isJapaneseText(s)) {
    const chars = s.replace(/[^\u3040-\u30ff\u4e00-\u9fff]/g, "");
    const grams = new Set();
    for (let i = 0; i + 1 < chars.length; i++) grams.add(chars.slice(i, i + 2));
    return grams;
  }
  return new Set(s.match(/[a-z][a-z0-9-]{3,}/g) || []);
}

export function pickBackgroundSource(articleText, doc = {}) {
  const known = overlapTokens(`${doc.title || ""} ${doc.claim || ""} ${doc.excerpt || ""}`);
  const sentences = String(articleText || "").replace(/\s+/g, " ").trim()
    .split(/(?<=[.!?])\s+|(?<=。)/)
    .map(x => x.trim())
    .filter(x => x.length > 20 && !ARTICLE_BOILERPLATE.test(x) && !/…|\.{3,}/.test(x));
  const picked = [];
  for (const sentence of sentences) {
    const tokens = overlapTokens(sentence);
    if (tokens.size >= 5) {
      let shared = 0;
      for (const t of tokens) if (known.has(t)) shared++;
      // Same fact restated (lead paragraph / meta usually repeats the
      // claim): skip it, background must add information.
      if (shared / tokens.size > 0.65) continue;
    }
    if (picked.some(prev => prev === sentence)) continue;
    picked.push(sentence);
    if (picked.length >= 3 || picked.join(" ").length >= 500) break;
  }
  const joined = picked.join(" ").trim();
  return joined.length >= 40 ? joined.slice(0, 700) : null;
}

export async function fetchArticleBackgroundSource(doc, fetchImpl = fetch) {
  try {
    const url = new URL(doc?.url || "");
    if (!/^https?:$/.test(url.protocol) || /\.pdf$/i.test(url.pathname)) return null;
    const res = await fetchImpl(url.href, {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      headers: { "User-Agent": "FolioBot/1.0 (+https://github.com/)", Accept: "text/html" },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;
    const type = res.headers?.get?.("content-type") || "";
    if (type && !/text\/html|application\/xhtml|text\/plain/i.test(type)) return null;
    return pickBackgroundSource(extractArticleText(await res.text()), doc);
  } catch {
    return null; // paywall / timeout / bot block: stay empty, never crash the edition
  }
}

export async function localizeDocuments(docs, { fetchImpl = fetch } = {}) {
  if (process.env.GEMINI_API_KEY) {
    const edited = [];
    let ok = true;
    for (let i = 0; i < docs.length; i += 6) {
      const part = await translateWithGemini(docs.slice(i, i + 6), fetchImpl);
      if (!part) { ok = false; break; }
      edited.push(...part);
    }
    if (ok && edited.length === docs.length) return edited;
    console.error("Gemini editorial layer unavailable; falling back to translation.");
  }

  const localized = [];
  // Process in small batches of 5 to avoid rate limiting
  for (let i = 0; i < docs.length; i += 5) {
    const batch = docs.slice(i, i + 5);
    const done = await Promise.all(batch.map(async doc => {
      const origTitle = doc.title;
      const fallbackClaim = `${doc.publisher}による一次発表・公開資料：「${origTitle}」`;
      const isFallbackClaim = doc.claim === fallbackClaim;
      const needsTitle = !isJapaneseText(doc.title);
      const needsClaim = !isFallbackClaim && !isJapaneseText(doc.claim);
      // No-LLM fallback: fill claim/background from the primary-source excerpt
      // itself (first sentences = what happened, next sentences = background)
      // instead of leaving English excerpts and identical template lines.
      const sentences = String(doc.excerpt || "").replace(/\s+/g, " ").trim()
        .split(/(?<=[.!?。])\s+/).filter(s => s.length > 20);
      const claimSource = isFallbackClaim && sentences.length ? sentences.slice(0, 2).join(" ") : null;
      let bgSource = sentences.length > 2
        ? sentences.slice(2, 5).join(" ")
        : (doc.background && !isJapaneseText(doc.background) && doc.background.length >= 40 ? doc.background : null);
      // Still empty (short RSS summary): backfill from the article
      // page itself. Only these docs are fetched, in the existing
      // batches of 5, each with its own timeout.
      if (!bgSource && !doc.background) {
        bgSource = await fetchArticleBackgroundSource(doc, fetchImpl);
      }
      if (!needsTitle && !needsClaim && !claimSource && !bgSource) {
        return { ...doc, title: formatHeadline(doc.title, doc), claim: formatClaim(doc.claim, doc.title, doc), background: formatLogicText(doc.background, 340) };
      }
      const [jaTitle, jaClaim, jaBackground] = await Promise.all([
        needsTitle ? translateTextToJa(doc.title, fetchImpl) : Promise.resolve(doc.title),
        claimSource ? translateTextToJa(claimSource.slice(0, 600), fetchImpl)
          : needsClaim ? translateTextToJa(doc.claim, fetchImpl) : Promise.resolve(doc.claim),
        bgSource ? translateTextToJa(bgSource.slice(0, 700), fetchImpl) : Promise.resolve(null),
      ]);
      const finalTitle = formatHeadline(jaTitle || doc.title, doc);
      const rawFinalClaim = isFallbackClaim && !(jaClaim && isJapaneseText(jaClaim))
        ? `${doc.publisher}の公式公開資料 → 背景と詳細は原文リンクから一次確認`
        : (jaClaim || doc.claim);
      const finalClaim = formatClaim(rawFinalClaim, finalTitle, doc);
      const formattedBackground = jaBackground && isJapaneseText(jaBackground)
        ? formatLogicText(jaBackground, 340) : formatLogicText(doc.background, 340);
      // Last guard against claim duplication after translation.
      const finalBackground = formattedBackground && finalClaim
        && (formattedBackground.startsWith(finalClaim.slice(0, 40)) || finalClaim.startsWith(formattedBackground.slice(0, 40)))
        ? "" : formattedBackground;
      return {
        ...doc,
        ...(needsTitle && finalTitle !== origTitle ? { original_title: origTitle } : {}),
        title: finalTitle,
        claim: finalClaim,
        background: finalBackground,
      };
    }));
    localized.push(...done);
  }
  return localized;
}

const KIND_IMPORTANCE = { government: 16, ir: 15, org: 13, engineering: 12, research: 11, code: 10, press: 8, civil: 8 };

export const MAX_STORY_AGE_DAYS = 2;
export const RELAXED_STORY_AGE_DAYS = 3;
export const MAX_PER_PUBLISHER = 2;

export function selectEditionStories(candidates, profile = DEFAULT_PROFILE, options = {}) {
  const perTopic = options.perTopic ?? 10;
  const interestRatio = options.interestRatio ?? 0.7;
  const issueDate = options.issueDate ?? jstDate();
  const excludeUrls = new Set((options.excludeUrls || []).map(u => normalizeCandidateUrl(u)).filter(Boolean));
  const excludeTitleKeys = new Set((options.excludeTitles || []).map(normalizeTitleKey).filter(Boolean));
  const blocked = new Set((profile.blocked_sources || []).map(s => String(s).toLowerCase()));
  const topicW = profile.topic_weights || {};
  const subfieldW = profile.subfield_weights || {};
  const tagW = profile.tag_weights || {};
  const sourceW = profile.source_weights || {};

  const enriched = dedupeCandidates(candidates)
    .filter(item => Object.hasOwn(topics, item.topic))
    .filter(item => !blocked.has(String(item.publisher || "").toLowerCase()))
    .filter(item => !excludeUrls.has(normalizeCandidateUrl(item.url)))
    .filter(item => !excludeTitleKeys.has(normalizeTitleKey(item.title)))
    .filter(item => /^\d{4}-\d{2}-\d{2}$/.test(item.publishedAt || ""))
    .map(item => {
      const subfield = item.subfield || inferSubfield(item.title, item.summary || "", item.topic);
      const tags = Array.isArray(item.tags) && item.tags.length ? item.tags.slice(0, 4) : inferTags(item.title, item.summary || "", item.baseTags);
      const daysOld = Math.max(0, Math.min(30, Math.round((Date.parse(issueDate) - Date.parse(item.publishedAt || issueDate)) / 86400000) || 0));
      const recencyBonus = Math.max(0, 30 - daysOld * 12);
      const primaryBonus = KIND_IMPORTANCE[item.kind] ?? 8;
      // Cap stacked weights so one publisher cannot win on profile overlap alone:
      // the strongest single signal counts fully, the rest only weakly.
      const signals = [subfieldW[subfield] || 0, sourceW[item.publisher] || 0, ...tags.map(t => tagW[t] || 0)]
        .sort((a, b) => b - a);
      const knownSignal = Math.min(3, (signals[0] || 0) + 0.25 * signals.slice(1).reduce((s, v) => s + Math.max(0, v), 0));
      const topicSignal = topicW[item.topic] || 0;
      const interestScore = 50 + (knownSignal + topicSignal) * 8 + recencyBonus;
      const importanceScore = 60 + primaryBonus + recencyBonus + (tags.includes("経済安保") || tags.includes("半導体") || tags.includes("金融政策") ? 5 : 0);
      return { ...item, subfield, tags, knownSignal, interestScore, importanceScore, daysOld };
    });

  const selectedAll = [];
  const summaryByTopic = {};

  for (const topic of Object.keys(topics)) {
    const topicPool = enriched.filter(item => item.topic === topic);
    let pool = topicPool.filter(item => item.daysOld <= MAX_STORY_AGE_DAYS);
    let relaxed = false;
    if (pool.length < perTopic) {
      pool = topicPool.filter(item => item.daysOld <= RELAXED_STORY_AGE_DAYS);
      relaxed = pool.some(item => item.daysOld > MAX_STORY_AGE_DAYS);
    }
    pool = pool.map(item => ({ ...item, freshness_relaxed: item.daysOld > MAX_STORY_AGE_DAYS }));
    const targetCount = Math.min(perTopic, pool.length);
    const interestTarget = targetCount >= 2 ? Math.round(targetCount * interestRatio) : targetCount;
    const exploreTarget = targetCount - interestTarget;

    const byInterest = [...pool].sort((a, b) => b.interestScore - a.interestScore || b.importanceScore - a.importanceScore);
    const pickedInterest = [];
    const usedIds = new Set();
    const sourceCap = new Map();
    const regionCap = new Map();
    const regionOf = item => (item.tags || []).find(t => ["欧州", "米国経済", "米国", "日本", "日本経済", "中東", "アジア"].includes(t)) || "";
    const maxPerSource = MAX_PER_PUBLISHER;

    const tryPick = (list, target, dest, mode, enforceCap) => {
      for (const item of list) {
        if (dest.length >= target) break;
        if (usedIds.has(item.url)) continue;
        const count = sourceCap.get(item.publisher) || 0;
        if (enforceCap && count >= maxPerSource) continue;
        const region = regionOf(item);
        if (enforceCap && region && (regionCap.get(region) || 0) >= 4) continue;
        usedIds.add(item.url);
        sourceCap.set(item.publisher, count + 1);
        if (region) regionCap.set(region, (regionCap.get(region) || 0) + 1);
        dest.push({ ...item, selection_mode: mode });
      }
    };

    tryPick(byInterest, interestTarget, pickedInterest, "interest", true);

    const remaining = pool.filter(item => !usedIds.has(item.url));
    const byExplore = [...remaining].sort((a, b) =>
      Number(a.knownSignal <= 0) === Number(b.knownSignal <= 0)
        ? (a.knownSignal - b.knownSignal) || (b.importanceScore - a.importanceScore)
        : Number(b.knownSignal <= 0) - Number(a.knownSignal <= 0)
    );
    const pickedExplore = [];
    tryPick(byExplore, exploreTarget, pickedExplore, "explore", true);
    // Fill any shortfall from the full pool, still respecting the publisher cap:
    // diversity beats hitting exactly perTopic stories.
    if (pickedInterest.length + pickedExplore.length < targetCount) {
      tryPick(byInterest, targetCount - pickedExplore.length, pickedInterest, "interest", true);
    }

    const merged = [];
    let iIdx = 0;
    let eIdx = 0;
    while (iIdx < pickedInterest.length || eIdx < pickedExplore.length) {
      for (let k = 0; k < 2 && iIdx < pickedInterest.length; k += 1) merged.push(pickedInterest[iIdx++]);
      if (eIdx < pickedExplore.length) merged.push(pickedExplore[eIdx++]);
    }

    summaryByTopic[topic] = {
      candidates: pool.length,
      relaxedFreshness: relaxed,
      selected: merged.length,
      interest: pickedInterest.length,
      explore: pickedExplore.length,
    };
    selectedAll.push(...merged);
  }

  return { selected: selectedAll, summaryByTopic };
}

export function objectiveImpactScore(doc) {
  const text = `${doc.title || ""} ${doc.original_title || ""} ${doc.claim || ""} ${doc.excerpt || ""}`;
  const kindBase = { government: 72, ir: 72, org: 70, engineering: 70, research: 68, code: 66, press: 64, civil: 64 };
  let score = kindBase[doc.kind] ?? 68;

  // High-impact structural signals (releases, finalized rules, agreements, crises, new platforms)
  if (/一般提供|general availability|最終決定|finalizes rule|暫定合意|agree on|採択|adopts|覚書|mou|ガイダンス|guidance|安全保障理事会|security council|緊急|飢餓|famine|新世代|プラットフォーム/i.test(text)) score += 10;
  if (/強化学習|reinforcement learning|エージェント|agent|セキュリティ|security|fednow|vera rubin|オンデバイス|guardrail|ガードレール/i.test(text)) score += 5;
  if (Array.isArray(doc.terms) && doc.terms.length >= 1) score += 3;

  // Routine / administrative / low-information penalties
  if (/メディア勧告|メディアアドバイザリー|media advisory|スピーチ|speech by|引き継ぎイベント/i.test(text)) score -= 18;
  if (/国債金利情報|増減要因|入札結果|発行予定額|見込み|ドル基準を発表|dollar thresholds/i.test(text)) score -= 12;
  if (/による一次発表・公開資料：「/.test(doc.claim || "")) score -= 5;

  return score;
}

export function assignRelativeGrades(documents) {
  const byTopic = new Map();
  for (const doc of documents) {
    const t = doc.topics?.[0] || "tech";
    if (!byTopic.has(t)) byTopic.set(t, []);
    byTopic.get(t).push(doc);
  }

  const gradedAll = [];
  for (const [, list] of byTopic) {
    const n = list.length;
    const ranked = list
      .map((doc, idx) => ({ doc, idx, obj: objectiveImpactScore(doc) }))
      .sort((a, b) => b.obj - a.obj || ((b.doc.scores?.severity || 0) - (a.doc.scores?.severity || 0)) || a.idx - b.idx);

    const sCount = Math.min(n >= 8 ? 2 : 1, ranked.filter(e => e.obj >= 82).length);
    const aCount = n >= 4 ? Math.max(1, Math.round(n * 0.3)) : (n >= 2 ? 1 : 0);
    const bCount = n >= 4 ? Math.max(1, Math.round(n * 0.3)) : (n >= 3 ? 1 : 0);

    const gradedTopic = ranked.map((entry, rankIdx) => {
      let grade = "C";
      let baseScore = 64;
      if (rankIdx < sCount) {
        grade = "S";
        baseScore = 97 - rankIdx * 2;
      } else if (rankIdx < sCount + aCount) {
        grade = "A";
        baseScore = 83 - (rankIdx - sCount) * 2;
      } else if (rankIdx < sCount + aCount + bCount) {
        grade = "B";
        baseScore = 74 - (rankIdx - sCount - aCount) * 2;
      } else {
        grade = "C";
        baseScore = Math.max(61, 66 - (rankIdx - sCount - aCount - bCount) * 2);
      }
      const clamp = v => Math.max(60, Math.min(98, Math.round(v)));
      return {
        ...entry.doc,
        grade,
        scores: {
          reach: clamp(baseScore + 2),
          severity: clamp(baseScore),
          urgency: clamp(baseScore - 1),
        },
      };
    });
    gradedAll.push(...gradedTopic);
  }
  return gradedAll;
}

export function toEditionDocument(item, issueDate = jstDate()) {
  const hash = createHash("sha256").update(item.url).digest("hex").slice(0, 10);
  const id = `${item.topic}-${hash}`;
  const clamp = n => Math.max(60, Math.min(98, Math.round(n)));
  const reach = clamp(item.importanceScore + 4);
  const severity = clamp(item.importanceScore);
  const urgency = clamp(72 + Math.max(0, 14 - (item.daysOld || 0)));
  const grade = severity >= 86 ? "S" : severity >= 78 ? "A" : severity >= 70 ? "B" : "C";
  const claim = item.summary && item.summary.length >= 24
    ? truncateClean(item.summary, 220)
    : `${item.publisher}による一次発表・公開資料：「${item.title}」`;
  // Background must add information, not repeat the claim. Use only
  // summary sentences past the ones the claim is built from; when
  // there are none, leave it empty and let the UI hide the section.
  const summarySentences = String(item.summary || "").replace(/\s+/g, " ").trim()
    .split(/(?<=[.!?。])\s+/).filter(s => s.length > 20);
  const background = summarySentences.length > 2
    ? formatLogicText(summarySentences.slice(2, 5).join(" "), 340)
    : "";
  const pubDate = /^\d{4}-\d{2}-\d{2}$/.test(item.publishedAt || "") ? item.publishedAt : issueDate;
  const dayDiff = (Date.parse(issueDate) - Date.parse(pubDate)) / 86400000;
  const safeDate = (dayDiff < 0 || dayDiff > 30) ? issueDate : pubDate;
  const terms = inferTerms(item.title, item.summary || "");

  return {
    id,
    topics: [item.topic],
    tags: item.tags,
    subfield: item.subfield,
    kind: item.kind,
    publisher: item.publisher,
    grade,
    selection_mode: item.selection_mode || "interest",
    title: item.title,
    claim,
    // No template filler: without the editorial layer these stay
    // empty and the UI hides the sections instead of printing
    // the same sentence for every story.
    insight: "",
    limit: "",
    url: item.url,
    excerpt: item.summary ? truncateClean(stripByline(item.summary), 1200) : item.title,
    fit: [
      item.topic === "tech" ? clamp(item.interestScore + 15) : 45,
      item.kind === "research" ? 85 : 68,
      item.topic !== "tech" ? clamp(item.interestScore + 15) : 72,
    ],
    publishedAt: safeDate,
    eventDate: safeDate,
    channel: item.channel || "feeds",
    judgment: "正確",
    scores: { reach, severity, urgency },
    evidence: [
      { publisher: item.publisher, url: item.url, result: "support" },
    ],
    background,
    ...(terms.length ? { terms } : {}),
    watch_metrics: [],
  };
}

async function fetchSource(source, issueDate, fetchImpl = fetch) {
  let targetUrl = source.url;
  if (source.type === "crossref") {
    const since = jstDate(new Date(Date.parse(issueDate) - 30 * 86400000));
    const u = new URL(source.url);
    u.searchParams.set("filter", `from-pub-date:${since},until-pub-date:${issueDate}`);
    targetUrl = u.href;
  }
  const res = await fetchImpl(targetUrl, {
    credentials: "omit",
    referrerPolicy: "no-referrer",
    headers: { "User-Agent": "FolioBot/1.0 (+https://github.com/)" },
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) throw Error(`HTTP ${res.status}`);

  if (source.type === "hf") {
    const rows = await res.json();
    if (!Array.isArray(rows)) return [];
    return rows.slice(0, 20).filter(x => /^\d{4}\.\d{4,5}$/.test(x.paper?.id || "")).map(x => ({
      title: String(x.paper.title || "").replace(/\s+/g, " ").trim(),
      url: `https://arxiv.org/abs/${x.paper.id}`,
      summary: String(x.paper.summary || "").replace(/\s+/g, " ").trim().slice(0, 600),
      publishedAt: parseDateToJst(x.paper.publishedAt, issueDate) || issueDate,
      topic: source.topic,
      kind: source.kind,
      publisher: source.publisher,
      baseTags: source.baseTags,
      sourceId: source.id,
      channel: "feeds",
    }));
  }

  if (source.type === "worldbank") {
    const data = await res.json();
    return Object.values(data.documents || {})
      .filter(x => x && x.display_title && (x.url || x.pdfurl) && isSupportedLanguage(x.display_title))
      .slice(0, 15)
      .map(x => ({
        title: String(x.display_title).replace(/\s+/g, " ").trim().slice(0, 180),
        url: x.url || x.pdfurl,
        summary: String(x.abstracts?.["cdata!"] || x.subsc || x.docty || "").replace(/\s+/g, " ").trim().slice(0, 600),
        publishedAt: parseDateToJst((x.docdt || "").slice(0, 10), issueDate) || issueDate,
        topic: source.topic,
        kind: source.kind,
        publisher: source.publisher,
        baseTags: source.baseTags,
        sourceId: source.id,
        channel: "feeds",
      }));
  }

  const xml = await res.text();
  return parseFeedXml(xml, source, issueDate).slice(0, 20);
}

export async function loadProfile(profilePath = PROFILE_PATH) {
  try {
    const raw = await readFile(profilePath, "utf8");
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_PROFILE, ...parsed };
  } catch {
    return structuredClone(DEFAULT_PROFILE);
  }
}

export async function updateEditionArchive(edition, { archiveDir = ARCHIVE_DIR_PATH, maxDays = MAX_ARCHIVE_DAYS } = {}) {
  if (!validEdition(edition)) throw Error("アーカイブ対象の edition.json が不正です。");
  await mkdir(archiveDir, { recursive: true });
  const filename = `${edition.issueDate}.json`;
  const formattedJson = JSON.stringify(edition, null, 2) + "\n";
  await writeFile(path.join(archiveDir, filename), formattedJson, "utf8");

  const files = (await readdir(archiveDir))
    .filter(name => /^\d{4}-\d{2}-\d{2}\.json$/.test(name))
    .sort((a, b) => b.localeCompare(a));

  const keep = files.slice(0, maxDays);
  const prune = files.slice(maxDays);
  for (const oldFile of prune) {
    try { await unlink(path.join(archiveDir, oldFile)); } catch {}
  }

  const editions = [];
  for (const file of keep) {
    const issueDate = file.slice(0, 10);
    let count = edition.documents.length;
    if (file !== filename) {
      try {
        const parsed = JSON.parse(await readFile(path.join(archiveDir, file), "utf8"));
        count = Array.isArray(parsed?.documents) ? parsed.documents.length : 0;
      } catch {
        count = 0;
      }
    }
    editions.push({ issueDate, count, file });
  }

  const indexPayload = {
    updated_at: new Date().toISOString(),
    max_days: maxDays,
    editions,
  };
  await writeFile(path.join(archiveDir, "index.json"), JSON.stringify(indexPayload, null, 2) + "\n", "utf8");
  return indexPayload;
}

export async function buildEdition({
  sources = SOURCES,
  profilePath = PROFILE_PATH,
  issueDate = jstDate(),
  perTopic = 10,
  writeOutput = true,
  translate = true,
  fetchImpl = fetch,
} = {}) {
  const profile = await loadProfile(profilePath);
  const settled = await Promise.allSettled(sources.map(src => fetchSource(src, issueDate, fetchImpl)));
  const candidates = [];
  const failedSources = [];
  const succeededSources = [];

  settled.forEach((result, idx) => {
    const src = sources[idx];
    if (result.status === "fulfilled") {
      candidates.push(...result.value);
      succeededSources.push({ id: src.id, name: src.name, topic: src.topic, count: result.value.length });
    } else {
      failedSources.push({ id: src.id, name: src.name, topic: src.topic, reason: result.reason?.message || String(result.reason) });
    }
  });

  const excludeUrls = [];
  const excludeTitles = [];
  try {
    const archiveFiles = (await readdir(ARCHIVE_DIR_PATH)).filter(name => /^\d{4}-\d{2}-\d{2}\.json$/.test(name) && !name.startsWith(issueDate));
    for (const file of archiveFiles) {
      try {
        const past = JSON.parse(await readFile(path.join(ARCHIVE_DIR_PATH, file), "utf8"));
        for (const doc of past.documents || []) {
          if (doc.url) excludeUrls.push(doc.url);
          if (doc.original_title) excludeTitles.push(doc.original_title);
          if (doc.title) excludeTitles.push(doc.title);
        }
      } catch { /* ignore unreadable archive file */ }
    }
  } catch { /* no archive yet */ }
  const { selected, summaryByTopic } = selectEditionStories(candidates, profile, { perTopic, issueDate, excludeUrls, excludeTitles });
  let documents = selected.map(item => toEditionDocument(item, issueDate));
  if (translate && documents.length) {
    documents = await localizeDocuments(documents, { fetchImpl });
  }
  documents = assignRelativeGrades(documents);
  const edition = {
    issueDate,
    source_bias_note: `自動収集・日本語要約版（成功ソース ${succeededSources.length}/${sources.length}）。原則48時間以内の記事のみ掲載${Object.values(summaryByTopic).some(s => s.relaxedFreshness) ? "（一部トピックは候補不足のため72時間まで緩和）" : ""}。各記事の要点・背景・重要性は一次資料と報道の本文をもとに編集しています。数値の最終確認は原文リンクでどうぞ。`,
    documents,
  };

  if (!documents.length) {
    throw Error("取得できた記事が0件のため、既存の edition.json は更新しませんでした。");
  }
  if (!validEdition(edition)) {
    throw Error("生成した edition.json がバリデーションを通過しませんでした。");
  }

  if (writeOutput) {
    await mkdir(path.dirname(EDITION_JSON_PATH), { recursive: true });
    const formattedJson = JSON.stringify(edition, null, 2) + "\n";
    await writeFile(EDITION_JSON_PATH, formattedJson, "utf8");
    await writeFile(FALLBACK_MJS_PATH, `export default ${formattedJson.trimEnd()};\n`, "utf8");
    await updateEditionArchive(edition);
  }

  // The quality gate must count every template phrase and every
  // text field the reader sees. A narrow regex once reported
  // boilerplate=0 while insight/limit/watch templates remained.
  const allText = d => [d.title, d.claim, d.background, d.insight, d.limit, ...(d.watch_metrics || [])].join(" ");
  const quality = {
    boilerplate: documents.filter(d => /自動収集|選出されました|今後の前提をどう変えるかが焦点|続報で数値・条件の確定内容|最新の動きです|による続報・公式ドキュメント更新|に関する他機関・競合の反応|背景解説が登録されていません/.test(allText(d))).length,
    ellipsis: documents.filter(d => /…|\.{3,}/.test(allText(d))).length,
    periods: documents.filter(d => /。/.test([d.title, d.claim, d.background, d.insight, d.limit].join(" "))).length,
    duplicateBackground: documents.filter(d => d.background && d.claim && (d.background.startsWith(d.claim.slice(0, 40)) || d.claim.startsWith(d.background.slice(0, 40)))).length,
    emptyBackground: documents.filter(d => !d.background).length,
    sGrade: documents.filter(d => d.grade === "S").length,
    maxPublisher: Math.max(0, ...Object.values(documents.reduce((m, d) => (m[d.publisher] = (m[d.publisher] || 0) + 1, m), {}))),
  };
  return { edition, candidatesCount: candidates.length, summaryByTopic, succeededSources, failedSources, quality };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) {
  try {
    const report = await buildEdition();
    const jaCount = report.edition.documents.filter(d => isJapaneseText(d.title)).length;
    console.log(`Folio edition generated: ${report.edition.issueDate} (${report.edition.documents.length} stories, Japanese titles: ${jaCount}/${report.edition.documents.length}, raw candidates: ${report.candidatesCount})`);
    for (const [topic, stats] of Object.entries(report.summaryByTopic)) {
      console.log(`  - ${topic} (${topics[topic]}): ${stats.selected} stories (interest ${stats.interest} / explore ${stats.explore}, candidates ${stats.candidates})`);
    }
    console.log(`Quality: boilerplate=${report.quality.boilerplate} ellipsis=${report.quality.ellipsis} periods=${report.quality.periods} duplicateBackground=${report.quality.duplicateBackground} emptyBackground=${report.quality.emptyBackground} S=${report.quality.sGrade} maxPublisher=${report.quality.maxPublisher}`);
    console.log(`Succeeded sources (${report.succeededSources.length}): ${report.succeededSources.map(s => `${s.name}(${s.count})`).join(", ")}`);
    if (report.failedSources.length) {
      console.log(`Failed sources (${report.failedSources.length}):`);
      for (const f of report.failedSources) console.log(`  ! ${f.name} [${f.topic}]: ${f.reason}`);
    } else {
      console.log("Failed sources: none");
    }
  } catch (err) {
    console.error(`build-edition failed: ${err.message}`);
    process.exitCode = 1;
  }
}
