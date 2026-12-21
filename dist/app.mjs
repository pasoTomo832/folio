import {courses, readingProgress, resolvePaperUrl, setPaperUrlOverride} from "./papers.mjs";
import { topics, routes, issueDate, documents, research, subfields, defaults, jstDate, setEdition, resetEdition, isCustomEdition, isArchiveEdition, listArchiveEditions, loadArchiveEdition } from "./edition.mjs";
import { discover } from "./discovery.mjs";
import { normalizeURL, reviewKey, addItem, upsertItemMemo, notebookView, refreshNotebook, refreshLinkedFolderBadges, getLinkedFolderName, storyJudgments, OBSIDIAN_INBOX_PATH, getObsidianInboxPath, setObsidianInboxPath, getObsidianAutoExport, setObsidianAutoExport, tryAutoExportToObsidian, listSavedItems, showToast, copyText } from "./notebook.mjs";
import { layers, sources, transport, storageTargets, formats, metrics, initial, cron, runSample, interestWeightsKey, emptyInterestWeights, normalizeInterestWeights, applyFeedback, rankStories, buildProfileExport } from "./model.mjs";
import {
  THEMES, THEME_STORAGE_KEY, THEME_META_COLORS, normalizeTheme, resolveEffectiveTheme,
  READ_STORIES_KEY, normalizeReadStories, markStoryRead, pagerDotState,
  WATCH_REMINDERS_KEY, WATCH_PRESETS, daysBetween, normalizeWatchReminders,
  upsertWatchReminder, completeWatchReminder, snoozeWatchReminder, removeWatchReminder, partitionWatchReminders,
  isEnglishPrimarySource, buildGoogleTranslateUrl, buildEnglishReadingCoachPrompt,
  classifyCardSwipe, searchWorkspace, KEYBOARD_SHORTCUTS, parseSharedClipParams,
} from "./features.mjs";

const storageKey = "go-thunder-design-v1";
const screens = {
  run: { label: "注目トピック", icon: "layout" },
  notes: { label: "資料庫", icon: "inbox" },
  design: { label: "設定", icon: "settings" },
  guide: { label: "使い方と設計", icon: "file" },
};
const icons = {
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  file: '<path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v6h5M9 13h6m-6 4h6"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4"/>',
  play: '<path d="m8 5 12 7-12 7V5Z" fill="currentColor" stroke="none"/>',
  inbox: '<path d="M5 8h14l2 5v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5l2-5Zm-2 5h5l1.5 3h5l1.5-3h5M12 3v8m-3-3 3 3 3-3"/>',
  filter: '<path d="M4 5h16l-6 7v5l-4 2v-7L4 5Z"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/>',
  layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18m-6 0v11"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  route: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6h10a3 3 0 1 1 0 6H7a3 3 0 1 0 0 6h10"/>',
  code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5m-3-13-4 16"/>',
  settings: '<path d="M4 7h3M11 7h9M4 17h9M17 17h3"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  keyboard: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/>',
  bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  palette: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18M12 12l6.5-6.5"/>',
  calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/>',
};

const html = value => String(value).replace(/[&<>"']/g, ch => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[ch]);
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const sidebar = document.querySelector("#sidebar");
const main = document.querySelector("#main");
const announcer = document.querySelector("#announcer");
let storageAvailable = true;
let state = readState();
const legacyTopicMap = { market: "economy", business: "economy", policy: "world" };
for (const proposal of state.proposals) {
  if (!Object.hasOwn(topics, proposal.collect.topic)) {
    const mapped = legacyTopicMap[proposal.collect.topic] || "tech";
    proposal.collect.topic = mapped;
    proposal.collect.sources = [...new Set(routes(mapped).map(row => row[2]))];
  }
  if (!proposal.collect.sourcesByTopic || typeof proposal.collect.sourcesByTopic !== "object") {
    proposal.collect.sourcesByTopic = { [proposal.collect.topic]: [...proposal.collect.sources] };
  }
}
let interestWeights = readInterestWeights();
let themePref = readThemePref();
let readStories = readReadStories();
let readStoriesSet = new Set(readStories);
let watchReminders = readWatchReminders();
let savedItemsCache = [];
let archiveEditionsCache = [];
let archiveLoading = false;
let syncState = { loading: false, url: "", qrSvg: "", meta: "", error: "", tokenOnly: false };
let syncExportSeq = 0;
let pendingSync = null;
let searchQuery = "";
let searchActiveIdx = 0;
let searchResultsCache = [];
let view = "run";
let notebookVerdicts = new Map();
let savedUrls = new Set();
let layerId = "collect";
let feedbackDirty = false;
let sessionOrderKey = "";
let sessionOrderIds = [];
let sessionOrderSlots = new Map();
const readerPageByTopic = {};
const watchMemoDrafts = new Map();

const colorSchemeMedia = typeof window !== "undefined" && typeof window.matchMedia === "function"
  ? window.matchMedia("(prefers-color-scheme: dark)")
  : null;

function readThemePref() {
  try { return normalizeTheme(localStorage.getItem(THEME_STORAGE_KEY)); }
  catch { return "auto"; }
}
function applyTheme(nextPref = themePref, persistChoice = false) {
  themePref = normalizeTheme(nextPref);
  if (persistChoice) {
    try { localStorage.setItem(THEME_STORAGE_KEY, themePref); } catch { storageAvailable = false; }
  }
  const effective = resolveEffectiveTheme(themePref, Boolean(colorSchemeMedia?.matches));
  document.documentElement.dataset.theme = effective;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", THEME_META_COLORS[effective] || THEME_META_COLORS.light);
  return effective;
}
applyTheme(themePref, false);
colorSchemeMedia?.addEventListener?.("change", () => {
  if (themePref === "auto") applyTheme("auto", false);
});

function readReadStories() {
  try {
    const raw = localStorage.getItem(READ_STORIES_KEY);
    return raw ? normalizeReadStories(JSON.parse(raw)) : [];
  } catch { return []; }
}
function recordStoryRead(docId) {
  if (!docId || readStoriesSet.has(docId)) return;
  readStories = markStoryRead(readStories, docId);
  readStoriesSet = new Set(readStories);
  try { localStorage.setItem(READ_STORIES_KEY, JSON.stringify(readStories)); } catch {}
}

function readWatchReminders() {
  try {
    const raw = localStorage.getItem(WATCH_REMINDERS_KEY);
    return raw ? normalizeWatchReminders(JSON.parse(raw)) : [];
  } catch { return []; }
}
function persistWatchReminders() {
  try { localStorage.setItem(WATCH_REMINDERS_KEY, JSON.stringify(watchReminders)); }
  catch { storageAvailable = false; }
}

function readState() {
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) {
      const saved = JSON.parse(raw);
      if (Array.isArray(saved.proposals) && saved.proposals.some(proposal => proposal.id === saved.selected)) return saved;
    }
  } catch {
    storageAvailable = false;
  }
  return structuredClone(initial);
}

function readInterestWeights() {
  try {
    const raw = localStorage.getItem(interestWeightsKey);
    return raw ? normalizeInterestWeights(JSON.parse(raw)) : emptyInterestWeights();
  } catch {
    return emptyInterestWeights();
  }
}

function persistInterestWeights() {
  try {
    localStorage.setItem(interestWeightsKey, JSON.stringify(interestWeights));
  } catch {
    storageAvailable = false;
  }
}

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ ...state, schema_version: 1 }));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
}

const current = () => state.proposals.find(proposal => proposal.id === state.selected) || state.proposals[0];
const announce = (message, visual = false) => {
  if (visual) showToast(message);
  else if (announcer) announcer.textContent = message;
};

function renderSidebar() {
  const proposal = current();
  sidebar.innerHTML = `
    <nav class="side-nav" aria-label="画面">
      ${Object.entries(screens).map(([key, screen]) => `<button type="button" class="nav-item ${view === key ? "active" : ""}" data-view="${key}" ${view === key ? 'aria-current="page"' : ""}>${icon(screen.icon)}<span>${screen.label}</span></button>`).join("")}
    </nav>
    <div class="sidebar-footer">
      <div class="schedule-tile">
        <span class="schedule-icon">${icon("clock")}</span>
        <div><span>収集時刻（設定値）</span><strong id="sidebar-time">${html(proposal.collect.time)} <small>JST</small></strong></div>
      </div>
      <div class="local-note" id="local-note">${storageAvailable ? "" : "ブラウザに保存できません"}</div>
    </div>`;
}

function render(focusSelector, { keepNoteId = "" } = {}) {
  document.title = `Folio — ${screens[view]?.label || "デスク"}`;
  renderSidebar();
  main.innerHTML = view === "design" ? designView(current()) : view === "notes" ? notebookView() : view === "guide" ? guideView() : previewView(current());
  if (view === "notes") refreshNotebook(keepNoteId);
  if (view === "design") refreshLinkedFolderBadges();
  if (focusSelector && !dialog.open) document.querySelector(focusSelector)?.focus({ preventScroll: true });
}

const button = (action, label, glyph, variant = "") => `<button type="button" class="button ${variant}" data-action="${action}">${icon(glyph)}${label}</button>`;
const heading = (title, description, buttons) => `<div class="page-head"><div><h1 tabindex="-1">${title}</h1></div><div class="page-actions">${buttons}</div></div>`;
const selectedOption = (value, active) => String(value) === String(active) ? " selected" : "";
const optionList = (items, active) => Object.entries(items).map(([value, label]) => `<option value="${html(value)}"${selectedOption(value, active)}>${html(label)}</option>`).join("");
const check = enabled => enabled ? " checked" : "";
const layerMark = layer => `<span class="layer-icon ${layer.id}">${icon(layer.icon)}</span>`;

function designView(proposal) {
  const layer = layers.find(item => item.id === layerId);
  const supportsFS = typeof window !== "undefined" && typeof window.showDirectoryPicker === "function";
  return `
    ${heading("設定", "一次情報を取り込み、検証し、根拠をたどれる朝のブリーフにする。", '<input hidden type="file" id="design-import" accept=".json,application/json">' + button("import", "設定読込", "file") + button("export", "設定書出", "download") + button("run", "注目トピックへ", "play", "primary"))}
    <section class="panel flow-panel" aria-labelledby="flow-title">
      <div class="panel-head">
        <div class="panel-heading"><span class="section-icon">${icon("route")}</span><div><h2 id="flow-title">4層のデータフロー</h2></div></div>
      </div>
      <div class="flow" aria-label="収集、処理、保存、表示の順">
        ${layers.map((item, index) => `<button type="button" class="layer-card ${item.id} ${item.id === layer.id ? "active" : ""}" data-layer="${item.id}" aria-pressed="${item.id === layer.id}" aria-controls="editor">
          ${layerMark(item)}<strong>${item.name}</strong>
        </button>${index < layers.length - 1 ? `<span class="flow-link" aria-hidden="true">${icon("chevron")}</span>` : ""}`).join("")}
      </div>
    </section>
    <div class="detail-grid">
      <section class="panel edit-panel" id="editor" aria-labelledby="edit-title">
        <div class="panel-head">
          <div class="panel-heading">${layerMark(layer)}<div><h2 id="edit-title">${layer.name}の設定</h2></div></div>
          <span id="save-state" class="save-state">${storageAvailable ? "" : "保存不可"}</span>
        </div>
        <form id="layer-form" novalidate>${editorForm(proposal, layer.id)}</form>
        <p id="editor-feedback" class="editor-feedback" aria-live="polite"></p>
      </section>
      <section class="panel contract-panel" aria-labelledby="contract-title">
        <div class="panel-head">
          <div class="panel-heading"><span class="section-icon">${icon("code")}</span><div><h2 id="contract-title">データの受け渡し</h2><p>${layer.name}層の入力と出力</p></div></div>
        </div>
        <div class="contract-body">
          <div class="contract-line"><span>入力</span><strong>${layer.input}</strong></div>
          <div class="contract-line"><span>出力</span><strong id="contract-output">${layer.id === "display" ? formats[proposal.display.format] : layer.output}</strong></div>
          <div id="contract-fields" class="contract-fields">${contractFields(layer, proposal)}</div>
        </div>
      </section>
    </div>
    <section class="panel theme-panel" aria-labelledby="theme-title">
      <div class="panel-head">
        <div class="panel-heading"><span class="section-icon">${icon("palette")}</span><div><h2 id="theme-title">表示テーマ</h2><p>CSS変数のみで切り替えるゼロ負荷テーマ。OS設定連動・ダーク・紙セピアから選べます。</p></div></div>
      </div>
      <div class="theme-options" role="group" aria-label="表示テーマ選択">
        ${THEMES.map(t => `<button type="button" class="theme-card${themePref === t.id ? " active" : ""}" data-set-theme="${t.id}" aria-pressed="${themePref === t.id}"><span class="theme-swatch swatch-${t.id}" aria-hidden="true"></span><span><strong>${html(t.label)}</strong><small>${html(t.desc)}</small></span></button>`).join("")}
      </div>
    </section>
    <section class="panel ops-panel" aria-labelledby="ops-title">
      <div class="panel-head">
        <div class="panel-heading"><span class="section-icon">${icon("inbox")}</span><div><h2 id="ops-title">Obsidian保存先・翌日収集フィードバック連携</h2><p>毎朝の自動収集（30本）とObsidian書き出しの運用設定</p></div></div>
      </div>
      <div class="ops-body">
        <div class="ops-row">
          <div class="ops-grow"><strong>Obsidian 保存先パス（ブラウザ内のみ保存）<span class="linked-folder-badge" data-linked-folder></span></strong><p>自分の Vault の Inbox パスを設定しておくと、フォルダ選択時にワンクリックコピーして貼れます（空欄保存で初期表示に戻ります）。</p>
            <form id="obsidian-path-form" class="ops-inline-form"><label class="sr-only" for="obsidian-path-input">Obsidian 保存先パス</label><input id="obsidian-path-input" type="text" value="${html(getObsidianInboxPath())}" placeholder="${html(OBSIDIAN_INBOX_PATH)}"><button type="submit" class="button">保存</button><button type="button" class="button" data-copy-obsidian-path>パスをコピー</button>${supportsFS ? '<button type="button" class="button" data-obsidian-dir>Obsidianフォルダ設定</button>' : ""}</form>
            ${supportsFS ? `<label class="checkbox-chip single-check"><input type="checkbox" id="obsidian-auto-export"${check(getObsidianAutoExport())}><span>「＋ 資料庫へ」（または <kbd>s</kbd>）保存時に連携済み Obsidian フォルダへ自動書き出し（重複時はスキップ）</span></label>` : ""}
          </div>
        </div>
        <div class="ops-row">
          <div class="ops-grow"><strong>URL / QR サーバーレス端末間同期（アカウント不要）</strong><p>設定・テーマ・関心重み・Watch予定・既読履歴をブラウザ内で圧縮し、URLの <code>#sync=</code> とQRコードだけで PC ⇄ スマホ間を同期します（サーバー送信ゼロ）。</p></div>
          <div class="ops-actions"><button type="button" class="button primary" data-panel="sync">同期URL・QRを表示</button></div>
        </div>
        <div class="ops-row">
          <div class="ops-grow"><strong>翌朝収集への関心プロファイル（profile.json）</strong><p>「有益／不要」と資料庫への保存履歴を集計し、リポジトリの <code>data/profile.json</code> に上書き配置して翌朝の7:3選定へ反映します。</p></div>
          <div class="ops-actions"><button type="button" class="button primary" data-action="export-profile">${icon("download")}関心プロファイル（profile.json）を書き出す</button></div>
        </div>
      </div>
    </section>`;
}

function contractFields(layer, proposal) {
  const fields = [...layer.fields];
  if (layer.id === "store" && proposal.store.snapshot) fields.push(["source_excerpt", "原文の抜粋", "文字列"]);
  return fields.map(([name, label, type]) => `<div class="contract-field"><span><code>${name}</code><span>${label}</span></span><small>${type}</small></div>`).join("");
}

function editorForm({ collect, process, store, display }, layer) {
  switch (layer) {
    case "collect":
      return `
        ${topicControls(collect.topic || "tech")}<fieldset><legend>情報源の種類</legend>
          <div class="source-options">${Object.entries(sources).filter(([key]) => collect.sources.includes(key) || routes(collect.topic || "tech").some(row => row[2] === key)).map(([key, label]) => `<label class="checkbox-chip"><input type="checkbox" name="sources" value="${key}"${check(collect.sources.includes(key))}>${label}</label>`).join("")}</div>
        </fieldset>
        <div class="form-row">
          <label class="field">取得経路<select name="via">${optionList(transport, collect.via)}</select></label>
          <label class="field">毎日の実行時刻（日本時間・目安）<input type="time" name="time" value="${html(collect.time)}" required></label>
        </div>
        <div class="form-hint">Cron <code id="cron">${cron(collect.time)}</code><span>Asia/Tokyo・設定値のシミュレーション</span></div>`;
    case "process":
      return `
        <label class="field">確認に必要な一次資料<select name="evidence">${optionList({ 1: "1件以上", 2: "独立した発表元から2件以上" }, process.evidence)}</select></label>
        <p class="field-hint">根拠が足りなければ保留。一次資料が食い違えば矛盾として記録します。</p>
        <fieldset class="weight-field"><legend>社会影響度の重み</legend>
          <div class="form-row three">${Object.entries(metrics).map(([key, label]) => `<label class="field">${label}<input type="number" name="${key}" min="0" max="100" step="1" value="${process[key]}" required></label>`).join("")}</div>
        </fieldset>
        <div class="form-hint">各評価を重み付き平均し、0〜100点に換算します。</div>`;
    case "store":
      return `
        <label class="field">保存先の設計<select name="target">${optionList(storageTargets, store.target)}</select></label>
        <label class="checkbox-chip single-check"><input type="checkbox" name="snapshot"${check(store.snapshot)}>原文の抜粋を保存する</label>
        <div class="form-hint">原文URL・公開日時・取得日時・検証日時・根拠URLを記録します。</div>`;
    case "display":
      return `
        <div class="form-row">
          <label class="field">表示形式<select name="format">${optionList(formats, display.format)}</select></label>
          <label class="field">表示の最低スコア（0〜100）<input name="threshold" type="number" min="0" max="100" step="1" value="${display.threshold}" required></label>
        </div>`;
  }
}

function topicControls(topic) {
  return `<div class="topics" aria-label="分野">${Object.entries(topics).map(([key, label]) => `<button type="button" data-topic="${key}" aria-pressed="${topic === key}">${label}</button>`).join("")}</div>`;
}
function sourcesFor(topic) {
  return routes(topic).map(([name, url]) => `<a href="${html(url)}" target="_blank" rel="noopener noreferrer">${html(name)}</a>`).join("");
}

const discoveryCache = new Map();
const fetching = new Set();
for (const topic of Object.keys(topics)) {
  try {
    const data = JSON.parse(localStorage.getItem("folio:candidates:" + topic));
    if (data && Array.isArray(data.items) && Array.isArray(data.failed) && data.items.every(i => normalizeURL(i.url))) discoveryCache.set(topic, data);
  } catch {}
}

let course = "thinking";
let selectedPaperUrl = "";
let editingPaperUrl = "";
try { const saved = localStorage.getItem("folio:course"); if (Object.hasOwn(courses, saved)) course = saved; } catch {}
function readPapers() {
  return courses[course].papers.filter(p => {
    try { return localStorage.getItem("folio:read:" + p[4]) === "1"; } catch { return false; }
  }).map(p => p[4]);
}
function paperCard() {
  const read = readPapers();
  const progress = readingProgress(course, read);
  const papers = courses[course].papers;
  const jumpedIndex = selectedPaperUrl ? papers.findIndex(p => p[4] === selectedPaperUrl) : -1;
  const paper = jumpedIndex >= 0 ? papers[jumpedIndex] : progress.paper;
  const position = jumpedIndex >= 0 ? jumpedIndex + 1 : progress.position;
  const total = progress.total;
  const isRead = paper ? read.includes(paper[4]) : false;
  const resolvedUrl = paper ? resolvePaperUrl(paper[4]) : "";
  const isCustomUrl = paper ? resolvedUrl !== paper[4] : false;
  return `<div class="reading-pick-head"><h2>今日の必読論文</h2><button type="button" class="flat compact" data-panel="papers-list">一覧</button></div><label class="field"><select id="paper-course" aria-label="論文コース">${Object.entries(courses).map(([key, c]) => `<option value="${key}" ${key === course ? "selected" : ""}>${c.label}</option>`).join("")}</select></label>
  <small>${position} / ${total}${paper ? " · " + html(paper[2]) + " · " + html(paper[1]) + (isRead ? " · 既読" : "") + (isCustomUrl ? " · URL変更済" : "") : " · 読了"}</small>
  ${paper ? `<h3><a href="${html(resolvedUrl)}" target="_blank" rel="noopener noreferrer">${html(paper[0])}</a></h3><p>${html(paper[3])}</p><div class="paper-card-actions"><button type="button" class="flat" id="paper-next" data-paper="${html(paper[4])}">${isRead ? "次の未読へ" : "既読にして次へ"}</button><button type="button" class="flat compact" data-paper-edit-url="${html(paper[4])}">URLを編集</button></div>` : "<p>このコースをすべて読み終えました。</p>"}`;
}
function updatePaperCardOnly(focusSelector) {
  const box = document.querySelector(".reading-pick");
  if (!box) return;
  box.innerHTML = paperCard();
  if (focusSelector) box.querySelector(focusSelector)?.focus({ preventScroll: true });
}
document.addEventListener("change", event => {
  if (event.target.id !== "paper-course") return;
  course = event.target.value;
  selectedPaperUrl = "";
  try { localStorage.setItem("folio:course", course); } catch { announce("コースを保存できませんでした。", true); }
  updatePaperCardOnly("#paper-course");
});
document.addEventListener("click", event => {
  const btn = event.target.closest("#paper-next");
  if (!btn) return;
  try { localStorage.setItem("folio:read:" + btn.dataset.paper, "1"); }
  catch { announce("既読状態を保存できませんでした。", true); return; }
  selectedPaperUrl = "";
  const nextFocus = readingProgress(course, readPapers()).paper ? "#paper-next" : "#paper-course";
  updatePaperCardOnly(nextFocus);
  announce("既読にしました。", true);
});

function latestPanel(topic) {
  const data = discoveryCache.get(topic);
  const offlineHint = !navigator.onLine ? '<p class="field-hint">現在オフラインのため取得できません。オンライン復帰後に再実行してください。</p>' : "";
  return `<div class="discovery"><button class="button" type="button" data-discover="${topic}" ${(!navigator.onLine || fetching.has(topic)) ? "disabled" : ""}>${fetching.has(topic) ? "取得中" : "新着候補を取得"}</button>${offlineHint}
  ${data && !data.loading ? `<p role="status">候補 ${data.items.length} 件（未検証）${data.failed.length ? " ／ 取得不可: " + html(data.failed.join("・")) : ""}</p>
  ${data.items.length ? data.items.map((x, i) => `<div class="candidate"><small>${html(x.source)} · ${html(x.date)}</small><a href="${html(x.url)}" rel="noopener noreferrer" target="_blank">${html(x.title)}</a><button type="button" data-candidate="${i}">資料庫へ</button></div>`).join("") : '<p class="empty">直近72時間の新着候補は見つかりませんでした。</p>'}` : ""}</div>`;
}

let subfield = "";
let readerPage = 0;
let dialogKind = "";
let previousFocusSelector = "";
let previousFocusEl = null;
let openTerm = null;
let activeInspectTab = "fact";

function clearReaderPageByTopic() {
  for (const key of Object.keys(readerPageByTopic)) delete readerPageByTopic[key];
}

function findInspectRecord(docId, proposal) {
  const direct = runSample(proposal).records.find(r => r.record_id === docId);
  if (direct) return direct;
  const doc = documents.find(d => d.id === docId);
  if (!doc) return null;
  const permissive = {
    ...proposal,
    collect: { ...proposal.collect, topic: doc.topics?.[0] || "tech", sources: Object.keys(sources), via: "official" },
    display: { ...proposal.display, threshold: 0 },
  };
  return runSample(permissive).records.find(r => r.record_id === docId) || null;
}

function getWatchChecks(docId) {
  try {
    const raw = localStorage.getItem("folio:watch:" + docId);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}
function saveWatchChecks(docId, indices) {
  try { localStorage.setItem("folio:watch:" + docId, JSON.stringify(indices)); } catch {}
}

function pageSize() { return 1; }
function storyReview(r) { return notebookVerdicts.get(reviewKey(r.source_url)); }
function isSavedStory(url) {
  try { return savedUrls.has(reviewKey(url)); } catch { return false; }
}
function hasCustomInterests(proposal) {
  const w = proposal.display.interests || defaults;
  return w.some((v, i) => v !== defaults[i]);
}
function invalidateSessionOrder() {
  sessionOrderKey = "";
  sessionOrderIds = [];
  sessionOrderSlots = new Map();
  feedbackDirty = false;
  document.querySelector("[data-apply-rerank]")?.remove();
}
function readerRecords(proposal) {
  const { shown, records } = runSample(proposal);
  const filtered = shown.filter(r => !subfield || proposal.collect.topic !== "tech" || r.document.subfield === subfield);
  const key = [issueDate, proposal.collect.topic, subfield, proposal.display.threshold, (proposal.display.interests || defaults).join(","), filtered.map(r => r.record_id).join(",")].join("|");
  if (key !== sessionOrderKey) {
    const ranked = rankStories(filtered, interestWeights, { customInterests: hasCustomInterests(proposal) });
    sessionOrderKey = key;
    sessionOrderIds = ranked.map(r => r.record_id);
    sessionOrderSlots = new Map(ranked.map(r => [r.record_id, r.slot]));
    feedbackDirty = false;
    return { held: records.length > shown.length, shown: ranked, records };
  }
  const byId = new Map(filtered.map(r => [r.record_id, r]));
  const ordered = sessionOrderIds
    .map(id => byId.get(id))
    .filter(Boolean)
    .map(r => ({ ...r, slot: sessionOrderSlots.get(r.record_id) || r.document.selection_mode || "interest" }));
  return { held: records.length > shown.length, shown: ordered, records };
}

function reminderButtonHtml() {
  const { due, upcoming } = partitionWatchReminders(watchReminders, jstDate());
  const label = due.length
    ? `ふりかえり（期日 ${due.length}）`
    : upcoming.length
      ? `ふりかえり（${upcoming.length}）`
      : "ふりかえり";
  return `<button type="button" data-panel="reminders" class="${due.length ? "reminder-due-btn" : ""}">${label}</button>`;
}
function updateReminderButton() {
  const existing = document.querySelector('.resource-buttons [data-panel="reminders"]');
  if (!existing) return;
  existing.outerHTML = reminderButtonHtml();
}

function dotStateLabel(state) {
  if (state === "useful") return "（有益）";
  if (state === "dismiss") return "（不要）";
  if (state === "read") return "（既読）";
  return "";
}

function buildNewsListInner(proposal) {
  const { shown, held } = readerRecords(proposal);
  const count = pageSize(), pages = Math.max(1, Math.ceil(shown.length / count));
  readerPage = Math.max(0, Math.min(readerPage, pages - 1));
  readerPageByTopic[proposal.collect.topic] = readerPage;
  const activeShown = shown[readerPage];
  if (activeShown) recordStoryRead(activeShown.record_id);

  const cards = shown.slice(readerPage * count, (readerPage + 1) * count).map(r => {
    const d = r.document;
    const terms = Array.isArray(d.terms) ? d.terms : [];
    const tags = Array.isArray(d.tags) ? d.tags : [];
    const activeTerm = openTerm && openTerm.docId === r.record_id ? terms[openTerm.index] : null;
    const fb = interestWeights.feedback[r.record_id] || null;
    const rev = storyReview(r);
    const saved = isSavedStory(d.url);
    return `<article class="news-card${fb === "dismiss" ? " is-dismissed" : ""}" data-card-id="${html(r.record_id)}">
    <div class="card-kicker"><span class="kicker-left">${d.grade ? `<span class="grade-badge grade-${html(d.grade)}">${html(d.grade)}</span>` : ""}<span>${html(d.subfield || topics[d.topics[0]] || "")}</span>${r.slot === "explore" ? '<span class="explore-pill">探索枠</span>' : ""}</span><span class="judgment ${rev ? "reviewed" : ""}">${rev ? "検証済: " + html(rev.judgment) : "一次情報"}</span></div>
    <h2><button type="button" data-inspect="${html(r.record_id)}">${html(r.title)}</button></h2>
    <div class="card-byline"><span class="byline-source">${html(d.publisher)} · ${html(r.published_at)}</span>${tags.length ? `<span class="card-tags">${tags.slice(0, 3).map(t => `<span class="meta-tag">#${html(t)}</span>`).join("")}</span>` : ""}</div>
    ${proposal.display.format === "brief" ? `<p class="card-claim">${html(r.claim)}</p>` : ""}
    ${terms.length ? `<div class="term-chips">${terms.map((t, idx) => `<button type="button" class="term-chip${openTerm && openTerm.docId === r.record_id && openTerm.index === idx ? " active" : ""}" data-term-doc="${html(r.record_id)}" data-term-idx="${idx}" aria-expanded="${openTerm && openTerm.docId === r.record_id && openTerm.index === idx}">${html(t.term)}</button>`).join("")}</div>` : '<div class="term-chips empty-chips" aria-hidden="true"></div>'}
    ${activeTerm ? `<div class="term-popover" role="status"><span class="term-popover-body"><strong>${html(activeTerm.term)}</strong>：${html(activeTerm.definition)}</span><button type="button" class="term-close" data-term-doc="${html(r.record_id)}" data-term-idx="${openTerm.index}" aria-label="定義を閉じる">×</button></div>` : ""}
    <footer>
      <div class="card-footer-primary"><button type="button" data-inspect="${html(r.record_id)}">詳細・分析</button><a class="card-ext-link" href="${html(d.url)}" target="_blank" rel="noopener noreferrer">原文 ↗</a><button type="button" data-save-story="${html(r.record_id)}"${saved ? " disabled" : ""}>${saved ? "保存済み" : "＋ 資料庫へ"}</button></div>
      <div class="card-feedback" role="group" aria-label="関心フィードバック"><button type="button" class="fb-btn${fb === "useful" ? " active" : ""}" data-feedback="useful" data-feedback-doc="${html(r.record_id)}" aria-pressed="${fb === "useful"}">有益</button><button type="button" class="fb-btn${fb === "dismiss" ? " active" : ""}" data-feedback="dismiss" data-feedback-doc="${html(r.record_id)}" aria-pressed="${fb === "dismiss"}">不要</button></div>
    </footer></article>`;
  }).join("");
  const pageButtons = pages > 1 ? Array.from({ length: pages }, (_, i) => {
    const rec = shown[i];
    const dotState = rec ? pagerDotState(rec.record_id, { feedbackMap: interestWeights.feedback, readSet: readStoriesSet }) : "unread";
    const stateDesc = dotStateLabel(dotState);
    return `<button type="button" class="page-dot${i === readerPage ? " active" : ""}" data-page-to="${i}" data-dot-state="${dotState}" aria-current="${i === readerPage ? "page" : "false"}" aria-label="${i + 1}件目${stateDesc}" title="${i + 1}件目${stateDesc}">${i + 1}</button>`;
  }).join("") : "";
  const pagerHtml = pages > 1 ? `<nav class="pager" aria-label="記事ページ送り"><button type="button" data-page="-1" ${readerPage === 0 ? "disabled" : ""}>← 前へ</button><div class="page-dots">${pageButtons}</div><button type="button" data-page="1" ${readerPage + 1 === pages ? "disabled" : ""}>次へ →</button></nav>` : "";
  return {
    shown,
    pages,
    html: `${cards || '<p class="empty">この条件で掲載する新着はありません。</p>'}${pagerHtml}${held ? `<button type="button" class="flat" data-panel="held">掲載条件外を確認</button>` : ""}`,
  };
}

function updateReaderCardArea(focusSelector) {
  const list = document.querySelector(".news-list");
  if (!list) { render(focusSelector); return; }
  const res = buildNewsListInner(current());
  list.innerHTML = res.html;
  const counter = document.querySelector("#reader-count");
  if (counter) counter.textContent = res.shown.length ? `${readerPage + 1} / ${res.shown.length} 件` : "0 件";
  if (focusSelector && !dialog.open) document.querySelector(focusSelector)?.focus({ preventScroll: true });
}

function previewView(proposal) {
  const topic = proposal.collect.topic;
  const { shown, html: listHtml } = buildNewsListInner(proposal);
  const editionBadge = isCustomEdition()
    ? '<span class="custom-edition-tag">読込号</span>'
    : isArchiveEdition()
      ? '<span class="edition-badge-group"><span class="custom-edition-tag archive-tag">過去号</span><button type="button" class="flat compact" data-archive-latest>最新号へ</button></span>'
      : "";
  return `<div class="reader-top"><h1 tabindex="-1">注目トピック</h1><button type="button" class="edition-date-btn" data-panel="archive" aria-label="発行日 ${html(issueDate)}（過去号を切り替え）" title="クリックで過去号（バックナンバー）を切り替え"><time>${issueDate.replaceAll("-", ".")}</time><span class="date-caret" aria-hidden="true">▾</span></button>${editionBadge}</div>
    <div class="reader-tabs">${topicControls(topic)}</div>
    <div class="reader-tools">${topic === "tech" ? `<label>領域 <select id="subfield"><option value="">指定なし</option>${subfields.map(s => `<option ${s === subfield ? "selected" : ""}>${s}</option>`).join("")}</select></label>` : ""}
    <button type="button" data-panel="ranking">7:3関心・影響度</button>
    ${feedbackDirty ? '<button type="button" class="rerank-btn" data-apply-rerank>並び順を更新</button>' : ""}
    <button type="button" class="tool-subtle" data-panel="edition-import">ブリーフィング読込</button>
    <button type="button" class="tool-subtle" data-action="export-profile">profile書出</button>
    <span id="reader-count">${shown.length ? `${readerPage + 1} / ${shown.length} 件` : "0 件"}</span></div>
    <div class="reader-grid"><section aria-label="掲載記事" class="news-list">${listHtml}</section>
    <aside class="reader-library"><section class="reading-pick">${paperCard()}</section>
    <div class="resource-buttons"><button type="button" data-panel="sources">分野別の参照先</button>${topic === "tech" ? '<button type="button" data-panel="related">関連論文</button>' : ""}<button type="button" data-panel="new">新着候補</button>${reminderButtonHtml()}</div></aside></div>`;
}

const dialog = document.createElement("dialog");
dialog.className = "reader-dialog"; dialog.setAttribute("aria-labelledby", "reader-dialog-title"); document.body.append(dialog);

function inspectTabBody(r, tab) {
  const d = r.document;
  const panelAttrs = `class="tab-pane" role="tabpanel" id="panel-${tab}" aria-labelledby="tab-${tab}"`;
  if (tab === "fact") {
    const misconceptions = Array.isArray(d.misconceptions) ? d.misconceptions : [];
    const tags = Array.isArray(d.tags) ? d.tags : [];
    const rev = storyReview(r);
    return `<div ${panelAttrs}>
      <div class="fact-head">${d.grade ? `<span class="grade-badge grade-${html(d.grade)}">重要度 ${html(d.grade)}</span>` : ""}<span class="judgment ${rev ? "reviewed" : ""}">${rev ? "検証済: " + html(rev.judgment) : "一次情報"}</span>${tags.map(t => `<span class="meta-tag">#${html(t)}</span>`).join("")}</div>
      <h3>確定事実</h3><p>${html(d.claim)}</p>
      ${d.original_title && d.original_title !== d.title ? `<small class="original-title">原題：${html(d.original_title)}</small>` : ""}
      ${misconceptions.length ? `<h3>よくある誤解の否定</h3><ul class="misconceptions">${misconceptions.map(m => `<li>${html(m)}</li>`).join("")}</ul>` : ""}
      ${rev || (d.limit && !/続報で数値・条件の確定内容を確認する必要があります/.test(d.limit)) ? `<h3>判定の根拠・未確認点</h3>
      ${rev ? `<p>検証した主張　${html(rev.claim)}</p><p>資料庫の判定　${html(rev.reason)}</p>${rev.evidence ? `<a href="${html(rev.evidence)}" rel="noopener noreferrer" target="_blank">記録した根拠</a>` : ""}` : ""}
      <p>${html(r.verdict === "hold" ? "設定した独立資料数を満たしていません。" : "")}${html(d.limit || "")}</p>` : ""}
      ${r.source_excerpt ? `<blockquote>${html(r.source_excerpt)}</blockquote>` : ""}
      <h3>出典リンク</h3>
      <p><a href="${html(d.url)}" target="_blank" rel="noopener noreferrer">${html(d.publisher)}で原文を読む</a></p>
      ${d.evidence.filter(e => e.url !== d.url).map(e => `<p><a href="${html(e.url)}" target="_blank" rel="noopener noreferrer">${html(e.publisher)}の根拠を読む</a></p>`).join("")}
      ${isEnglishPrimarySource(d) ? `<div class="en-assist-box">
        <div class="en-assist-head"><strong>英語一次ソース読解アシスト</strong><span>自力読解トレーニング</span></div>
        <p class="en-assist-note">全文丸投げ訳ではなく、スラッシュ分解・頻出表現・難構文・自力ミニクイズの5段階で「英語のまま読む力」を鍛えるプロンプトをコピーできます。</p>
        <div class="en-assist-actions">
          <button type="button" class="button" data-copy-en-prompt="${html(d.id)}">自力読解コーチ用プロンプトをコピー</button>
          <a class="button" href="${html(buildGoogleTranslateUrl(d.url))}" target="_blank" rel="noopener noreferrer">Google翻訳で対照表示 ↗</a>
        </div>
      </div>` : ""}
      <small>出来事 ${html(d.eventDate)} ／ 原文公開 ${html(d.publishedAt)}</small>
    </div>`;
  }
  if (tab === "why") {
    const terms = Array.isArray(d.terms) ? d.terms : [];
    return `<div ${panelAttrs}>
      ${d.background ? `<h3>前提知識・背景</h3><p>${html(d.background)}</p>` : ""}
      ${d.formula ? `<h3>構造式</h3><div class="formula-box"><code>${html(d.formula)}</code></div>` : ""}
      ${terms.length ? `<h3>専門用語</h3><dl class="terms-dl">${terms.map(t => `<dt>${html(t.term)}</dt><dd>${html(t.definition)}</dd>`).join("")}</dl>` : ""}
    </div>`;
  }
  if (tab === "impact") {
    const analysis = Array.isArray(d.analysis) ? d.analysis : [];
    const scenarios = Array.isArray(d.scenarios) ? d.scenarios : [];
    return `<div ${panelAttrs}>
      ${analysis.length ? `<h3>構造分析</h3><ul class="analysis-list">${analysis.map(a => `<li><strong>${html(a.label)}</strong>：${html(a.text)}</li>`).join("")}</ul>` : ""}
      ${scenarios.length ? `<h3>今後のシナリオ</h3><div class="table-scroll"><table><thead><tr><th scope="col">区分</th><th scope="col">条件・展開</th></tr></thead><tbody>${scenarios.map(s => `<tr><th><span class="scenario-tag scenario-${html(s.type)}">${html(s.type)}</span></th><td>${html(s.condition)}</td></tr>`).join("")}</tbody></table></div>` : ""}
      ${d.insight && !/の動きとして、.+の発表内容が今後の前提をどう変えるかが焦点です/.test(d.insight) ? `<h3>あなたへの影響・示唆</h3><p>${html(d.insight)}</p>` : ""}
      <small>個人影響度 ${r.personal_score} / 100 · 社会影響度 ${r.impact_score} / 100（編集評価）</small>
    </div>`;
  }
  const metricsList = (Array.isArray(d.watch_metrics) ? d.watch_metrics : [])
    .filter(m => !/による続報・公式ドキュメント更新|に関する他機関・競合の反応/.test(m));
  const checked = getWatchChecks(d.id);
  const draft = watchMemoDrafts.get(d.id) || "";
  const alreadySaved = isSavedStory(d.url);
  const activeReminder = watchReminders.find(item => item.docId === d.id && item.status === "active");
  const remainDays = activeReminder ? daysBetween(jstDate(), activeReminder.dueDate) : 0;
  return `<div ${panelAttrs}>
    ${metricsList.length ? `<h3>今後追うべき指標</h3><div class="watch-list" data-watch-doc="${html(d.id)}">${metricsList.map((m, i) => `<label class="watch-item"><input type="checkbox" data-watch-idx="${i}"${checked.includes(i) ? " checked" : ""}><span>${html(m)}</span></label>`).join("")}</div>` : ""}
    <div class="watch-remind-box">
      <div class="watch-remind-head"><strong>Watch 指標のふりかえり予約（1タップ）</strong>${activeReminder ? `<span class="watch-remind-badge">${remainDays <= 0 ? "期日到来" : `あと ${remainDays} 日`} · ${html(activeReminder.dueDate)}</span>` : ""}</div>
      <div class="watch-preset-row">
        ${WATCH_PRESETS.map(p => `<button type="button" class="flat compact${activeReminder?.daysPreset === p.days ? " active-preset" : ""}" data-watch-remind="${html(d.id)}" data-watch-days="${p.days}">${html(p.label)}</button>`).join("")}
        ${activeReminder ? `<button type="button" class="flat compact" data-watch-unremind="${html(activeReminder.id)}">予約解除</button>` : ""}
        <button type="button" class="flat compact" data-panel="reminders">ふりかえり一覧</button>
      </div>
    </div>
    <label class="field watch-memo-field">資料庫へ残すメモ（任意）<input type="text" id="watch-memo" data-draft-doc="${html(d.id)}" value="${html(draft)}" placeholder="気になった点や次に調べること"></label>
    <div class="watch-actions"><button type="button" class="button primary" data-save-watch="${html(d.id)}">${alreadySaved ? "メモ・指標を資料庫へ追記" : "メモ・指標付きで資料庫へ保存"}</button><span id="watch-save-status" role="status"></span></div>
  </div>`;
}

function findPaperByOriginalUrl(originalUrl) {
  for (const c of Object.values(courses)) {
    const found = c.papers.find(p => p[4] === originalUrl);
    if (found) return found;
  }
  return null;
}

function selectorForElement(el) {
  if (!el) return "";
  if (el.id) return `#${CSS.escape(el.id)}`;
  if (el.dataset?.panel) return `[data-panel="${CSS.escape(el.dataset.panel)}"]`;
  if (el.dataset?.inspect) return `[data-inspect="${CSS.escape(el.dataset.inspect)}"]`;
  if (el.dataset?.paperEditUrl) return `[data-paper-edit-url="${CSS.escape(el.dataset.paperEditUrl)}"]`;
  return "";
}

function renderSearchResultsHtml(query) {
  searchResultsCache = searchWorkspace(query, {
    documents,
    savedItems: savedItemsCache,
    courses,
    topicLabels: topics,
    themes: THEMES,
  });
  searchActiveIdx = Math.max(0, Math.min(searchActiveIdx, Math.max(0, searchResultsCache.length - 1)));
  if (!searchResultsCache.length) {
    return '<p class="empty">一致する記事・用語・資料庫・論文・コマンドはありません。</p>';
  }
  const typeBadge = { story: "記事", term: "用語", note: "資料庫", paper: "論文", command: "操作" };
  return `<ul class="search-results" role="listbox" aria-label="検索結果">${searchResultsCache.map((item, idx) => `<li><button type="button" id="search-opt-${idx}" class="search-result-item${idx === searchActiveIdx ? " active" : ""}" data-search-idx="${idx}" role="option" aria-selected="${idx === searchActiveIdx}"><span class="search-type type-${item.type}">${typeBadge[item.type] || ""}</span><span class="search-item-text"><strong>${html(item.title)}</strong><small>${html(item.meta)}</small></span></button></li>`).join("")}</ul>`;
}

function shortcutsTableHtml() {
  const groups = new Map();
  for (const row of KEYBOARD_SHORTCUTS) {
    if (!groups.has(row.group)) groups.set(row.group, []);
    groups.get(row.group).push(row);
  }
  return [...groups.entries()].map(([group, rows]) => `
    <h3>${html(group)}</h3>
    <div class="table-scroll"><table class="shortcut-table"><tbody>
      ${rows.map(r => `<tr><th>${r.keys.map(k => `<kbd>${html(k)}</kbd>`).join(" / ")}</th><td>${html(r.desc)}</td></tr>`).join("")}
    </tbody></table></div>`).join("");
}

function remindersPanelHtml() {
  const today = jstDate();
  const { due, upcoming, done } = partitionWatchReminders(watchReminders, today);
  if (!due.length && !upcoming.length && !done.length) {
    return `<p class="empty">まだふりかえり予定はありません。記事の「詳細・分析」→「追跡・保存」タブから、3日後・1週間後・1か月後を1タップで予約できます。</p>`;
  }
  const renderCard = (item, isDue) => {
    const diff = daysBetween(today, item.dueDate);
    const timing = isDue
      ? (diff === 0 ? "今日が期日" : `${Math.abs(diff)}日超過`)
      : `あと ${diff} 日`;
    return `<article class="reminder-card${isDue ? " is-due" : ""}">
      <div class="reminder-head"><span class="reminder-timing">${html(timing)} · ${html(item.dueDate)}</span><small>${html(item.publisher || topics[item.topic] || "")}</small></div>
      <h4>${html(item.title)}</h4>
      ${item.metrics.length ? `<ul class="reminder-metrics">${item.metrics.map(m => `<li>${html(m)}</li>`).join("")}</ul>` : ""}
      ${item.note ? `<p class="reminder-note">メモ：${html(item.note)}</p>` : ""}
      <div class="reminder-actions">
        <button type="button" class="flat compact" data-rem-complete="${html(item.id)}">完了にする</button>
        <button type="button" class="flat compact" data-rem-snooze="${html(item.id)}" data-snooze-days="3">+3日</button>
        <button type="button" class="flat compact" data-rem-snooze="${html(item.id)}" data-snooze-days="7">+1週間</button>
        ${item.url ? `<a class="flat compact" href="${html(item.url)}" target="_blank" rel="noopener noreferrer">原文 ↗</a>` : ""}
        ${documents.some(d => d.id === item.docId) ? `<button type="button" class="flat compact" data-rem-open="${html(item.docId)}">記事詳細</button>` : ""}
        <button type="button" class="flat compact" data-rem-remove="${html(item.id)}">削除</button>
      </div>
    </article>`;
  };
  return `
    ${due.length ? `<h3>期日が来た指標（${due.length}）</h3><div class="reminder-list">${due.map(item => renderCard(item, true)).join("")}</div>` : ""}
    ${upcoming.length ? `<h3>予定中の指標（${upcoming.length}）</h3><div class="reminder-list">${upcoming.map(item => renderCard(item, false)).join("")}</div>` : ""}
    ${done.length ? `<details class="reminder-done-group"><summary>完了済み（${done.length}）</summary><div class="reminder-list">${done.map(item => `<div class="reminder-done-row"><div><strong>${html(item.title)}</strong><small>完了 ${html(item.completedAt || item.dueDate)}</small></div><button type="button" class="flat compact" data-rem-remove="${html(item.id)}">削除</button></div>`).join("")}</div></details>` : ""}`;
}

function archivePanelHtml() {
  if (archiveLoading && !archiveEditionsCache.length) {
    return '<p class="empty">バックナンバー一覧を読み込み中</p>';
  }
  const rows = archiveEditionsCache.length
    ? archiveEditionsCache
    : [{ issueDate, count: documents.length, file: `${issueDate}.json` }];
  return `<p>毎日の自動更新で最大14日分の過去号を蓄積します。見たい日付を選ぶと瞬時に切り替えられます。</p>
    <div class="archive-list">${rows.map((row, idx) => {
      const active = row.issueDate === issueDate && !isCustomEdition();
      return `<div class="archive-row${active ? " active" : ""}">
        <div><strong>${html(row.issueDate.replaceAll("-", "."))}</strong><small>${Number(row.count) || 0} 件${idx === 0 ? " · 最新号" : ""}${active ? " · 表示中" : ""}</small></div>
        <button type="button" class="flat compact" data-archive-load="${html(row.issueDate)}"${active ? " disabled" : ""}>${active ? "表示中" : "この号を開く"}</button>
      </div>`;
    }).join("")}</div>
    ${(isArchiveEdition() || isCustomEdition()) ? '<div class="edition-import-actions"><button type="button" class="button primary" data-archive-latest>最新号に戻す</button></div>' : ""}`;
}

function collectLocalSyncSnapshot() {
  const p = current();
  const allReadPapers = [];
  const allPaperOverrides = {};
  for (const c of Object.values(courses)) {
    for (const item of c.papers) {
      const origUrl = item[4];
      try {
        if (localStorage.getItem("folio:read:" + origUrl) === "1") allReadPapers.push(origUrl);
      } catch {}
      const resolved = resolvePaperUrl(origUrl);
      if (resolved !== origUrl) allPaperOverrides[origUrl] = resolved;
    }
  }
  return {
    theme: themePref,
    weights: interestWeights,
    readStories,
    watchReminders,
    paperCourse: course,
    readPapers: allReadPapers,
    paperOverrides: allPaperOverrides,
    settings: {
      topic: p.collect.topic,
      time: p.collect.time,
      threshold: p.display.threshold,
      format: p.display.format,
      interests: p.display.interests || defaults,
    },
    obsidianAuto: getObsidianAutoExport(),
  };
}

function syncPanelHtml() {
  if (syncState.loading) {
    return '<p class="empty">同期URLとQRコードを生成中</p>';
  }
  if (syncState.error) {
    return `<p class="form-error" role="alert">${html(syncState.error)}</p>`;
  }
  return `<div class="sync-panel">
    <p>スマホのカメラでQRコードを読み取るか、同期URLを別端末で開くだけで設定・関心重み・Watch予定・既読履歴を引き継げます。<code>#sync=</code> 以降はサーバーへ一切送信されません。</p>
    ${syncState.qrSvg ? `<div class="sync-qr-frame">${syncState.qrSvg}</div>` : '<p class="empty">データ量がQRコード上限を超えたため、下の「同期URLをコピー」から受け渡してください（URLは無制限に同期できます）。</p>'}
    ${syncState.meta ? `<div class="sync-meta">${html(syncState.meta)}</div>` : ""}
    <div class="sync-actions">
      <button type="button" class="button primary" data-copy-sync-url${syncState.url ? "" : " disabled"}>${syncState.tokenOnly ? "同期トークンをコピー" : "同期URLをコピー"}</button>
    </div>
    <details class="sync-manual">
      <summary>別端末の同期URL・トークンを貼り付けて取り込む</summary>
      <form id="sync-manual-form" class="sheet">
        <label class="field">同期URL または 同期トークン<textarea id="sync-manual-input" rows="3" required placeholder="https://...#sync=z1... または z1..."></textarea></label>
        <p id="sync-manual-error" class="form-error" role="alert"></p>
        <button type="submit" class="button">中身をプレビューして取り込む</button>
      </form>
    </details>
  </div>`;
}

function syncImportPanelHtml() {
  if (!pendingSync) return '<p class="empty">取り込み待ちの同期データはありません。</p>';
  const s = pendingSync.summary;
  const themeLabel = s.theme === undefined
    ? "変更なし（この端末の設定を維持）"
    : (THEMES.find(t => t.id === s.theme)?.label || s.theme);
  return `<div class="sync-panel">
    <p>別端末の Folio プロファイルを検出しました。現在の端末データを消さずに<strong>安全マージ</strong>で取り込みます。</p>
    <ul class="sync-summary-list">
      <li>表示テーマ：<strong>${html(themeLabel)}</strong></li>
      <li>関心フィードバック（有益／不要）：<strong>${s.feedbackCount} 件</strong></li>
      <li>Watch ふりかえり予定：<strong>${s.remindersCount} 件</strong>（うち未完了 ${s.activeReminders} 件）</li>
      <li>既読記事履歴：<strong>${s.readStoriesCount} 件</strong></li>
      <li>既読論文：<strong>${s.readPapersCount} 件</strong>${s.overridesCount ? `（URL変更 ${s.overridesCount} 件）` : ""}</li>
      ${s.hasSettings ? "<li>基本設定（分野・時刻・最低スコア・関心の重み）を含む</li>" : ""}
    </ul>
    <div class="edition-import-actions">
      <button type="button" class="button primary" data-apply-sync>この端末へ安全にマージして取り込む</button>
      <button type="button" class="button" data-close>キャンセル</button>
    </div>
  </div>`;
}

async function prepareSyncExport() {
  const seq = ++syncExportSeq;
  syncState = { loading: true, url: "", qrSvg: "", meta: "", error: "", tokenOnly: false };
  try {
    const syncMod = await import("./sync.mjs");
    if (seq !== syncExportSeq) return;
    const token = await syncMod.encodeSyncToken(collectLocalSyncSnapshot());
    if (seq !== syncExportSeq) return;
    const isHttpOrigin = (location.protocol === "https:" || location.protocol === "http:") && location.origin && location.origin !== "null";
    const payloadStr = isHttpOrigin ? `${location.origin}${location.pathname}#sync=${token}` : token;
    const qr = syncMod.generateQrSvg(payloadStr);
    syncState = {
      loading: false,
      url: payloadStr,
      tokenOnly: !isHttpOrigin,
      qrSvg: qr ? qr.svg : "",
      meta: !isHttpOrigin
        ? `ローカルファイル実行のため同期トークンのみ生成（${payloadStr.length} 文字・PCパス非公開）`
        : qr
          ? `同期URL ${payloadStr.length} 文字 · QR Version ${qr.version}（${qr.size}×${qr.size}）`
          : `同期URL ${payloadStr.length} 文字（QR上限超過のためURLコピーを使用）`,
      error: "",
    };
  } catch (err) {
    if (seq !== syncExportSeq) return;
    syncState = { loading: false, url: "", qrSvg: "", meta: "", error: err.message || "同期データの生成に失敗しました。", tokenOnly: false };
  }
  if (seq === syncExportSeq && dialog.open && dialogKind === "sync") {
    const bodyEl = dialog.querySelector(".dialog-body");
    if (bodyEl) bodyEl.innerHTML = syncPanelHtml();
  }
}

async function openSyncImportPreview(rawInput, { clearHash = false } = {}) {
  try {
    const syncMod = await import("./sync.mjs");
    const payload = await syncMod.decodeSyncToken(rawInput);
    pendingSync = { payload, summary: syncMod.summarizeSyncPayload(payload) };
    if (clearHash && location.hash.startsWith("#sync=")) {
      try { history.replaceState(null, "", location.pathname + location.search); } catch {}
    }
    showPanel("sync-import");
    return true;
  } catch (err) {
    if (clearHash && location.hash.startsWith("#sync=")) {
      try { history.replaceState(null, "", location.pathname + location.search); } catch {}
    }
    announce(err.message || "同期データを読み込めませんでした。", true);
    return false;
  }
}

async function applyPendingSync() {
  const snap = pendingSync;
  if (!snap) return;
  pendingSync = null;
  let merged;
  try {
    const syncMod = await import("./sync.mjs");
    merged = syncMod.mergeSyncData(collectLocalSyncSnapshot(), snap.payload);
  } catch (err) {
    pendingSync = snap;
    announce(err?.message || "同期データの取り込みに失敗しました。", true);
    return;
  }
  applyTheme(merged.theme, true);
  interestWeights = merged.weights;
  persistInterestWeights();
  readStories = merged.readStories;
  readStoriesSet = new Set(readStories);
  try { localStorage.setItem(READ_STORIES_KEY, JSON.stringify(readStories)); } catch {}
  watchReminders = merged.watchReminders;
  persistWatchReminders();
  if (Object.hasOwn(courses, merged.paperCourse)) {
    course = merged.paperCourse;
    try { localStorage.setItem("folio:course", course); } catch {}
  }
  const knownPaperUrls = new Set(Object.values(courses).flatMap(c => c.papers.map(p => p[4])));
  for (const url of merged.readPapers) {
    if (knownPaperUrls.has(url)) {
      try { localStorage.setItem("folio:read:" + url, "1"); } catch {}
    }
  }
  for (const [orig, next] of Object.entries(merged.paperOverrides)) {
    if (knownPaperUrls.has(orig)) {
      try { setPaperUrlOverride(orig, next); } catch {}
    }
  }
  setObsidianAutoExport(merged.obsidianAuto);
  if (merged.settings) {
    const p = current();
    const s = merged.settings;
    if (Object.hasOwn(topics, s.topic)) {
      p.collect.topic = s.topic;
      const savedTopicSources = p.collect.sourcesByTopic?.[s.topic];
      p.collect.sources = Array.isArray(savedTopicSources) && savedTopicSources.length
        ? [...savedTopicSources]
        : [...new Set(routes(s.topic).map(row => row[2]))];
    }
    p.collect.time = s.time;
    p.display.threshold = s.threshold;
    p.display.format = s.format;
    p.display.interests = s.interests;
    persist();
  }
  invalidateSessionOrder();
  clearReaderPageByTopic();
  openTerm = null;
  readerPage = 0;
  previousFocusEl = null;
  previousFocusSelector = "";
  dialog.close();
  render("#main h1");
  announce("別端末のプロファイルを安全にマージして取り込みました。", true);
}

function showPanel(kind, triggerBtn, { preserveScroll = false, tab = "" } = {}) {
  const isNew = !dialog.open;
  const kindChanged = dialogKind !== kind;
  const nextTab = tab || (kindChanged ? "fact" : activeInspectTab);
  const p = current(), topic = p.collect.topic;
  let title, body;
  let fetchArchive = false;
  let runSyncExport = false;
  if (kind === "sources") { title = "分野別の参照先"; body = `<div class="source-links">${sourcesFor(topic)}</div>`; }
  else if (kind === "related") { title = "関連論文"; body = `<small>arXiv · ${research.date}</small><h3><a href="${research.url}" target="_blank" rel="noopener noreferrer">${research.title}</a></h3><p>${research.text}</p>`; }
  else if (kind === "new") { title = "新着候補"; body = latestPanel(topic); }
  else if (kind === "sync") {
    title = "URL / QR サーバーレス端末間同期";
    syncState = { loading: true, url: "", qrSvg: "", meta: "", error: "", tokenOnly: false };
    runSyncExport = true;
    body = syncPanelHtml();
  } else if (kind === "sync-import") {
    title = "別端末プロファイルの取り込み確認";
    body = syncImportPanelHtml();
  } else if (kind === "shortcuts") {
    title = "キーボード操作一覧（マウス併用可）";
    body = `<p>すべてのクリック・タップ操作はそのまま残した上で、キーボードだけで10本を高速に閲覧・評価・保存できます。</p>${shortcutsTableHtml()}`;
  } else if (kind === "search") {
    title = "0ms 横断検索パレット";
    if (kindChanged) { searchQuery = ""; searchActiveIdx = 0; }
    const resultsHtml = renderSearchResultsHtml(searchQuery);
    const activeOpt = searchResultsCache.length ? ` aria-activedescendant="search-opt-${searchActiveIdx}"` : "";
    body = `<div class="search-palette"><label class="sr-only" for="search-palette-input">記事・用語・資料庫・論文・コマンドを検索</label><input type="search" id="search-palette-input" role="combobox" aria-expanded="true" aria-controls="search-palette-results"${activeOpt} value="${html(searchQuery)}" placeholder="キーワードを入力（記事・用語・資料庫・論文・テーマ）" autocomplete="off"><div id="search-palette-results">${resultsHtml}</div><small class="search-hint">↑↓ で選択 · Enter で移動 · Esc で閉じる</small></div>`;
  } else if (kind === "reminders") {
    title = "Watch 指標のふりかえり";
    body = remindersPanelHtml();
  } else if (kind === "archive") {
    title = "過去号（バックナンバー）";
    if (!archiveLoading) {
      archiveLoading = true;
      fetchArchive = true;
    }
    body = archivePanelHtml();
  } else if (kind === "ranking") {
    title = "7:3関心・影響度の設定"; const weights = p.display.interests || defaults;
    const fbCount = Object.keys(interestWeights.feedback).length;
    body = `<p>関心スコア上位（約7割）と、未接触・低重みでも重要度が高い探索枠（約3割）を組み合わせて表示します。記事の「有益／不要」で自動学習します。</p>
    <form id="interest-form"><div class="form-row three">${["AI・Web開発", "CSの学習", "投資・産業分析"].map((s, i) => `<label class="field">${s}<input type="number" min="0" max="10" required name="w${i}" value="${weights[i]}"></label>`).join("")}</div><p role="status"></p>
    <div class="edition-import-actions"><button class="button primary">適用</button>${fbCount ? `<button type="button" class="button" data-reset-feedback>学習履歴をリセット（${fbCount}件）</button>` : ""}</div></form>`;
  } else if (kind === "edition-import") {
    title = "ブリーフィングJSON読込";
    body = `<p>毎朝生成した <code>edition.json</code> 形式のJSONを読み込み、ブラウザ内に保存してオフラインでも閲覧できます。</p>
    <form id="edition-import-form" class="sheet">
      <label class="field">JSONファイルを選択<input type="file" id="edition-file" accept=".json,application/json"></label>
      <label class="field">またはJSONテキストを貼り付け<textarea id="edition-text" rows="7" placeholder='{"issueDate":"2026-12-02","documents":[...]}'></textarea></label>
      <div class="edition-import-actions"><button type="submit" class="button primary">読み込んで適用</button>${isCustomEdition() ? '<button type="button" class="button" data-edition-reset>標準号に戻す</button>' : ""}</div>
      <p id="edition-import-status" role="status"></p>
    </form>`;
  } else if (kind === "papers-list") {
    const c = courses[course];
    const read = readPapers();
    title = `${c.label}（${read.length} / ${c.papers.length} 既読）`;
    body = `<div class="papers-list-head"><p>論文名クリックで原文を開けます。「カードに表示」でサイドバーに表示を切り替えられます。</p><button type="button" class="flat compact" data-papers-reset>既読をリセット</button></div>
    <ol class="papers-index">${c.papers.map((item, idx) => {
      const done = read.includes(item[4]);
      const resolved = resolvePaperUrl(item[4]);
      const customUrl = resolved !== item[4];
      return `<li class="${done ? "done" : ""}"><div class="paper-row-main"><span class="paper-num">${idx + 1}.</span><div><strong><a href="${html(resolved)}" target="_blank" rel="noopener noreferrer">${html(item[0])}</a></strong><small>${html(item[2])} · ${html(item[1])}${done ? " · 既読" : ""}${customUrl ? " · URL変更済" : ""}</small></div></div>
      <div class="paper-row-actions"><button type="button" class="flat compact" data-paper-jump="${html(item[4])}">カードに表示</button><button type="button" class="flat compact" data-paper-edit-url="${html(item[4])}">URL編集</button><button type="button" class="flat compact" data-paper-toggle="${html(item[4])}">${done ? "未読に戻す" : "既読"}</button></div></li>`;
    }).join("")}</ol>`;
  } else if (kind === "paper-edit-url") {
    const paper = findPaperByOriginalUrl(editingPaperUrl);
    if (!paper) return;
    const currentUrl = resolvePaperUrl(paper[4]);
    title = "論文URLの編集";
    body = `<p><strong>${html(paper[0])}</strong></p>
    <small>初期URL: ${html(paper[4])}</small>
    <p>ペイウォール回避用の無料PDFリンクなどに差し替えできます。空欄で保存すると初期URLに戻ります（既読状態は維持されます）。</p>
    <form id="paper-url-form" class="sheet">
      <label class="field">表示URL（http / https）<input type="url" id="paper-url-input" value="${html(currentUrl)}" placeholder="https://..."></label>
      <div class="edition-import-actions"><button type="submit" class="button primary">保存</button><button type="button" class="button" data-paper-url-reset>初期URLに戻す</button><button type="button" class="button" data-panel="papers-list">← 一覧へ戻る</button></div>
      <p id="paper-url-status" role="status"></p>
    </form>`;
  } else if (kind === "held") {
    title = "掲載条件外"; const { records, shown } = runSample(p);
    const hidden = records.filter(r => !shown.includes(r));
    body = hidden.length ? hidden.map(r => `<p><button type="button" class="link-btn" data-inspect="${html(r.record_id)}">${html(r.title)}</button><small>${r.verdict !== "verified" ? "根拠件数不足（保留）" : `スコア ${r.impact_score}（最低 ${p.display.threshold} 未満）`}</small></p>`).join("") : '<p class="empty">掲載条件外の記事はありません。</p>';
  } else {
    const r = findInspectRecord(kind, p);
    if (!r) return;
    title = r.title;
    const tabs = [["fact", "要点・検証"], ["why", "背景・概念"], ["impact", "分析・シナリオ"], ["watch", "追跡・保存"]];
    body = `<div class="dialog-tabs" role="tablist" aria-label="記事の詳細タブ">${tabs.map(([id, label]) => `<button type="button" role="tab" id="tab-${id}" aria-controls="panel-${id}" data-inspect-tab="${id}" aria-selected="${nextTab === id}" tabindex="${nextTab === id ? "0" : "-1"}">${label}</button>`).join("")}</div>${inspectTabBody(r, nextTab)}`;
  }
  if (isNew) {
    previousFocusEl = triggerBtn instanceof HTMLElement ? triggerBtn : null;
    previousFocusSelector = selectorForElement(triggerBtn);
  }
  activeInspectTab = nextTab;
  const prevScrollTop = preserveScroll ? (dialog.querySelector(".dialog-body")?.scrollTop || 0) : 0;
  dialogKind = kind;
  dialog.innerHTML = `<header><h2 id="reader-dialog-title" tabindex="-1">${html(title)}</h2><button type="button" aria-label="閉じる" data-close>×</button></header><div class="dialog-body">${body}</div>`;
  if (fetchArchive) {
    listArchiveEditions({ force: true }).then(rows => {
      archiveEditionsCache = rows;
      archiveLoading = false;
      if (dialog.open && dialogKind === "archive") {
        const bodyEl = dialog.querySelector(".dialog-body");
        if (bodyEl) bodyEl.innerHTML = archivePanelHtml();
      }
    }).catch(() => { archiveLoading = false; });
  }
  if (runSyncExport) {
    prepareSyncExport();
  }
  if (isNew) {
    dialog.showModal();
    const initialFocus = dialog.querySelector('[role="tab"][aria-selected="true"], input:not([type="hidden"]), textarea, #reader-dialog-title');
    initialFocus?.focus({ preventScroll: true });
  } else if (kindChanged || kind === "sync-import") {
    const initialFocus = dialog.querySelector('[role="tab"][aria-selected="true"], input:not([type="hidden"]), textarea, #reader-dialog-title');
    initialFocus?.focus({ preventScroll: true });
  } else if (preserveScroll) {
    const bodyEl = dialog.querySelector(".dialog-body");
    if (bodyEl) bodyEl.scrollTop = prevScrollTop;
  }
}

function navigateReaderPage(nextIndex, { focusSelector = "" } = {}) {
  const { shown } = readerRecords(current());
  const pages = Math.max(1, Math.ceil(shown.length / pageSize()));
  if (pages <= 1) return false;
  const clamped = Math.max(0, Math.min(pages - 1, nextIndex));
  if (clamped === readerPage) return false;
  readerPage = clamped;
  openTerm = null;
  updateReaderCardArea(focusSelector);
  announce(`${readerPage + 1} / ${pages} 件目を表示しました。`);
  return true;
}

function handleStoryFeedback(docId, kind) {
  const doc = documents.find(d => d.id === docId);
  if (!doc) return;
  interestWeights = applyFeedback(interestWeights, doc, kind);
  persistInterestWeights();
  feedbackDirty = true;
  const active = interestWeights.feedback[docId] || null;
  const card = document.querySelector(`.news-card[data-card-id="${CSS.escape(docId)}"]`);
  if (card) {
    card.classList.toggle("is-dismissed", active === "dismiss");
    for (const btn of card.querySelectorAll("[data-feedback]")) {
      const match = btn.dataset.feedback === active;
      btn.classList.toggle("active", match);
      btn.setAttribute("aria-pressed", String(match));
    }
  }
  const activeDot = document.querySelector(".pager .page-dot.active");
  if (activeDot) {
    const nextDotState = pagerDotState(docId, { feedbackMap: interestWeights.feedback, readSet: readStoriesSet });
    const desc = dotStateLabel(nextDotState);
    activeDot.dataset.dotState = nextDotState;
    activeDot.setAttribute("aria-label", `${readerPage + 1}件目${desc}`);
    activeDot.title = `${readerPage + 1}件目${desc}`;
  }
  if (!document.querySelector("[data-apply-rerank]")) {
    const rankBtn = document.querySelector('[data-panel="ranking"]');
    rankBtn?.insertAdjacentHTML("afterend", '<button type="button" class="rerank-btn" data-apply-rerank>並び順を更新</button>');
  }
  announce(active === "useful" ? "「有益」として記録しました（次回並び替えに反映）。" : active === "dismiss" ? "「不要」として記録しました（もう一度押すと取消）。" : "フィードバックを取り消しました。", true);
}

function formatSaveMessage(baseMsg, exportRes) {
  if (!exportRes || exportRes.mode === "disabled" || exportRes.mode === "unsupported") return baseMsg;
  if (exportRes.mode === "fs") return `${baseMsg}（Obsidian「${exportRes.folder}」へ自動書き出し済み）`;
  if (exportRes.mode === "skipped") return `${baseMsg}（Obsidianに同名ファイルがあるため上書きスキップ）`;
  if (exportRes.mode === "unlinked") return `${baseMsg}（設定でObsidianフォルダを1度選ぶと自動書き出しできます）`;
  if (exportRes.mode === "denied") return `${baseMsg}（Obsidianフォルダの書き込み権限が未許可のため自動書き出しをスキップしました）`;
  if (exportRes.mode === "error") return `${baseMsg}（Obsidian自動書き出しに失敗しました）`;
  return baseMsg;
}

async function saveStoryById(docId, btnEl) {
  const doc = documents.find(d => d.id === docId);
  if (!doc) return;
  const target = btnEl || document.querySelector(`[data-save-story="${CSS.escape(docId)}"]`);
  if (isSavedStory(doc.url)) {
    if (target) { target.textContent = "保存済み"; target.disabled = true; }
    announce("すでに資料庫へ登録済みです。", true);
    return;
  }
  try {
    const item = { title: doc.title, url: doc.url, claim: doc.claim, original: current().store.snapshot ? doc.excerpt : "", analysis: doc.claim, kind: doc.publisher, publishedAt: doc.publishedAt, memo: [topics[doc.topics[0]], ...(doc.tags || [])].filter(Boolean).join(" | ") };
    const saved = await addItem(item);
    if (item.url) savedUrls.add(reviewKey(item.url));
    savedItemsCache = [saved, ...savedItemsCache.filter(i => i.id !== saved.id)];
    if (target) { target.textContent = "保存済み"; target.disabled = true; }
    const exportRes = await tryAutoExportToObsidian(saved, { allowPrompt: true });
    announce(formatSaveMessage("資料庫へ保存しました。", exportRes), true);
  } catch (err) {
    if (err.name === "ConstraintError") {
      if (doc?.url) savedUrls.add(reviewKey(doc.url));
      if (target) { target.textContent = "保存済み"; target.disabled = true; }
      announce("すでに資料庫へ登録済みです。", true);
    } else {
      if (target) target.textContent = "保存できませんでした";
      announce("保存できませんでした。", true);
    }
  }
}

function switchTopic(topic, focusSelector = `[data-topic="${topic}"]`) {
  const c = current().collect;
  if (c.topic === topic) return;
  subfield = ""; openTerm = null;
  readerPage = readerPageByTopic[topic] || 0;
  c.topic = topic;
  const savedTopicSources = c.sourcesByTopic?.[topic];
  c.sources = Array.isArray(savedTopicSources) && savedTopicSources.length
    ? [...savedTopicSources]
    : [...new Set(routes(topic).map(row => row[2]))];
  invalidateSessionOrder();
  persist();
  render(focusSelector);
}

function activateSearchResult(item) {
  if (!item) return;
  previousFocusEl = null;
  previousFocusSelector = "";
  if (item.type === "command") {
    if (item.id.startsWith("cmd:theme:")) {
      const nextTheme = item.id.slice("cmd:theme:".length);
      applyTheme(nextTheme, true);
      dialog.close();
      if (view === "design") render();
      const label = THEMES.find(t => t.id === nextTheme)?.label || nextTheme;
      announce(`表示テーマを「${label}」に切り替えました。`, true);
      return;
    }
    if (item.id === "cmd:sync") { showPanel("sync"); return; }
    if (item.id === "cmd:archive") { showPanel("archive"); return; }
    if (item.id === "cmd:reminders") { showPanel("reminders"); return; }
    if (item.id === "cmd:shortcuts") { showPanel("shortcuts"); return; }
    if (item.id.startsWith("cmd:view:")) {
      dialog.close();
      goTo(item.id.slice("cmd:view:".length));
      return;
    }
    dialog.close();
    return;
  }
  if (item.type === "note") {
    dialog.close();
    view = "notes";
    render("#main h1", { keepNoteId: item.id });
    return;
  }
  if (item.type === "paper") {
    course = item.courseKey;
    selectedPaperUrl = item.paperUrl;
    try { localStorage.setItem("folio:course", course); } catch {}
    dialog.close();
    view = "run";
    render("#paper-next");
    announce(`論文「${item.title}」を表示しました。`, true);
    return;
  }
  if (item.type === "story" || item.type === "term") {
    const c = current().collect;
    if (c.topic !== item.topic) {
      c.topic = item.topic;
      const savedTopicSources = c.sourcesByTopic?.[item.topic];
      c.sources = Array.isArray(savedTopicSources) && savedTopicSources.length
        ? [...savedTopicSources]
        : [...new Set(routes(item.topic).map(row => row[2]))];
      persist();
    }
    subfield = "";
    invalidateSessionOrder();
    const { shown } = readerRecords(current());
    const idx = shown.findIndex(r => r.record_id === item.id);
    if (idx < 0) {
      showPanel(item.id, null, { tab: item.type === "term" ? "why" : "fact" });
      announce("現在の表示条件外の記事のため詳細モーダルで開きました。", true);
      return;
    }
    readerPage = idx;
    openTerm = item.type === "term" ? { docId: item.id, index: item.termIdx } : null;
    dialog.close();
    view = "run";
    render(item.type === "term" ? `[data-term-doc="${CSS.escape(item.id)}"][data-term-idx="${item.termIdx}"]` : ".news-card h2 button");
    return;
  }
}

function updateSearchActiveInPlace() {
  const input = dialog.querySelector("#search-palette-input");
  const buttons = dialog.querySelectorAll("[data-search-idx]");
  for (const btn of buttons) {
    const on = Number(btn.dataset.searchIdx) === searchActiveIdx;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-selected", String(on));
    if (on) btn.scrollIntoView({ block: "nearest" });
  }
  if (input) {
    if (searchResultsCache.length) input.setAttribute("aria-activedescendant", `search-opt-${searchActiveIdx}`);
    else input.removeAttribute("aria-activedescendant");
  }
}

dialog.addEventListener("close", () => {
  if (dialogKind === "sync-import") pendingSync = null;
  syncExportSeq += 1;
  dialogKind = "";
  if (previousFocusEl?.isConnected) previousFocusEl.focus({ preventScroll: true });
  else if (previousFocusSelector) document.querySelector(previousFocusSelector)?.focus({ preventScroll: true });
  previousFocusEl = null;
  previousFocusSelector = "";
});
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("input", event => {
  if (event.target.id === "watch-memo" && event.target.dataset.draftDoc) {
    watchMemoDrafts.set(event.target.dataset.draftDoc, event.target.value);
    return;
  }
  if (event.target.id === "search-palette-input") {
    searchQuery = event.target.value;
    searchActiveIdx = 0;
    const box = dialog.querySelector("#search-palette-results");
    if (box) box.innerHTML = renderSearchResultsHtml(searchQuery);
    updateSearchActiveInPlace();
  }
});
dialog.addEventListener("keydown", event => {
  if (event.isComposing || event.keyCode === 229) return;
  if (dialogKind === "search") {
    if (event.key === "ArrowDown" && searchResultsCache.length) {
      event.preventDefault();
      searchActiveIdx = (searchActiveIdx + 1) % searchResultsCache.length;
      updateSearchActiveInPlace();
      return;
    }
    if (event.key === "ArrowUp" && searchResultsCache.length) {
      event.preventDefault();
      searchActiveIdx = (searchActiveIdx - 1 + searchResultsCache.length) % searchResultsCache.length;
      updateSearchActiveInPlace();
      return;
    }
    if (event.key === "Enter" && event.target.id === "search-palette-input" && searchResultsCache[searchActiveIdx]) {
      event.preventDefault();
      activateSearchResult(searchResultsCache[searchActiveIdx]);
      return;
    }
    return;
  }
  const tab = event.target.closest('[role="tab"]');
  if (tab) {
    const tabs = [...dialog.querySelectorAll('[role="tab"]')];
    const idx = tabs.indexOf(tab);
    let nextIdx = -1;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = tabs.length - 1;
    if (nextIdx >= 0) {
      event.preventDefault();
      activeInspectTab = tabs[nextIdx].dataset.inspectTab;
      showPanel(dialogKind);
      dialog.querySelector(`[data-inspect-tab="${activeInspectTab}"]`)?.focus();
      return;
    }
  }
  // 1-4 quick tab switch inside article detail modal (works even while focused on [role="tab"])
  if (!event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey && !event.target.closest("input, textarea, select")) {
    const tabMap = { "1": "fact", "2": "why", "3": "impact", "4": "watch" };
    if (tabMap[event.key] && dialog.querySelector('[role="tab"]')) {
      event.preventDefault();
      activeInspectTab = tabMap[event.key];
      showPanel(dialogKind);
      dialog.querySelector(`[data-inspect-tab="${activeInspectTab}"]`)?.focus();
    }
  }
});

document.addEventListener("click", async event => {
  // Close open term popover in place without detaching live card controls
  if (openTerm && !event.target.closest(".term-chip, .term-popover")) {
    openTerm = null;
    document.querySelectorAll(".news-card .term-popover").forEach(el => el.remove());
    document.querySelectorAll(".news-card .term-chip.active").forEach(el => {
      el.classList.remove("active");
      el.setAttribute("aria-expanded", "false");
    });
  }
  const b = event.target.closest("[data-panel],[data-inspect],[data-close],[data-page],[data-page-to],[data-term-doc],[data-inspect-tab],[data-save-watch],[data-edition-reset],[data-paper-jump],[data-paper-toggle],[data-papers-reset],[data-paper-edit-url],[data-paper-url-reset],[data-feedback],[data-reset-feedback],[data-apply-rerank],[data-set-theme],[data-watch-remind],[data-watch-unremind],[data-rem-complete],[data-rem-snooze],[data-rem-remove],[data-rem-open],[data-copy-en-prompt],[data-archive-load],[data-archive-latest],[data-search-idx],[data-copy-sync-url],[data-apply-sync]");
  if (!b) return;
  if (b.hasAttribute("data-close")) { dialog.close(); return; }
  if (b.hasAttribute("data-copy-sync-url")) {
    if (!syncState.url) return;
    try {
      await copyText(syncState.url);
      announce("同期URLをクリップボードにコピーしました。", true);
    } catch {
      announce("同期URLをコピーできませんでした。", true);
    }
    return;
  }
  if (b.hasAttribute("data-apply-sync")) {
    await applyPendingSync();
    return;
  }
  if (b.dataset.searchIdx !== undefined) {
    activateSearchResult(searchResultsCache[Number(b.dataset.searchIdx)]);
    return;
  }
  if (b.dataset.setTheme) {
    applyTheme(b.dataset.setTheme, true);
    for (const card of document.querySelectorAll("[data-set-theme]")) {
      const on = card.dataset.setTheme === themePref;
      card.classList.toggle("active", on);
      card.setAttribute("aria-pressed", String(on));
    }
    const label = THEMES.find(t => t.id === themePref)?.label || themePref;
    announce(`表示テーマを「${label}」に切り替えました。`, true);
    return;
  }
  if (b.dataset.copyEnPrompt) {
    const doc = documents.find(d => d.id === b.dataset.copyEnPrompt);
    if (!doc) return;
    try {
      await copyText(buildEnglishReadingCoachPrompt(doc));
      announce("英語の自力読解コーチ用プロンプトをコピーしました。", true);
    } catch {
      announce("クリップボードへコピーできませんでした。", true);
    }
    return;
  }
  if (b.dataset.watchRemind) {
    const doc = documents.find(d => d.id === b.dataset.watchRemind);
    if (!doc) return;
    const days = Number(b.dataset.watchDays) || 7;
    const checked = getWatchChecks(doc.id);
    const allMetrics = Array.isArray(doc.watch_metrics) ? doc.watch_metrics : [];
    const pickedMetrics = checked.length ? allMetrics.filter((_, i) => checked.includes(i)) : allMetrics;
    const note = dialog.querySelector("#watch-memo")?.value.trim() || watchMemoDrafts.get(doc.id) || "";
    const today = jstDate();
    watchReminders = upsertWatchReminder(watchReminders, {
      docId: doc.id,
      title: doc.title,
      url: doc.url,
      publisher: doc.publisher,
      topic: doc.topics?.[0] || "tech",
      metrics: pickedMetrics,
      note,
      days,
    }, today);
    persistWatchReminders();
    updateReminderButton();
    showPanel(dialogKind, null, { preserveScroll: true });
    const presetLabel = WATCH_PRESETS.find(p => p.days === days)?.label || `${days}日後`;
    const scheduled = watchReminders.find(item => item.docId === doc.id && item.status === "active");
    announce(`${scheduled?.dueDate || ""}（${presetLabel}）にふりかえりを予約しました。`, true);
    return;
  }
  if (b.dataset.watchUnremind) {
    watchReminders = removeWatchReminder(watchReminders, b.dataset.watchUnremind);
    persistWatchReminders();
    updateReminderButton();
    showPanel(dialogKind, null, { preserveScroll: true });
    announce("ふりかえり予約を解除しました。", true);
    return;
  }
  if (b.dataset.remComplete) {
    watchReminders = completeWatchReminder(watchReminders, b.dataset.remComplete, jstDate());
    persistWatchReminders();
    updateReminderButton();
    showPanel("reminders", null, { preserveScroll: true });
    announce("ふりかえりを完了にしました。", true);
    return;
  }
  if (b.dataset.remSnooze) {
    const days = Number(b.dataset.snoozeDays) || 3;
    watchReminders = snoozeWatchReminder(watchReminders, b.dataset.remSnooze, days, jstDate());
    persistWatchReminders();
    updateReminderButton();
    showPanel("reminders", null, { preserveScroll: true });
    announce(`ふりかえりを +${days}日 延期しました。`, true);
    return;
  }
  if (b.dataset.remRemove) {
    watchReminders = removeWatchReminder(watchReminders, b.dataset.remRemove);
    persistWatchReminders();
    updateReminderButton();
    showPanel("reminders", null, { preserveScroll: true });
    announce("ふりかえり項目を削除しました。", true);
    return;
  }
  if (b.dataset.remOpen) {
    const doc = documents.find(d => d.id === b.dataset.remOpen);
    if (!doc) return;
    showPanel(doc.id, b, { tab: "watch" });
    return;
  }
  if (b.dataset.archiveLoad) {
    try {
      const loaded = await loadArchiveEdition(b.dataset.archiveLoad);
      invalidateSessionOrder();
      clearReaderPageByTopic();
      openTerm = null; readerPage = 0; view = "run";
      previousFocusEl = null; previousFocusSelector = "";
      dialog.close(); render("#main h1");
      announce(`${loaded.issueDate.replaceAll("-", ".")} 号へ切り替えました。`, true);
    } catch (err) {
      announce(err.message || "過去号を読み込めませんでした。", true);
    }
    return;
  }
  if (b.hasAttribute("data-archive-latest")) {
    await resetEdition();
    invalidateSessionOrder();
    clearReaderPageByTopic();
    openTerm = null; readerPage = 0; view = "run";
    previousFocusEl = null; previousFocusSelector = "";
    if (dialog.open) dialog.close();
    render("#main h1");
    announce("最新号へ戻しました。", true);
    return;
  }
  if (b.dataset.page) {
    const delta = Number(b.dataset.page);
    readerPage = Math.max(0, readerPage + delta);
    openTerm = null;
    updateReaderCardArea();
    const sameBtn = document.querySelector(`[data-page="${delta}"]:not(:disabled)`);
    (sameBtn || document.querySelector(`[data-page-to="${readerPage}"]`))?.focus({ preventScroll: true });
    announce(`${readerPage + 1} 件目を表示しました。`);
    return;
  }
  if (b.dataset.pageTo !== undefined) {
    readerPage = Number(b.dataset.pageTo);
    openTerm = null;
    updateReaderCardArea(`[data-page-to="${readerPage}"]`);
    announce(`${readerPage + 1} 件目を表示しました。`);
    return;
  }
  if (b.hasAttribute("data-apply-rerank")) {
    invalidateSessionOrder();
    readerPage = 0;
    openTerm = null;
    render(".news-card h2 button");
    announce("フィードバックを反映して並び順を更新しました。", true);
    return;
  }
  if (b.dataset.feedback) {
    handleStoryFeedback(b.dataset.feedbackDoc, b.dataset.feedback);
    return;
  }
  if (b.hasAttribute("data-reset-feedback")) {
    if (b.dataset.confirm !== "1") {
      b.dataset.confirm = "1";
      b.textContent = "もう一度押すとリセット確定";
      return;
    }
    interestWeights = emptyInterestWeights();
    persistInterestWeights();
    invalidateSessionOrder();
    dialog.close(); readerPage = 0; render();
    announce("関心の学習履歴をリセットしました。", true);
    return;
  }
  if (b.dataset.termDoc) {
    const docId = b.dataset.termDoc, idx = Number(b.dataset.termIdx);
    const wasOpen = openTerm && openTerm.docId === docId && openTerm.index === idx;
    openTerm = wasOpen ? null : { docId, index: idx };
    updateReaderCardArea(`[data-term-doc="${CSS.escape(docId)}"][data-term-idx="${idx}"]`);
    return;
  }
  if (b.dataset.inspectTab) {
    activeInspectTab = b.dataset.inspectTab;
    showPanel(dialogKind);
    dialog.querySelector(`[data-inspect-tab="${activeInspectTab}"]`)?.focus();
    return;
  }
  if (b.dataset.saveWatch) {
    const doc = documents.find(d => d.id === b.dataset.saveWatch);
    if (!doc) return;
    const checked = getWatchChecks(doc.id);
    const watchMetrics = (doc.watch_metrics || []).filter((_, i) => checked.includes(i));
    const note = dialog.querySelector("#watch-memo")?.value.trim() || "";
    const memoParts = [topics[doc.topics[0]], ...(doc.tags || []), note, watchMetrics.length ? "追跡指標: " + watchMetrics.join(" / ") : ""].filter(Boolean);
    const status = dialog.querySelector("#watch-save-status");
    try {
      const { item: savedWatchItem, updated } = await upsertItemMemo({ title: doc.title, url: doc.url, claim: doc.claim, original: current().store.snapshot ? doc.excerpt : "", analysis: doc.claim, kind: doc.publisher, publishedAt: doc.publishedAt, memo: memoParts.join(" | ") });
      savedUrls.add(reviewKey(doc.url));
      if (savedWatchItem) savedItemsCache = [savedWatchItem, ...savedItemsCache.filter(i => i.id !== savedWatchItem.id)];
      watchMemoDrafts.delete(doc.id);
      b.textContent = updated ? "資料庫のメモを更新済み" : "資料庫に保存済み";
      const exportRes = savedWatchItem ? await tryAutoExportToObsidian(savedWatchItem, { allowPrompt: true }) : null;
      const msg = formatSaveMessage(updated ? "既存の資料庫アイテムにメモを追記しました。" : "追跡指標付きで資料庫へ保存しました。", exportRes);
      if (status) status.textContent = msg;
      updateReaderCardArea();
      announce(msg, true);
    } catch {
      if (status) status.textContent = "保存できませんでした。";
    }
    return;
  }
  if (b.hasAttribute("data-edition-reset")) {
    await resetEdition();
    invalidateSessionOrder();
    clearReaderPageByTopic();
    openTerm = null; readerPage = 0;
    dialog.close(); render();
    announce("標準号に戻しました。", true);
    return;
  }
  if (b.dataset.paperJump) {
    selectedPaperUrl = b.dataset.paperJump;
    previousFocusEl = null;
    previousFocusSelector = "";
    dialog.close(); updatePaperCardOnly("#paper-next");
    announce("選択した論文をカードに表示しました。", true);
    return;
  }
  if (b.dataset.paperEditUrl) {
    editingPaperUrl = b.dataset.paperEditUrl;
    showPanel("paper-edit-url", b);
    return;
  }
  if (b.hasAttribute("data-paper-url-reset")) {
    try {
      setPaperUrlOverride(editingPaperUrl, "");
      dialog.close(); updatePaperCardOnly();
      announce("論文URLを初期URLに戻しました。", true);
    } catch {
      announce("論文URLをリセットできませんでした。", true);
    }
    return;
  }
  if (b.dataset.paperToggle) {
    const url = b.dataset.paperToggle;
    const isRead = localStorage.getItem("folio:read:" + url) === "1";
    try {
      if (isRead) localStorage.removeItem("folio:read:" + url);
      else localStorage.setItem("folio:read:" + url, "1");
    } catch { announce("既読状態を更新できませんでした。", true); return; }
    showPanel("papers-list", null, { preserveScroll: true });
    dialog.querySelector(`[data-paper-toggle="${CSS.escape(url)}"]`)?.focus({ preventScroll: true });
    updatePaperCardOnly();
    announce(isRead ? "未読に戻しました。" : "既読にしました。");
    return;
  }
  if (b.hasAttribute("data-papers-reset")) {
    if (b.dataset.confirm !== "1") {
      b.dataset.confirm = "1";
      b.textContent = "もう一度押してリセット";
      return;
    }
    try { for (const p of courses[course].papers) localStorage.removeItem("folio:read:" + p[4]); }
    catch { announce("既読状態をリセットできませんでした。", true); return; }
    selectedPaperUrl = "";
    showPanel("papers-list", null, { preserveScroll: true });
    updatePaperCardOnly();
    announce("このコースの既読をリセットしました。", true);
    return;
  }
  showPanel(b.dataset.panel || b.dataset.inspect, b);
});

document.addEventListener("change", async event => {
  if (event.target.id === "subfield") {
    subfield = event.target.value;
    invalidateSessionOrder();
    readerPage = 0;
    openTerm = null;
    updateReaderCardArea("#subfield");
    return;
  }
  if (event.target.id === "obsidian-auto-export") {
    const on = setObsidianAutoExport(event.target.checked);
    if (on) {
      const linked = await getLinkedFolderName();
      announce(linked
        ? `資料庫保存時の Obsidian 自動書き出しを ON にしました（連携先: ${linked}・重複時はスキップ）。`
        : "Obsidian 自動書き出しを ON にしました。まだフォルダが未連携のため、「Obsidianフォルダ設定」から書き出し先を選択してください。", true);
    } else {
      announce("Obsidian 自動書き出しを OFF にしました。", true);
    }
    return;
  }
  if (event.target.matches("[data-watch-idx]")) {
    const box = event.target.closest("[data-watch-doc]");
    if (!box) return;
    const indices = [...box.querySelectorAll("[data-watch-idx]:checked")].map(el => Number(el.dataset.watchIdx));
    saveWatchChecks(box.dataset.watchDoc, indices);
  }
});

dialog.addEventListener("submit", async event => {
  if (event.target.id === "sync-manual-form") {
    event.preventDefault();
    const input = dialog.querySelector("#sync-manual-input");
    const errEl = dialog.querySelector("#sync-manual-error");
    if (errEl) errEl.textContent = "";
    try {
      const syncMod = await import("./sync.mjs");
      const payload = await syncMod.decodeSyncToken(input?.value || "");
      pendingSync = { payload, summary: syncMod.summarizeSyncPayload(payload) };
      showPanel("sync-import");
    } catch (err) {
      if (errEl) errEl.textContent = err.message || "同期データを読み込めませんでした。";
    }
    return;
  }
  if (event.target.id === "interest-form") {
    event.preventDefault(); const weights = [...new FormData(event.target).values()].map(Number);
    if (!weights.some(Boolean)) { event.target.querySelector("[role=status]").textContent = "1つ以上の重みを設定してください。"; return; }
    current().display.interests = weights; persist();
    invalidateSessionOrder();
    dialog.close(); readerPage = 0; updateReaderCardArea();
    announce("関心・影響度の重みを適用しました。", true);
    return;
  }
  if (event.target.id === "paper-url-form") {
    event.preventDefault();
    const input = dialog.querySelector("#paper-url-input");
    const status = dialog.querySelector("#paper-url-status");
    try {
      setPaperUrlOverride(editingPaperUrl, input.value);
      dialog.close(); updatePaperCardOnly();
      announce(input.value.trim() ? "論文URLを更新しました。" : "論文URLを初期URLに戻しました。", true);
    } catch (err) {
      if (status) status.textContent = err.message || "URLの形式が正しくありません。";
    }
    return;
  }
  if (event.target.id === "edition-import-form") {
    event.preventDefault();
    const status = dialog.querySelector("#edition-import-status");
    const fileInput = dialog.querySelector("#edition-file");
    const textInput = dialog.querySelector("#edition-text");
    try {
      let raw = textInput.value.trim();
      if (fileInput.files.length) raw = await fileInput.files[0].text();
      if (!raw) throw Error("JSONファイルを選択するか、テキストを貼り付けてください。");
      const data = JSON.parse(raw);
      setEdition(data, true);
      invalidateSessionOrder();
      clearReaderPageByTopic();
      openTerm = null; readerPage = 0;
      dialog.close(); render();
      announce(`ブリーフィング（${data.issueDate}）を読み込みました。`, true);
    } catch (err) {
      const msg = err instanceof SyntaxError ? "JSONの構文エラーです。" : (err.message || "ブリーフィングJSONを読み込めませんでした。");
      if (status) status.textContent = msg;
      announce(msg);
    }
  }
});

document.addEventListener("keydown", event => {
  if (event.isComposing || event.keyCode === 229) return;
  // Global Ctrl+K / Cmd+K opens or closes 0ms search palette (ignore Ctrl+Shift+K)
  if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (dialog.open && dialogKind === "search") dialog.close();
    else showPanel("search", document.activeElement);
    return;
  }
  if (event.key === "Escape" && openTerm && !dialog.open) {
    const { docId, index } = openTerm;
    openTerm = null;
    updateReaderCardArea(`[data-term-doc="${CSS.escape(docId)}"][data-term-idx="${index}"]`);
    return;
  }
  if (event.target.closest("input, textarea, select, [contenteditable]")) return;
  if (dialog.open) {
    if (event.key === "?" && dialogKind === "shortcuts") {
      event.preventDefault();
      dialog.close();
    }
    return;
  }
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.key === "?") {
    event.preventDefault();
    showPanel("shortcuts", document.activeElement);
    return;
  }
  if (event.shiftKey) return;
  if (event.key === "/") {
    event.preventDefault();
    showPanel("search", document.activeElement);
    return;
  }
  if (view !== "run") return;

  const { shown } = readerRecords(current());
  const activeRec = shown[readerPage];
  const key = event.key;
  const focusInList = Boolean(document.activeElement?.closest(".news-list"));

  if (key === "ArrowRight" || key === "j") {
    event.preventDefault();
    navigateReaderPage(readerPage + 1, { focusSelector: focusInList ? ".news-card h2 button" : "" });
    return;
  }
  if (key === "ArrowLeft" || key === "k") {
    event.preventDefault();
    navigateReaderPage(readerPage - 1, { focusSelector: focusInList ? ".news-card h2 button" : "" });
    return;
  }
  if (/^[0-9]$/.test(key)) {
    const targetIdx = key === "0" ? 9 : Number(key) - 1;
    if (targetIdx < shown.length) {
      event.preventDefault();
      navigateReaderPage(targetIdx, { focusSelector: focusInList ? ".news-card h2 button" : "" });
    }
    return;
  }
  if (key === "t") {
    event.preventDefault();
    const topicKeys = Object.keys(topics);
    const curIdx = topicKeys.indexOf(current().collect.topic);
    const nextTopic = topicKeys[(curIdx + 1) % topicKeys.length];
    switchTopic(nextTopic, "");
    (document.querySelector(".news-card h2 button") || document.querySelector(`[data-topic="${nextTopic}"]`))?.focus({ preventScroll: true });
    announce(`${topics[nextTopic]} に切り替えました。`);
    return;
  }
  if (!activeRec) return;
  if (key === "u") {
    event.preventDefault();
    handleStoryFeedback(activeRec.record_id, "useful");
    return;
  }
  if (key === "d") {
    event.preventDefault();
    handleStoryFeedback(activeRec.record_id, "dismiss");
    return;
  }
  if (key === "s") {
    event.preventDefault();
    saveStoryById(activeRec.record_id);
    return;
  }
  if (key === "o") {
    event.preventDefault();
    try {
      const safeHref = normalizeURL(activeRec.document.url);
      if (safeHref) window.open(safeHref, "_blank", "noopener,noreferrer");
    } catch {}
    return;
  }
  if (key === "i" || (key === "Enter" && !event.target.closest("button, a, summary"))) {
    event.preventDefault();
    showPanel(activeRec.record_id, document.querySelector(`.news-card [data-inspect="${CSS.escape(activeRec.record_id)}"]`));
  }
});

// Mobile one-hand horizontal card swipe (axis-locked, pinch-safe, edge-guarded 24px)
let swipeState = null;
const prefersReducedMotion = typeof window !== "undefined" && typeof window.matchMedia === "function"
  ? window.matchMedia("(prefers-reduced-motion: reduce)")
  : null;
function resetSwipeState() {
  if (!swipeState) return;
  swipeState.card.style.transform = "";
  swipeState.card.style.transition = "";
  swipeState = null;
}
main.addEventListener("touchstart", event => {
  if (event.touches.length !== 1) { resetSwipeState(); return; }
  if (view !== "run" || dialog.open) return;
  if (event.target.closest(".term-chips, .card-tags, .term-popover, input, textarea, select")) return;
  const card = event.target.closest(".news-card");
  if (!card) return;
  const touch = event.touches[0];
  if (touch.clientX < 24 || touch.clientX > window.innerWidth - 24) return;
  swipeState = { touchId: touch.identifier, startX: touch.clientX, startY: touch.clientY, startT: Date.now(), axis: null, card };
}, { passive: true });
main.addEventListener("touchmove", event => {
  if (!swipeState) return;
  if (event.touches.length !== 1 || view !== "run" || dialog.open || !swipeState.card.isConnected) {
    resetSwipeState();
    return;
  }
  const touch = [...event.touches].find(t => t.identifier === swipeState.touchId);
  if (!touch) { resetSwipeState(); return; }
  const dx = touch.clientX - swipeState.startX;
  const dy = touch.clientY - swipeState.startY;
  if (!swipeState.axis) {
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
    if (Math.abs(dx) > Math.abs(dy) * 1.35) swipeState.axis = "x";
    else { resetSwipeState(); return; }
  }
  if (swipeState.axis === "x" && !prefersReducedMotion?.matches) {
    const offset = Math.max(-28, Math.min(28, dx * 0.28));
    swipeState.card.style.transition = "none";
    swipeState.card.style.transform = `translateX(${offset}px)`;
  }
}, { passive: true });
function endCardSwipe(event, cancelled = false) {
  if (!swipeState) return;
  const snap = swipeState;
  resetSwipeState();
  if (cancelled || event.touches?.length > 0 || !snap.card.isConnected || view !== "run" || dialog.open || snap.axis === "y") return;
  const touch = [...(event.changedTouches || [])].find(t => t.identifier === snap.touchId);
  if (!touch) return;
  const dir = classifyCardSwipe({
    dx: touch.clientX - snap.startX,
    dy: touch.clientY - snap.startY,
    dt: Date.now() - snap.startT,
    startX: snap.startX,
    viewportWidth: window.innerWidth,
  });
  if (dir === "next") navigateReaderPage(readerPage + 1);
  else if (dir === "prev") navigateReaderPage(readerPage - 1);
}
main.addEventListener("touchend", event => endCardSwipe(event, false), { passive: true });
main.addEventListener("touchcancel", event => endCardSwipe(event, true), { passive: true });

function guideView() {
  return `<div class="page-head"><h1 tabindex="-1">使い方と設計</h1></div><section class="guide panel">
  <h2>読む・保存する・検証する</h2>
  <p>「注目トピック」は AI・開発／経済・経営／世界・政策 の3分野（1記事＝1主所属・横断タグ付き）で構成されます。記事は1枚固定カードで横移動でき、ボタン位置が変わらないためストレスなく10本を処理できます。記事の「有益」「不要」で関心を学習し、関心上位7割と未知の重要記事（探索枠）3割を組み合わせて表示します。</p>
  <p>「資料庫」には一般資料・PDF・画像に加えて X 投稿を専用フォームから登録できます。登録した資料はワンクリックで Deep Research 向けの検証用プロンプトをコピーでき、検証後は YAML フロントマター付き Markdown として Obsidian の Inbox へ書き出せます。</p>

  <h2>キーボード操作（マウス併用100%対応）</h2>
  <p>すべてのマウスクリック・タップ操作を残したまま、キーボードだけで30秒高速閲覧ができます。画面上部の <code>?</code> ボタンまたは <kbd>?</kbd> キーでいつでもこの一覧を呼び出せます。</p>
  ${shortcutsTableHtml()}

  <h2>便利機能の使い方</h2>
  <div class="table-scroll"><table><tbody>
    <tr><th>Watch 指標のふりかえり</th><td>記事の「詳細・分析」→「追跡・保存」タブで <strong>3日後 / 1週間後 / 1か月後</strong> を1タップ予約できます。期日が来ると右カラムの「ふりかえり」ボタンが強調され、完了・+3日/+1週間延期・原文再確認ができます。</td></tr>
    <tr><th>0ms 横断検索パレット</th><td>どの画面からでも <kbd>Ctrl+K</kbd>（Macは <kbd>Cmd+K</kbd>）または <kbd>/</kbd>（または右上の検索アイコン）で開きます。今日の記事・専門用語・資料庫の過去メモ・必読論文・テーマ切替まで1文字目から遅延ゼロで検索・移動できます。</td></tr>
    <tr><th>スマホ片手スワイプ</th><td>記事カードを左右にスワイプすると次・前の記事へ移動します（画面端24pxはOSの戻るジェスチャー誤爆を防ぐため除外し、縦スクロールはネイティブのまま維持しています）。</td></tr>
    <tr><th>ページャー進捗ドット</th><td>番号ボタン（1〜10）の下端に極小ドットで進捗を静かに表示します（緑＝有益／紅＝不要／淡紫＝既読／なし＝未読）。途中で閉じても再開地点が一目でわかります。</td></tr>
    <tr><th>過去号（バックナンバー）</th><td>「注目トピック」横の発行日（例：<code>2026.12.03 ▾</code>）をクリックすると、最大14日分の過去アーカイブから好きな日の朝刊へ切り替えられます。</td></tr>
    <tr><th>英語一次ソース自力読解</th><td>FRB・SEC・arXiv・海外公式ブログ等の英語一次資料では、「詳細・分析」→「要点・検証」タブに専用アシストが表示されます。全文丸投げ訳ではなく、スラッシュ分解・頻出語彙・難構文・自力ミニクイズの5段階で英語のまま読む力を養うプロンプトをコピーでき、Google翻訳の対照表示も開けます。</td></tr>
    <tr><th>表示テーマ切替</th><td>「設定」画面または <kbd>Ctrl+K</kbd> 検索から、<strong>OS連動・ライト・ダーク・紙セピア</strong> をCSS変数だけで瞬時に切り替えられます（JS負荷ゼロ）。</td></tr>
    <tr><th>URL / QR 端末間同期</th><td>「設定」画面または <kbd>Ctrl+K</kbd> 検索から、設定・関心重み・Watch予定・既読履歴を圧縮した同期URLとQRコードを生成できます。<code>#sync=</code> 以降はサーバーへ一切送信されず、PC⇄スマホ間でアカウント不要の安全マージ同期ができます。</td></tr>
    <tr><th>スマホ共有シート1秒クリップ</th><td>Folio をホーム画面へ追加（PWAインストール）すると、Chrome や X の「共有」メニューから記事や投稿を直接 Folio の資料庫へ1タップ取り込みできます（画面のボタンは増えません）。</td></tr>
    <tr><th>Obsidian 1クリック自動書き出し</th><td>「設定」で「Obsidianフォルダ設定」を1度紐づけて自動書き出しを ON にすると、記事の「＋ 資料庫へ」（または <kbd>s</kbd> キー）1クリックで連携フォルダへ重複スキップ付きで自動保存されます。</td></tr>
  </tbody></table></div>

  <h2>4層の責務とデータ</h2>${layers.map(l => `<details><summary>${l.name}</summary><p>${l.summary} ${l.handoff}</p><div class="contract-fields">${contractFields(l, current())}</div></details>`).join("")}
  <h2>現行構成とプライバシー</h2><div class="table-scroll"><table><tbody>
  <tr><th>土台</th><td>初回表示にサーバー処理や外部フォントを必要としないゼロ依存・オフライン対応PWA構成です。</td></tr>
  <tr><th>ローカル保存データ</th><td>関心重み・既読番号・Watchふりかえり予定・表示テーマ・Obsidian保存先パスはすべてブラウザ内の <code>localStorage</code> のみに保存し、外部へ送信しません。</td></tr>
  <tr><th>資料庫とObsidian</th><td>IndexedDBに資料・添付・検証履歴・書き出しフォルダハンドルを保存します。File System Access API対応ブラウザではフォルダへ直接Markdownを保存し（重複時は上書きせずスキップ）、非対応時はダウンロードへフォールバックします。</td></tr>
  <tr><th>ネットワーク</th><td>「新着候補を取得」のみ公開API（Crossref / Hugging Face / PyPI / 世界銀行）へ <code>credentials: "omit"</code> で問い合わせます。</td></tr></tbody></table></div></section>`;
}

function updateLayer(form) {
  const feedback = document.querySelector("#editor-feedback");
  const saveState = document.querySelector("#save-state");
  const data = new FormData(form);
  const proposal = current();
  const settings = proposal[layerId];
  const weights = layerId === "process" ? Object.keys(metrics).map(key => Number(data.get(key))) : [];
  const selectedSources = layerId === "collect" ? data.getAll("sources") : [];

  if (!form.checkValidity() || (layerId === "process" && weights.every(value => value === 0)) || (layerId === "collect" && !selectedSources.length)) {
    saveState.textContent = "未保存";
    feedback.classList.remove("is-ok");
    feedback.textContent = layerId === "collect" && !selectedSources.length
      ? "少なくとも1つの情報源の種類を選択してください。"
      : form.checkValidity()
        ? "少なくとも1つの評価項目に重みを付けてください。"
        : "時刻を入力するか、指定範囲内の整数を入力してください。";
    return;
  }

  switch (layerId) {
    case "collect":
      settings.sources = selectedSources;
      settings.sourcesByTopic = { ...(settings.sourcesByTopic || {}), [settings.topic]: [...selectedSources] };
      settings.via = data.get("via");
      settings.time = data.get("time");
      document.querySelector("#cron").textContent = cron(settings.time);
      document.querySelector("#sidebar-time").innerHTML = `${html(settings.time)} <small>JST</small>`;
      break;
    case "process":
      settings.evidence = Number(data.get("evidence"));
      Object.keys(metrics).forEach((key, index) => { settings[key] = weights[index]; });
      break;
    case "store":
      settings.target = data.get("target");
      settings.snapshot = data.has("snapshot");
      document.querySelector("#contract-fields").innerHTML = contractFields(layers.find(layer => layer.id === "store"), proposal);
      break;
    case "display":
      settings.format = data.get("format");
      settings.threshold = Number(data.get("threshold"));
      document.querySelector("#contract-output").textContent = formats[settings.format];
      break;
  }

  invalidateSessionOrder();
  persist();
  feedback.classList.remove("is-ok");
  feedback.textContent = storageAvailable ? "" : "ブラウザへの保存ができません。必要に応じてJSONを書き出してください。";
  saveState.textContent = storageAvailable ? "" : "保存不可";
  document.querySelector("#local-note").textContent = storageAvailable ? "" : "ブラウザに保存できません";
}

async function exportProfile() {
  const savedItems = await listSavedItems();
  const profile = buildProfileExport(interestWeights, savedItems);
  const url = URL.createObjectURL(new Blob([JSON.stringify(profile, null, 2) + "\n"], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "profile.json";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  announce("関心プロファイル（profile.json）を書き出しました。", true);
}

function exportDesign() {
  const output = {
    schema_version: 1,
    project: "Folio",
    timezone: "Asia/Tokyo",
    selected_proposal_id: current().id,
    flow: layers.map(layer => ({
      id: layer.id, name: layer.name, responsibilities: layer.summary,
      input: layer.input, output: layer.output, handoff: layer.handoff,
      fields: Object.fromEntries(layer.fields.map(([key, description]) => [key, description])),
    })),
    proposals: [{ ...current(), collect: { ...current().collect, cron: cron(current().collect.time) } }],
  };
  const url = URL.createObjectURL(new Blob([JSON.stringify(output, null, 2) + "\n"], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "folio-design.json";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  announce("設定JSONを書き出しました。", true);
}

function goTo(screen) {
  if (screen === "run") loadStoryJudgments();
  view = screen;
  render("#main h1");
  window.scrollTo(0, 0);
}

document.addEventListener("click", event => {
  const target = event.target.closest("button[data-view], button[data-layer], button[data-action]");
  if (!target) return;

  const { view: screen, layer, action } = target.dataset;
  if (screen) { goTo(screen); return; }
  if (layer) {
    layerId = layer;
    render(`[data-layer="${layer}"]`);
    announce(`${layers.find(item => item.id === layer).name}の設定を開きました。`);
    return;
  }

  switch (action) {
    case "export-profile": exportProfile(); break;
    case "import": document.querySelector("#design-import").click(); break;
    case "export": exportDesign(); break;
    case "run":
      goTo("run");
      announce("注目トピックを表示しました。");
      break;
  }
});

main.addEventListener("input", event => {
  if (event.target.closest("#layer-form")) updateLayer(event.target.form);
});

main.addEventListener("submit", event => {
  if (event.target.id === "layer-form") { event.preventDefault(); return; }
  if (event.target.id === "obsidian-path-form") {
    event.preventDefault();
    const input = event.target.querySelector("#obsidian-path-input");
    const saved = setObsidianInboxPath(input?.value || "");
    if (input) input.value = saved;
    announce("Obsidian保存先パスを端末内に保存しました。", true);
  }
});

document.addEventListener("click", async event => {
  const target = event.target.closest("[data-topic],[data-discover],[data-save-story],[data-candidate]");
  if (!target) return;
  const topic = target.dataset.topic;
  if (topic) {
    switchTopic(topic);
    return;
  }
  if (target.dataset.discover) {
    const key = target.dataset.discover;
    if (!navigator.onLine || fetching.has(key)) return;
    fetching.add(key); showPanel("new", target);
    try {
      const data = await discover(key);
      const previous = discoveryCache.get(key);
      if (!data.items.length && data.failed.length && previous?.items.length) data.items = previous.items;
      discoveryCache.set(key, data);
      try { localStorage.setItem("folio:candidates:" + key, JSON.stringify(data)); } catch {}
    } finally { fetching.delete(key); }
    if (dialog.open && dialogKind === "new" && current().collect.topic === key) showPanel("new", target); return;
  }
  if (target.dataset.saveStory) {
    await saveStoryById(target.dataset.saveStory, target);
    return;
  }
  const candidate = discoveryCache.get(current().collect.topic || "tech")?.items?.[Number(target.dataset.candidate)];
  if (!candidate) return;
  try {
    const item = { title: candidate.title, url: candidate.url, kind: candidate.source, publishedAt: candidate.date };
    const saved = await addItem(item);
    if (item.url) savedUrls.add(reviewKey(item.url));
    savedItemsCache = [saved, ...savedItemsCache.filter(i => i.id !== saved.id)];
    target.textContent = "保存済み"; target.disabled = true;
    announce("資料庫へ保存しました。", true);
  } catch (err) {
    if (err.name === "ConstraintError") {
      if (candidate?.url) savedUrls.add(reviewKey(candidate.url));
      target.textContent = "保存済み"; target.disabled = true;
      announce("すでに資料庫へ登録済みです。", true);
    } else {
      target.textContent = "保存できませんでした";
      announce("保存できませんでした。", true);
    }
  }
});

const mastheadActionsEl = document.querySelector("#masthead-actions");
if (mastheadActionsEl) {
  mastheadActionsEl.innerHTML = `<button type="button" class="masthead-btn" data-panel="search" aria-label="0ms横断検索 (Ctrl+K または /)" title="横断検索 (Ctrl+K / /)">${icon("search")}<span class="masthead-btn-label">検索</span><kbd class="masthead-kbd">/</kbd></button><button type="button" class="masthead-btn masthead-kbd-btn" data-panel="shortcuts" aria-label="キーボード操作一覧 (?)" title="キーボード操作一覧 (?)">?</button>`;
}
const privacyEl = document.querySelector("#privacy");
privacyEl.title = "メモ・検証履歴・学習重みはこの端末内（ブラウザ）のみに保存されます";
privacyEl.innerHTML = `${icon("database")}<span>端末内保存</span><span id="offline" role="status"></span>`;
let lastOnline = navigator.onLine;
function connectivity() {
  const online = navigator.onLine;
  document.querySelector("#offline").textContent = online ? "" : "オフライン";
  if (online && !lastOnline) announce("オンラインに復帰しました。", true);
  lastOnline = online;
  if (dialog.open && dialogKind === "new") showPanel("new");
}
window.addEventListener("online", connectivity); window.addEventListener("offline", connectivity); connectivity();
render();

async function loadStoryJudgments() {
  try {
    const [verdicts, saved] = await Promise.all([storyJudgments(), listSavedItems()]);
    savedItemsCache = saved;
    const nextSaved = new Set(saved.filter(i => i.url).map(i => { try { return reviewKey(i.url); } catch { return ""; } }).filter(Boolean));
    const verdictChanged = verdicts.size !== notebookVerdicts.size || [...verdicts.entries()].some(([k, v]) => notebookVerdicts.get(k)?.at !== v.at);
    const savedChanged = nextSaved.size !== savedUrls.size || [...nextSaved].some(u => !savedUrls.has(u));
    notebookVerdicts = verdicts;
    savedUrls = nextSaved;
    if (view === "run" && !dialog.open && (verdictChanged || savedChanged)) updateReaderCardArea();
    if (dialog.open && dialogKind === "search") {
      const box = dialog.querySelector("#search-palette-results");
      if (box) { box.innerHTML = renderSearchResultsHtml(searchQuery); updateSearchActiveInPlace(); }
    }
  } catch { /* The edition also works without IndexedDB. */ }
}
document.addEventListener("folio:notes-changed", () => { loadStoryJudgments(); });

async function handleIncomingShareTarget() {
  const shared = parseSharedClipParams(new URLSearchParams(location.search));
  if (!shared) return;
  try { history.replaceState(null, "", location.pathname + location.hash); } catch {}
  try {
    const saved = await addItem(shared);
    if (saved.url) savedUrls.add(reviewKey(saved.url));
    savedItemsCache = [saved, ...savedItemsCache.filter(i => i.id !== saved.id)];
    const exportRes = await tryAutoExportToObsidian(saved, { allowPrompt: false });
    view = "notes";
    render("#main h1", { keepNoteId: saved.id });
    announce(formatSaveMessage("共有された情報を資料庫へクリップしました。", exportRes), true);
  } catch (err) {
    if (err?.name === "ConstraintError") {
      const existingList = await listSavedItems();
      savedItemsCache = existingList;
      const existing = existingList.find(i => (shared.url && i.url === shared.url) || (!shared.url && shared.original && i.original === shared.original));
      view = "notes";
      render("#main h1", { keepNoteId: existing?.id || "" });
      announce("共有された情報はすでに資料庫へ登録済みです。", true);
    } else {
      announce(err?.message || "共有された情報を保存できませんでした。", true);
    }
  }
}

function handleIncomingSyncHash() {
  if (location.hash.startsWith("#sync=")) {
    openSyncImportPreview(location.hash, { clearHash: true });
  }
}
window.addEventListener("hashchange", handleIncomingSyncHash);
(async () => {
  await handleIncomingShareTarget();
  await loadStoryJudgments();
  handleIncomingSyncHash();
})();

document.addEventListener("change", async event => {
  const input = event.target;
  if (input.id !== "design-import" || !input.files.length) return;
  try {
    const data = JSON.parse(await input.files[0].text());
    const integer = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
    if ((data.schema_version ?? 1) !== 1 || !Array.isArray(data.proposals) || !data.proposals.length) throw Error();
    const p = data.proposals[0];
    const { collect: c, process: v, store: s, display: d } = p;
    const topicKey = Object.hasOwn(topics, c.topic) ? c.topic : (legacyTopicMap[c.topic] || "");
    if (!topicKey || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(c.time) ||
      !Object.hasOwn(transport, c.via) || !Array.isArray(c.sources) || !c.sources.length ||
      !c.sources.every(k => Object.hasOwn(sources, k)) || ![1, 2].includes(v.evidence) ||
      !Object.keys(metrics).every(k => integer(v[k], 100)) || !(v.reach + v.severity + v.urgency) ||
      !Object.hasOwn(storageTargets, s.target) || typeof s.snapshot !== "boolean" ||
      !Object.hasOwn(formats, d.format) || !integer(d.threshold, 100) ||
      (d.interests && !(Array.isArray(d.interests) && d.interests.length === 3 && d.interests.every(n => integer(n, 10)) && d.interests.some(Boolean)))) throw Error();
    const incoming = { ...p, id: current().id, name: "基本設定", collect: { ...c, topic: topicKey, sourcesByTopic: { [topicKey]: [...c.sources] } } };
    const next = { schema_version: 1, selected: incoming.id, proposals: [incoming] };
    localStorage.setItem(storageKey, JSON.stringify(next));
    state = next;
    invalidateSessionOrder();
    render();
    const msg = "設定を読み込みました。";
    announce(msg, true);
    const feedback = document.querySelector(".editor-feedback");
    if (feedback) { feedback.classList.add("is-ok"); feedback.textContent = msg; }
  } catch {
    announce("設定JSONを読み込めませんでした。", true);
    const feedback = document.querySelector(".editor-feedback");
    if (feedback) { feedback.classList.remove("is-ok"); feedback.textContent = "設定JSONを読み込めませんでした。"; }
  }
  input.value = "";
});
