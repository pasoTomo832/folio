// Pure zero-dependency helpers for Folio v1.1+ features:
// keyboard shortcuts, swipe gestures, 0ms workspace search, pager progress dots,
// Watch metric reminders, English primary-source reading coach, and display themes.

export const THEME_STORAGE_KEY = "folio:theme";
export const READ_STORIES_KEY = "folio:read-stories";
export const WATCH_REMINDERS_KEY = "folio:watch-reminders";

export const THEMES = [
  { id: "auto", label: "OS連動", desc: "端末のライト／ダーク設定に自動追従" },
  { id: "light", label: "ライト", desc: "標準の明るい紙面" },
  { id: "dark", label: "ダーク", desc: "夜・暗い場所向けの低刺激ナイト配色" },
  { id: "sepia", label: "紙セピア", desc: "長文読解向けの温かみある文庫紙配色" },
];

export const THEME_META_COLORS = {
  light: "#eeeaf7",
  dark: "#191624",
  sepia: "#ece2ce",
};

export function normalizeTheme(raw) {
  return THEMES.some(t => t.id === raw) ? raw : "auto";
}

export function resolveEffectiveTheme(pref, prefersDark = false) {
  const clean = normalizeTheme(pref);
  if (clean === "auto") return prefersDark ? "dark" : "light";
  return clean;
}

export const WATCH_PRESETS = [
  { days: 3, label: "3日後" },
  { days: 7, label: "1週間後" },
  { days: 30, label: "1か月後" },
];

export const KEYBOARD_SHORTCUTS = [
  { group: "記事の操作（注目トピック）", keys: ["→", "j"], desc: "次の記事へ（マウスクリック併用可）" },
  { group: "記事の操作（注目トピック）", keys: ["←", "k"], desc: "前の記事へ（マウスクリック併用可）" },
  { group: "記事の操作（注目トピック）", keys: ["1–9", "0"], desc: "1〜10件目の記事へ直接ジャンプ（0＝10件目）" },
  { group: "記事の操作（注目トピック）", keys: ["Enter", "i"], desc: "表示中記事の「詳細・分析」を開く" },
  { group: "記事の操作（注目トピック）", keys: ["u"], desc: "表示中記事を「有益」として記録／取消" },
  { group: "記事の操作（注目トピック）", keys: ["d"], desc: "表示中記事を「不要」として記録／取消" },
  { group: "記事の操作（注目トピック）", keys: ["s"], desc: "表示中記事を資料庫へ保存" },
  { group: "記事の操作（注目トピック）", keys: ["o"], desc: "表示中記事の一次情報（原文URL）を別タブで開く" },
  { group: "記事の操作（注目トピック）", keys: ["t"], desc: "分野タブを順番に切り替え（AI→経済→世界）" },
  { group: "詳細モーダル内", keys: ["1–4"], desc: "詳細タブ切替（要点・背景・分析・追跡）" },
  { group: "詳細モーダル内", keys: ["←", "→"], desc: "タブフォーカス中にタブ移動" },
  { group: "共通（全画面）", keys: ["Ctrl+K", "/"], desc: "0ms 横断検索パレットを開く（記事・用語・資料庫・論文・テーマ）" },
  { group: "共通（全画面）", keys: ["?"], desc: "このキーボード操作一覧を開閉" },
  { group: "共通（全画面）", keys: ["Esc"], desc: "モーダル・検索・用語解説を閉じる" },
];

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function safeHttpUrl(input) {
  try {
    const u = new URL(String(input || "").trim());
    if (!["https:", "http:"].includes(u.protocol) || u.username || u.password) return "";
    return u.href;
  } catch {
    return "";
  }
}

export function addDaysToDate(dateStr, days) {
  if (!ISO_DATE_RE.test(String(dateStr || "")) || !Number.isFinite(days)) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  const utc = Date.UTC(y, m - 1, d + Math.round(days));
  return new Date(utc).toISOString().slice(0, 10);
}

export function daysBetween(fromDateStr, toDateStr) {
  if (!ISO_DATE_RE.test(String(fromDateStr || "")) || !ISO_DATE_RE.test(String(toDateStr || ""))) return 0;
  const parse = s => {
    const [y, m, d] = s.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return Math.round((parse(toDateStr) - parse(fromDateStr)) / 86400000);
}

export function normalizeReadStories(raw, maxItems = 240) {
  if (!Array.isArray(raw)) return [];
  const seen = new Set();
  const out = [];
  for (const id of raw) {
    if (typeof id === "string" && id && !seen.has(id)) {
      seen.add(id);
      out.push(id);
    }
  }
  return out.slice(-maxItems);
}

export function markStoryRead(list, docId, maxItems = 240) {
  if (!docId || typeof docId !== "string") return normalizeReadStories(list, maxItems);
  const filtered = normalizeReadStories(list, maxItems).filter(id => id !== docId);
  filtered.push(docId);
  return filtered.slice(-maxItems);
}

export function pagerDotState(docId, { feedbackMap = {}, readSet = new Set() } = {}) {
  const fb = feedbackMap?.[docId];
  if (fb === "useful") return "useful";
  if (fb === "dismiss") return "dismiss";
  if (readSet instanceof Set ? readSet.has(docId) : Array.isArray(readSet) && readSet.includes(docId)) return "read";
  return "unread";
}

export function normalizeWatchReminders(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  const seenIds = new Set();
  for (const row of raw) {
    if (!row || typeof row !== "object") continue;
    const id = typeof row.id === "string" && row.id ? row.id : "";
    const docId = typeof row.docId === "string" && row.docId ? row.docId : "";
    const title = typeof row.title === "string" && row.title.trim() ? row.title.trim().slice(0, 200) : "";
    const dueDate = ISO_DATE_RE.test(row.dueDate || "") ? row.dueDate : "";
    if (!id || !docId || !title || !dueDate || seenIds.has(id)) continue;
    seenIds.add(id);
    const url = safeHttpUrl(row.url);
    const metrics = Array.isArray(row.metrics)
      ? row.metrics.filter(m => typeof m === "string" && m.trim()).map(m => m.trim().slice(0, 200)).slice(0, 8)
      : [];
    out.push({
      id,
      docId,
      title,
      url,
      publisher: typeof row.publisher === "string" ? row.publisher.slice(0, 120) : "",
      topic: typeof row.topic === "string" ? row.topic : "tech",
      metrics,
      note: typeof row.note === "string" ? row.note.trim().slice(0, 400) : "",
      daysPreset: Number.isFinite(row.daysPreset) ? Math.max(1, Math.min(365, Math.round(row.daysPreset))) : 7,
      createdAt: ISO_DATE_RE.test(row.createdAt || "") ? row.createdAt : dueDate,
      dueDate,
      status: row.status === "done" ? "done" : "active",
      completedAt: ISO_DATE_RE.test(row.completedAt || "") ? row.completedAt : "",
    });
  }
  return out.sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.id.localeCompare(b.id));
}

export function upsertWatchReminder(list, entry, todayStr) {
  const clean = normalizeWatchReminders(list);
  const days = Number.isFinite(entry?.days) ? Math.max(1, Math.min(365, Math.round(entry.days))) : 7;
  const dueDate = ISO_DATE_RE.test(entry?.dueDate || "") ? entry.dueDate : addDaysToDate(todayStr, days);
  if (!entry?.docId || !entry?.title || !dueDate) return clean;
  const existing = clean.find(item => item.docId === entry.docId && item.status === "active");
  const nextRow = {
    id: existing?.id || `watch-${entry.docId}`,
    docId: entry.docId,
    title: String(entry.title).trim().slice(0, 200),
    url: safeHttpUrl(entry.url),
    publisher: String(entry.publisher || "").slice(0, 120),
    topic: String(entry.topic || "tech"),
    metrics: Array.isArray(entry.metrics) ? entry.metrics.filter(Boolean).map(m => String(m).trim()).slice(0, 8) : [],
    note: String(entry.note || "").trim().slice(0, 400),
    daysPreset: days,
    createdAt: existing?.createdAt || (ISO_DATE_RE.test(todayStr || "") ? todayStr : dueDate),
    dueDate,
    status: "active",
    completedAt: "",
  };
  const rest = clean.filter(item => item.id !== nextRow.id);
  return normalizeWatchReminders([...rest, nextRow]);
}

export function completeWatchReminder(list, id, todayStr) {
  const clean = normalizeWatchReminders(list);
  return normalizeWatchReminders(clean.map(item => (
    item.id === id
      ? { ...item, status: "done", completedAt: ISO_DATE_RE.test(todayStr || "") ? todayStr : item.dueDate }
      : item
  )));
}

export function snoozeWatchReminder(list, id, days, todayStr) {
  const clean = normalizeWatchReminders(list);
  if (!ISO_DATE_RE.test(String(todayStr || "")) || !Number.isFinite(days)) return clean;
  return normalizeWatchReminders(clean.map(item => {
    if (item.id !== id) return item;
    const baseDate = item.dueDate > todayStr ? item.dueDate : todayStr;
    const nextDue = addDaysToDate(baseDate, days);
    if (!nextDue) return item;
    return { ...item, status: "active", dueDate: nextDue, daysPreset: Math.round(days), completedAt: "" };
  }));
}

export function removeWatchReminder(list, id) {
  return normalizeWatchReminders(list).filter(item => item.id !== id);
}

export function partitionWatchReminders(list, todayStr) {
  const clean = normalizeWatchReminders(list);
  const due = [];
  const upcoming = [];
  const done = [];
  for (const item of clean) {
    if (item.status === "done") done.push(item);
    else if (item.dueDate <= todayStr) due.push(item);
    else upcoming.push(item);
  }
  done.sort((a, b) => (b.completedAt || b.dueDate).localeCompare(a.completedAt || a.dueDate));
  return { due, upcoming, done };
}

export function isEnglishPrimarySource(doc) {
  if (!doc || typeof doc !== "object") return false;
  const href = safeHttpUrl(doc.url);
  if (!href) return false;
  if (typeof doc.original_title === "string" && /[A-Za-z]{4,}/.test(doc.original_title)) return true;
  try {
    const host = new URL(href).hostname.toLowerCase();
    if (host.endsWith(".jp")) return false;
  } catch {
    return false;
  }
  const title = String(doc.title || "");
  return /[A-Za-z]{4,}/.test(title) && !/[\u3040-\u30ff\u4e00-\u9fff]{3,}/.test(title);
}

export function buildGoogleTranslateUrl(rawUrl) {
  const href = safeHttpUrl(rawUrl);
  if (!href) return "";
  return `https://translate.google.com/translate?sl=en&tl=ja&u=${encodeURIComponent(href)}`;
}

export function buildEnglishReadingCoachPrompt(doc) {
  const origTitle = doc?.original_title || doc?.title || "（無題）";
  const terms = Array.isArray(doc?.terms) && doc.terms.length
    ? doc.terms.map(t => `${t.term}（${t.definition}）`).join(" / ")
    : "なし";
  const lines = [
    "あなたは英語の一次資料（官公庁発表・企業IR・技術ブログ・査読論文）を、学習者が「日本語訳に頼らず英語のまま読めるようになる」ための専門読解コーチです。",
    "いきなり全文を日本語訳して終わらせず、以下の5ステップで対話的に指導してください。",
    "",
    "## 対象の英語一次資料",
    `- 原題: ${origTitle}`,
    doc?.title && doc.title !== origTitle ? `- 日本語見出し: ${doc.title}` : "",
    doc?.publisher ? `- 発表元: ${doc.publisher}` : "",
    doc?.url ? `- 原文URL: ${doc.url}` : "",
    doc?.claim ? `- 要点メモ: ${doc.claim}` : "",
    `- 関連専門用語: ${terms}`,
    "",
    "## 読解トレーニング手順（自力をつける構成）",
    "1. **重要パラグラフの骨格分解（スラッシュリーディング）**: 原文から最も重要な2〜3文を抜き出し、意味の塊ごとにスラッシュ（/）を入れ、主語(S)・動詞(V)・目的語(O)と修飾構造だけを英語のまま示してください（※ここでは全文訳を出さないでください）。",
    "2. **この分野の頻出語彙・コロケーション（5〜8個）**: 金融政策・AI・規制・技術発表で繰り返し登場する重要表現を、「コアイメージ・ニュアンス・短い実用例文」付きで整理してください。",
    "3. **一次資料特有の難構文・留保表現の解説**: 関係詞・分詞構文・受動態・条件留保表現（例: *subject to*, *provided that*, *whereas*, *notwithstanding*, *preliminary* 等）で意味を取り違えやすい箇所をピンポイント解説してください。",
    "4. **自力読解ミニクイズ（3問・対話式）**: 英語の核心1〜2文を提示し、私が「日本語訳を見ずに要点・数値条件・例外」を自分の言葉で答えるまで解答を出さずに待ってください。私の回答後に添削と自然な読み下し方を教えてください。",
    "5. **次回に活かす速読パターン（1行）**: この種類の英語一次資料を今後自力で3分以内に読むための「最初に見るべきシグナル語・構造」を1つまとめてください。",
  ];
  return lines.filter(line => line !== "").join("\n");
}

export function classifyCardSwipe({ dx, dy, dt, startX, viewportWidth }) {
  const edgeMargin = 24;
  if (Number.isFinite(startX) && Number.isFinite(viewportWidth) && viewportWidth > edgeMargin * 2) {
    if (startX < edgeMargin || startX > viewportWidth - edgeMargin) return null;
  }
  if (!Number.isFinite(dx) || !Number.isFinite(dy) || !Number.isFinite(dt)) return null;
  if (dt > 700 || dt < 0) return null;
  if (Math.abs(dx) < 52) return null;
  if (Math.abs(dx) < Math.abs(dy) * 1.35) return null;
  return dx < 0 ? "next" : "prev";
}

export function searchWorkspace(query, {
  documents = [],
  savedItems = [],
  courses = {},
  topicLabels = {},
  themes = THEMES,
} = {}) {
  const tokens = String(query || "").trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matchesAll = haystack => {
    if (!tokens.length) return true;
    const low = String(haystack || "").toLowerCase();
    return tokens.every(tok => low.includes(tok));
  };

  const results = [];

  // 1. Edition stories
  for (const doc of documents) {
    const topic = doc.topics?.[0] || "tech";
    const hay = [
      doc.title,
      doc.original_title,
      doc.claim,
      doc.publisher,
      doc.subfield,
      topicLabels[topic],
      ...(doc.tags || []),
      ...(doc.terms || []).map(t => t.term),
    ].join(" ");
    if (matchesAll(hay)) {
      results.push({
        type: "story",
        id: doc.id,
        topic,
        title: doc.title,
        meta: `${doc.grade ? `[${doc.grade}] ` : ""}${topicLabels[topic] || topic} · ${doc.publisher}`,
      });
    }
    if (results.length >= 12 && !tokens.length) break;
  }

  // 2. Terms inside current edition
  if (tokens.length) {
    const seenTerms = new Set();
    for (const doc of documents) {
      const topic = doc.topics?.[0] || "tech";
      (doc.terms || []).forEach((t, idx) => {
        const key = `${doc.id}:${idx}`;
        if (seenTerms.has(key)) return;
        if (matchesAll(`${t.term} ${t.definition} ${doc.title}`)) {
          seenTerms.add(key);
          results.push({
            type: "term",
            id: doc.id,
            topic,
            termIdx: idx,
            title: t.term,
            meta: `専門用語 · ${t.definition.slice(0, 42)}`,
          });
        }
      });
    }
  }

  // 3. Saved notebook items
  for (const item of savedItems) {
    if (!item || item.removedAt) continue;
    const hay = [item.title, item.author, item.kind, item.memo, item.original, item.analysis].join(" ");
    if (matchesAll(hay)) {
      results.push({
        type: "note",
        id: item.id,
        title: item.title,
        meta: `資料庫 · ${item.author || item.kind || "保存資料"}`,
      });
    }
  }

  // 4. Must-read papers across all courses
  for (const [courseKey, c] of Object.entries(courses || {})) {
    for (const p of c.papers || []) {
      const hay = [p[0], p[1], p[2], p[3], c.label].join(" ");
      if (matchesAll(hay)) {
        results.push({
          type: "paper",
          courseKey,
          paperUrl: p[4],
          title: p[0],
          meta: `必読論文 · ${c.label} · ${p[1]}`,
        });
      }
    }
  }

  // 5. Quick commands (themes, sync, archive, reminders, shortcuts, screens)
  const quickCommands = [
    { id: "cmd:sync", title: "URL / QR サーバーレス端末間同期を開く", meta: "コマンド · PC⇄スマホをアカウント不要で同期", keywords: "同期 sync qr url スマホ 引き継ぎ プロファイル" },
    { id: "cmd:archive", title: "過去号（バックナンバー）を切り替え", meta: "コマンド · 最大14日分の朝刊", keywords: "過去 バックナンバー archive 日付 昨日" },
    { id: "cmd:reminders", title: "Watch 指標のふりかえり一覧を開く", meta: "コマンド · 3日後/1週間後/1か月後", keywords: "watch ふりかえり リマインダー 追跡 予定" },
    { id: "cmd:shortcuts", title: "キーボード操作一覧を表示", meta: "コマンド · ショートカット (?)", keywords: "キーボード ショートカット shortcut key ヘルプ" },
    { id: "cmd:view:notes", title: "資料庫へ移動", meta: "画面切替 · 保存・検証・Obsidian", keywords: "資料庫 ノート obsidian x ファクトチェック" },
    { id: "cmd:view:design", title: "設定へ移動", meta: "画面切替 · テーマ・4層・Obsidian", keywords: "設定 テーマ 収集 処理 保存 表示" },
    { id: "cmd:view:guide", title: "使い方と設計へ移動", meta: "画面切替 · 操作ガイド・仕様", keywords: "使い方 設計 ガイド ヘルプ 説明" },
    ...themes.map(t => ({
      id: `cmd:theme:${t.id}`,
      title: `テーマ切替：${t.label}`,
      meta: `テーマ · ${t.desc}`,
      keywords: `テーマ theme ${t.id} ${t.label} ${t.desc} 色 配色`,
    })),
  ];

  for (const cmd of quickCommands) {
    if (matchesAll(`${cmd.title} ${cmd.meta} ${cmd.keywords}`)) {
      results.push({ type: "command", id: cmd.id, title: cmd.title, meta: cmd.meta });
    }
  }

  if (!tokens.length) {
    // Empty query: show top 5 stories + top quick commands for zero-typing discoverability
    const topStories = results.filter(r => r.type === "story").slice(0, 5);
    const topCmds = results.filter(r => r.type === "command").slice(0, 6);
    return [...topStories, ...topCmds];
  }

  return results.slice(0, 24);
}

export function parseSharedClipParams(searchParams) {
  if (!searchParams || typeof searchParams.get !== "function") return null;
  const rawTitle = (searchParams.get("share_title") || "").trim();
  const rawText = (searchParams.get("share_text") || "").trim();
  const rawUrl = (searchParams.get("share_url") || "").trim();
  if (!rawTitle && !rawText && !rawUrl) return null;

  const extractUrlFromText = str => {
    const match = String(str || "").match(/https?:\/\/[^\s<>"']+/i);
    if (!match) return { url: "", raw: "" };
    let candidate = match[0];
    const stripTail = s => s.replace(/[.,;:!?。、！？．，；：」』】》〉"'”’…]+$/, "");
    candidate = stripTail(candidate);
    const pairs = [[")", "("], ["]", "["], ["）", "（"]];
    let changed = true;
    while (changed) {
      changed = false;
      for (const [closeCh, openCh] of pairs) {
        while (candidate.endsWith(closeCh)) {
          const openCount = [...candidate].filter(c => c === openCh).length;
          const closeCount = [...candidate].filter(c => c === closeCh).length;
          if (closeCount > openCount) {
            candidate = stripTail(candidate.slice(0, -1));
            changed = true;
          } else {
            break;
          }
        }
      }
    }
    const clean = safeHttpUrl(candidate);
    return clean ? { url: clean, raw: candidate } : { url: "", raw: "" };
  };

  const directUrl = safeHttpUrl(rawUrl);
  const fromText = directUrl ? { url: "", raw: "" } : extractUrlFromText(rawText);
  const fromTitle = (directUrl || fromText.url) ? { url: "", raw: "" } : extractUrlFromText(rawTitle);
  const url = directUrl || fromText.url || fromTitle.url;
  let cleanedText = rawText;
  for (const token of [fromText.raw, rawUrl, url].filter(Boolean)) {
    cleanedText = cleanedText.split(token).join(" ");
  }
  cleanedText = cleanedText.replace(/\s+/g, " ").trim();
  if (!url && !cleanedText && !rawTitle) return null;

  const xMatch = url.match(/^https?:\/\/(?:(?:www|mobile)\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]{1,30})\/status\/\d+/i);
  const isX = Boolean(xMatch) || /^https?:\/\/(?:(?:www|mobile)\.)?(?:x|twitter)\.com\//i.test(url);
  const author = xMatch && xMatch[1].toLowerCase() !== "i" ? `@${xMatch[1]}` : "";
  const body = cleanedText || (rawTitle && url ? "" : rawTitle);
  let title = rawTitle;
  if (isX) {
    const snippet = (body || rawTitle || url).replace(/\s+/g, " ").slice(0, 42);
    title = author ? `X投稿（${author}）: ${snippet}` : `X投稿: ${snippet}`;
  } else if (!title) {
    if (body) {
      title = body.replace(/\s+/g, " ").slice(0, 60);
    } else if (url) {
      try {
        const parsed = new URL(url);
        title = `${parsed.hostname}${parsed.pathname === "/" ? "" : parsed.pathname}`.slice(0, 80);
      } catch {
        title = "共有クリップ";
      }
    } else {
      title = "共有クリップ";
    }
  }

  return {
    title: title.slice(0, 200),
    url,
    author,
    original: body.slice(0, 4000),
    kind: isX ? "SNS・個人投稿" : "一次情報",
    sourceType: isX ? "x" : "share",
    memo: "共有クリップ",
  };
}
