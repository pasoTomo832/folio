import {courses, readingProgress, resolvePaperUrl, setPaperUrlOverride} from "./papers.mjs";
import { topics, routes, issueDate, documents, research, subfields, defaults, setEdition, resetEdition, isCustomEdition } from "./edition.mjs";
import { discover } from "./discovery.mjs";
import { normalizeURL, reviewKey, addItem, notebookView, refreshNotebook, storyJudgments, OBSIDIAN_INBOX_PATH, getObsidianInboxPath, setObsidianInboxPath, listSavedItems } from "./notebook.mjs";
import { layers, sources, transport, storageTargets, formats, metrics, initial, cron, runSample, interestWeightsKey, emptyInterestWeights, normalizeInterestWeights, applyFeedback, rankStories, buildProfileExport } from "./model.mjs";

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
  settings: '<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2" fill="white"/><circle cx="15" cy="17" r="2" fill="white"/>',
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
}
let interestWeights = readInterestWeights();
let view = "run";
let notebookVerdicts = new Map();
let layerId = "collect";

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
const announce = message => { announcer.textContent = message; };

function renderSidebar() {
  const proposal = current();
  sidebar.innerHTML = `
    <nav class="side-nav" aria-label="画面">
      ${Object.entries(screens).map(([key, screen]) => `<button type="button" class="nav-item ${view === key ? "active" : ""}" data-view="${key}" ${view === key ? 'aria-current="page"' : ""}>${icon(screen.icon)}<span>${screen.label}</span></button>`).join("")}
    </nav>
    <div class="sidebar-footer">
      <div class="schedule-tile">
        <span class="schedule-icon">${icon("clock")}</span>
        <div><span>次の配信（設定）</span><strong id="sidebar-time">${html(proposal.collect.time)} <small>JST</small></strong></div>
      </div>
      <div class="local-note" id="local-note">${storageAvailable ? "" : "ブラウザに保存できません"}</div>
    </div>`;
}

function render(focusSelector) {
  renderSidebar();
  main.innerHTML = view === "design" ? designView(current()) : view === "notes" ? notebookView() : view === "guide" ? guideView() : previewView(current());
  if (view === "notes") refreshNotebook();
  if (focusSelector) document.querySelector(focusSelector)?.focus({ preventScroll: true });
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
    ${heading("設定", "一次情報を取り込み、検証し、根拠をたどれる朝のブリーフにする。", '<input hidden type="file" id="design-import" accept=".json,application/json">' + button("export-profile", "関心プロファイル（profile.json）を書き出す", "download") + button("import", "設定JSONをインポート", "file") + button("export", "設定JSONを書き出す", "download") + button("run", "注目トピックへ", "play", "primary"))}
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
    <section class="panel ops-panel" aria-labelledby="ops-title">
      <div class="panel-head">
        <div class="panel-heading"><span class="section-icon">${icon("inbox")}</span><div><h2 id="ops-title">Obsidian保存先・翌日収集フィードバック連携</h2><p>毎朝の自動収集（30本）とObsidian書き出しの運用設定</p></div></div>
      </div>
      <div class="ops-body">
        <div class="ops-row">
          <div class="ops-grow"><strong>Obsidian 保存先パス（ブラウザ内のみ保存）</strong><p>自分の Vault の Inbox パスを設定しておくと、フォルダ選択時にワンクリックコピーして貼れます（空欄保存で初期表示に戻ります）。</p>
            <form id="obsidian-path-form" class="ops-inline-form"><label class="sr-only" for="obsidian-path-input">Obsidian 保存先パス</label><input id="obsidian-path-input" type="text" value="${html(getObsidianInboxPath())}" placeholder="${html(OBSIDIAN_INBOX_PATH)}"><button type="submit" class="button">保存</button></form>
          </div>
          <div class="ops-actions"><button type="button" class="button" data-copy-obsidian-path>パスをコピー</button>${supportsFS ? '<button type="button" class="button" data-obsidian-dir>書き出しフォルダを選択</button>' : ""}</div>
        </div>
        <div class="ops-row">
          <div><strong>翌朝収集への関心プロファイル（profile.json）</strong><p>「有益／不要」と資料庫への保存履歴を集計し、リポジトリの <code>data/profile.json</code> に上書き配置して翌朝の7:3選定へ反映します。</p></div>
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
          <label class="field">毎日の実行時刻（日本時間）<input type="time" name="time" value="${html(collect.time)}" required></label>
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
document.addEventListener("change", event => {
  if (event.target.id !== "paper-course") return;
  course = event.target.value;
  selectedPaperUrl = "";
  try { localStorage.setItem("folio:course", course); } catch { announce("コースを保存できませんでした。"); }
  render("#paper-course");
});
document.addEventListener("click", event => {
  const button = event.target.closest("#paper-next");
  if (!button) return;
  try { localStorage.setItem("folio:read:" + button.dataset.paper, "1"); }
  catch { announce("既読状態を保存できませんでした。"); return; }
  selectedPaperUrl = "";
  render(document.activeElement === button && readingProgress(course, readPapers()).paper ? "#paper-next" : "#paper-course");
  announce("既読にしました。");
});

function latestPanel(topic) {
  const data = discoveryCache.get(topic);
  return `<div class="discovery"><button class="button" type="button" data-discover="${topic}" ${(!navigator.onLine || fetching.has(topic)) ? "disabled" : ""}>${fetching.has(topic) ? "取得中…" : "新着候補を取得"}</button>
  ${data && !data.loading ? `<p role="status">${data.items.length} 件 · 情報不足・確認不能 ${data.failed.length ? "／ 取得不可　" + html(data.failed.join("・")) : ""}</p>
  ${data.items.map((x, i) => `<div class="candidate"><small>${html(x.source)} · ${html(x.date)}</small><a href="${html(x.url)}" rel="noopener noreferrer" target="_blank">${html(x.title)}</a><button type="button" data-candidate="${i}">資料庫へ</button></div>`).join("")}` : ""}</div>`;
}

let subfield = "";
let readerPage = 0;
let dialogKind = "";
let previousFocus;
let openTerm = null;
let activeInspectTab = "fact";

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

const narrow = matchMedia("(max-width: 700px)");
const short = matchMedia("(max-height: 710px)");
function pageSize() { return 1; }
function storyReview(r) { return notebookVerdicts.get(reviewKey(r.source_url)); }
function readerRecords(proposal) {
  const { shown, records } = runSample(proposal);
  const filtered = shown.filter(r => !subfield || proposal.collect.topic !== "tech" || r.document.subfield === subfield);
  const ranked = rankStories(filtered, interestWeights);
  return { held: records.length > shown.length, shown: ranked, records };
}

function previewView(proposal) {
  const topic = proposal.collect.topic;
  const { shown, held } = readerRecords(proposal);
  const count = pageSize(), pages = Math.max(1, Math.ceil(shown.length / count));
  readerPage = Math.min(readerPage, pages - 1);

  const cards = shown.slice(readerPage * count, (readerPage + 1) * count).map(r => {
    const d = r.document;
    const terms = Array.isArray(d.terms) ? d.terms : [];
    const tags = Array.isArray(d.tags) ? d.tags : [];
    const activeTerm = openTerm && openTerm.docId === r.record_id ? terms[openTerm.index] : null;
    const fb = interestWeights.feedback[r.record_id] || null;
    return `<article class="news-card${r.slot === "dismissed" ? " is-dismissed" : ""}">
    <div class="card-kicker"><span class="kicker-left">${d.grade ? `<span class="grade-badge grade-${html(d.grade)}">${html(d.grade)}</span>` : ""}<span>${html(d.subfield || topics[d.topics[0]] || "")}</span>${r.slot === "explore" ? '<span class="explore-pill">探索枠</span>' : ""}</span><span class="judgment ${storyReview(r) ? "reviewed" : ""}">${storyReview(r) ? "検証済: " : ""}${html(storyReview(r)?.judgment || r.judgment)}</span></div>
    <h2><button type="button" data-inspect="${html(r.record_id)}">${html(r.title)}</button></h2>
    <div class="card-byline">${html(d.publisher)}<span> · ${html(r.published_at)}</span>${tags.length ? `<span class="card-tags">${tags.slice(0, 3).map(t => `<span class="meta-tag">#${html(t)}</span>`).join("")}</span>` : ""}</div>
    ${proposal.display.format === "brief" ? `<p class="card-claim">${html(r.claim)}</p>` : ""}
    ${terms.length ? `<div class="term-chips">${terms.map((t, idx) => `<button type="button" class="term-chip${openTerm && openTerm.docId === r.record_id && openTerm.index === idx ? " active" : ""}" data-term-doc="${html(r.record_id)}" data-term-idx="${idx}" aria-expanded="${openTerm && openTerm.docId === r.record_id && openTerm.index === idx}">${html(t.term)}</button>`).join("")}</div>` : '<div class="term-chips empty-chips" aria-hidden="true"></div>'}
    ${activeTerm ? `<div class="term-popover" role="status"><strong>${html(activeTerm.term)}</strong>：${html(activeTerm.definition)}<button type="button" class="term-close" data-term-doc="${html(r.record_id)}" data-term-idx="${openTerm.index}" aria-label="定義を閉じる">×</button></div>` : ""}
    <footer>
      <div class="card-footer-primary"><button type="button" data-inspect="${html(r.record_id)}">詳細・分析</button><button type="button" data-save-story="${html(r.record_id)}">＋ 資料庫へ</button></div>
      <div class="card-feedback" role="group" aria-label="関心フィードバック"><button type="button" class="fb-btn${fb === "useful" ? " active" : ""}" data-feedback="useful" data-feedback-doc="${html(r.record_id)}" aria-pressed="${fb === "useful"}">有益</button><button type="button" class="fb-btn${fb === "dismiss" ? " active" : ""}" data-feedback="dismiss" data-feedback-doc="${html(r.record_id)}" aria-pressed="${fb === "dismiss"}">不要</button></div>
    </footer></article>`;
  }).join("");
  const pageButtons = pages > 1 ? Array.from({ length: pages }, (_, i) => `<button type="button" class="page-dot${i === readerPage ? " active" : ""}" data-page-to="${i}" aria-current="${i === readerPage ? "page" : "false"}">${i + 1}</button>`).join("") : "";
  const pagerHtml = pages > 1 ? `<nav class="pager" aria-label="記事ページ送り"><button type="button" data-page="-1" ${readerPage === 0 ? "disabled" : ""}>← 前へ</button><div class="page-dots">${pageButtons}</div><button type="button" data-page="1" ${readerPage + 1 === pages ? "disabled" : ""}>次へ →</button></nav>` : "";
  return `<div class="reader-top"><h1 tabindex="-1">注目トピック</h1><time>${issueDate.replaceAll("-", ".")}</time>${isCustomEdition() ? '<span class="custom-edition-tag">読込号</span>' : ""}</div>
    <div class="reader-tabs">${topicControls(topic)}</div>
    <div class="reader-tools">${topic === "tech" ? `<label>領域 <select id="subfield"><option value="">指定なし</option>${subfields.map(s => `<option ${s === subfield ? "selected" : ""}>${s}</option>`).join("")}</select></label>` : ""}
    <button type="button" data-panel="ranking">7:3関心・影響度</button>
    <button type="button" data-panel="edition-import">ブリーフィングJSON読込</button>
    <button type="button" data-action="export-profile">profile.json書出</button>
    <span>${shown.length ? `${readerPage + 1} / ${shown.length} 件` : "0 件"}</span></div>
    <div class="reader-grid"><section aria-label="掲載記事" class="news-list">${cards || '<p class="empty">この条件で掲載する新着はありません。</p>'}${pagerHtml}
    ${held ? `<button type="button" class="flat" data-panel="held">掲載条件外を確認</button>` : ""}</section>
    <aside class="reader-library"><section class="reading-pick">${paperCard()}</section>
    <div class="resource-buttons"><button type="button" data-panel="sources">分野別の参照先</button>${topic === "tech" ? '<button type="button" data-panel="related">関連論文</button>' : ""}<button type="button" data-panel="new">新着候補</button></div></aside></div>`;
}

const dialog = document.createElement("dialog");
dialog.className = "reader-dialog"; dialog.setAttribute("aria-labelledby", "reader-dialog-title"); document.body.append(dialog);

function inspectTabBody(r, tab) {
  const d = r.document;
  if (tab === "fact") {
    const misconceptions = Array.isArray(d.misconceptions) ? d.misconceptions : [];
    const tags = Array.isArray(d.tags) ? d.tags : [];
    return `<div class="tab-pane" role="tabpanel">
      <div class="fact-head">${d.grade ? `<span class="grade-badge grade-${html(d.grade)}">重要度 ${html(d.grade)}</span>` : ""}<span class="judgment ${storyReview(r) ? "reviewed" : ""}">${storyReview(r) ? "検証済: " : ""}${html(storyReview(r)?.judgment || r.judgment)}</span>${tags.map(t => `<span class="meta-tag">#${html(t)}</span>`).join("")}</div>
      <h3>確定事実</h3><p>${html(d.claim)}</p>
      ${d.original_title && d.original_title !== d.title ? `<small class="original-title">原題：${html(d.original_title)}</small>` : ""}
      ${misconceptions.length ? `<h3>よくある誤解の否定</h3><ul class="misconceptions">${misconceptions.map(m => `<li>${html(m)}</li>`).join("")}</ul>` : ""}
      <h3>判定の根拠</h3>
      ${storyReview(r) ? `<p>検証した主張　${html(storyReview(r).claim)}</p><p>資料庫の判定　${html(storyReview(r).reason)}</p>${storyReview(r).evidence ? `<a href="${html(storyReview(r).evidence)}" rel="noopener noreferrer" target="_blank">記録した根拠</a>` : ""}` : ""}
      <p>${html(r.verdict === "hold" ? "設定した独立資料数を満たしていません。" : "")}${html(d.limit)}</p>
      ${r.source_excerpt ? `<blockquote>${html(r.source_excerpt)}</blockquote>` : ""}
      <h3>出典リンク</h3>
      <p><a href="${html(d.url)}" target="_blank" rel="noopener noreferrer">${html(d.publisher)}で原文を読む</a></p>
      ${d.evidence.filter(e => e.url !== d.url).map(e => `<p><a href="${html(e.url)}" target="_blank" rel="noopener noreferrer">${html(e.publisher)}の根拠を読む</a></p>`).join("")}
      <small>出来事 ${html(d.eventDate)} ／ 原文公開 ${html(d.publishedAt)}</small>
    </div>`;
  }
  if (tab === "why") {
    const terms = Array.isArray(d.terms) ? d.terms : [];
    return `<div class="tab-pane" role="tabpanel">
      <h3>前提知識・背景</h3>
      <p>${d.background ? html(d.background) : "この記事には背景解説が登録されていません。"}</p>
      ${d.formula ? `<h3>構造式</h3><div class="formula-box"><code>${html(d.formula)}</code></div>` : ""}
      <h3>専門用語</h3>
      ${terms.length ? `<dl class="terms-dl">${terms.map(t => `<dt>${html(t.term)}</dt><dd>${html(t.definition)}</dd>`).join("")}</dl>` : "<p>登録された専門用語はありません。</p>"}
    </div>`;
  }
  if (tab === "impact") {
    const analysis = Array.isArray(d.analysis) ? d.analysis : [];
    const scenarios = Array.isArray(d.scenarios) ? d.scenarios : [];
    return `<div class="tab-pane" role="tabpanel">
      <h3>構造分析</h3>
      ${analysis.length ? `<ul class="analysis-list">${analysis.map(a => `<li><strong>${html(a.label)}</strong>：${html(a.text)}</li>`).join("")}</ul>` : "<p>構造分析は登録されていません。</p>"}
      ${scenarios.length ? `<h3>今後のシナリオ</h3><div class="table-scroll"><table><thead><tr><th scope="col">区分</th><th scope="col">条件・展開</th></tr></thead><tbody>${scenarios.map(s => `<tr><th><span class="scenario-tag scenario-${html(s.type)}">${html(s.type)}</span></th><td>${html(s.condition)}</td></tr>`).join("")}</tbody></table></div>` : ""}
      <h3>あなたへの影響</h3>
      <p>${html(d.insight || "記載なし")}</p>
      <small>個人影響度 ${r.personal_score} / 100 · 社会影響度 ${r.impact_score} / 100（編集評価）</small>
    </div>`;
  }
  const metricsList = Array.isArray(d.watch_metrics) ? d.watch_metrics : [];
  const checked = getWatchChecks(d.id);
  return `<div class="tab-pane" role="tabpanel">
    <h3>今後追うべき指標</h3>
    ${metricsList.length ? `<div class="watch-list" data-watch-doc="${html(d.id)}">${metricsList.map((m, i) => `<label class="watch-item"><input type="checkbox" data-watch-idx="${i}"${checked.includes(i) ? " checked" : ""}><span>${html(m)}</span></label>`).join("")}</div>` : "<p>追跡指標は登録されていません。</p>"}
    <label class="field watch-memo-field">資料庫へ残すメモ（任意）<input type="text" id="watch-memo" placeholder="気になった点や次に調べること"></label>
    <div class="watch-actions"><button type="button" class="button primary" data-save-watch="${html(d.id)}">メモ・指標付きで資料庫へ保存</button><span id="watch-save-status" role="status"></span></div>
  </div>`;
}

function findPaperByOriginalUrl(originalUrl) {
  for (const c of Object.values(courses)) {
    const found = c.papers.find(p => p[4] === originalUrl);
    if (found) return found;
  }
  return null;
}

function showPanel(kind, button) {
  const isNew = !dialog.open;
  if (isNew) previousFocus = button;
  if (dialogKind !== kind) activeInspectTab = "fact";
  dialogKind = kind;
  const p = current(), topic = p.collect.topic;
  let title, body;
  if (kind === "sources") { title = "分野別の参照先"; body = `<div class="source-links">${sourcesFor(topic)}</div>`; }
  else if (kind === "related") { title = "関連論文"; body = `<small>arXiv · ${research.date}</small><h3><a href="${research.url}" target="_blank" rel="noopener noreferrer">${research.title}</a></h3><p>${research.text}</p>`; }
  else if (kind === "new") { title = "新着候補"; body = latestPanel(topic); }
  else if (kind === "ranking") {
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
    body = `<div class="papers-list-head"><p>任意の論文へジャンプして表示したり、URLの差し替えや既読管理ができます。</p><button type="button" class="flat compact" data-papers-reset>既読をリセット</button></div>
    <ol class="papers-index">${c.papers.map((item, idx) => {
      const done = read.includes(item[4]);
      const customUrl = resolvePaperUrl(item[4]) !== item[4];
      return `<li class="${done ? "done" : ""}"><div class="paper-row-main"><span class="paper-num">${idx + 1}.</span><div><strong>${html(item[0])}</strong><small>${html(item[2])} · ${html(item[1])}${done ? " · 既読" : ""}${customUrl ? " · URL変更済" : ""}</small></div></div>
      <div class="paper-row-actions"><button type="button" class="flat compact" data-paper-jump="${html(item[4])}">開く</button><button type="button" class="flat compact" data-paper-edit-url="${html(item[4])}">URL編集</button><button type="button" class="flat compact" data-paper-toggle="${html(item[4])}">${done ? "未読に戻す" : "既読"}</button></div></li>`;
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
      <div class="edition-import-actions"><button type="submit" class="button primary">保存</button><button type="button" class="button" data-paper-url-reset>初期URLに戻す</button></div>
      <p id="paper-url-status" role="status"></p>
    </form>`;
  } else if (kind === "held") {
    title = "掲載条件外"; const { records, shown } = runSample(p);
    body = records.filter(r => !shown.includes(r)).map(r => `<p><button type="button" data-inspect="${html(r.record_id)}">${html(r.title)}</button> · ${html(storyReview(r)?.judgment || r.judgment)}</p>`).join("");
  } else {
    const r = runSample(p).records.find(r => r.record_id === kind);
    if (!r) return;
    title = r.title;
    const tabs = [["fact", "要点・検証"], ["why", "背景・概念"], ["impact", "分析・シナリオ"], ["watch", "追跡・保存"]];
    body = `<div class="dialog-tabs" role="tablist" aria-label="記事の詳細タブ">${tabs.map(([id, label]) => `<button type="button" role="tab" data-inspect-tab="${id}" aria-selected="${activeInspectTab === id}">${label}</button>`).join("")}</div>${inspectTabBody(r, activeInspectTab)}`;
  }
  dialog.innerHTML = `<header><h2 id="reader-dialog-title">${html(title)}</h2><button type="button" aria-label="閉じる" data-close>×</button></header><div>${body}</div>`;
  if (isNew) dialog.showModal();
}

dialog.addEventListener("close", () => { dialogKind = ""; if (previousFocus?.isConnected) previousFocus.focus(); });

document.addEventListener("click", async event => {
  const b = event.target.closest("[data-panel],[data-inspect],[data-close],[data-page],[data-page-to],[data-term-doc],[data-inspect-tab],[data-save-watch],[data-edition-reset],[data-paper-jump],[data-paper-toggle],[data-papers-reset],[data-paper-edit-url],[data-paper-url-reset],[data-feedback],[data-reset-feedback]");
  if (!b) return;
  if (b.hasAttribute("data-close")) { dialog.close(); return; }
  if (b.dataset.page) { readerPage += Number(b.dataset.page); openTerm = null; render(); return; }
  if (b.dataset.pageTo !== undefined) { readerPage = Number(b.dataset.pageTo); openTerm = null; render(`[data-page-to="${readerPage}"]`); return; }
  if (b.dataset.feedback) {
    const docId = b.dataset.feedbackDoc;
    const kind = b.dataset.feedback;
    const doc = documents.find(d => d.id === docId);
    if (!doc) return;
    interestWeights = applyFeedback(interestWeights, doc, kind);
    persistInterestWeights();
    render(`[data-feedback="${kind}"][data-feedback-doc="${CSS.escape(docId)}"]`);
    const active = interestWeights.feedback[docId];
    announce(active === "useful" ? "「有益」として関心重みを更新しました。" : active === "dismiss" ? "「不要」として関心重みを更新しました。" : "フィードバックを取り消しました。");
    return;
  }
  if (b.hasAttribute("data-reset-feedback")) {
    interestWeights = emptyInterestWeights();
    persistInterestWeights();
    dialog.close(); readerPage = 0; render();
    announce("関心の学習履歴をリセットしました。");
    return;
  }
  if (b.dataset.termDoc) {
    const docId = b.dataset.termDoc, idx = Number(b.dataset.termIdx);
    openTerm = openTerm && openTerm.docId === docId && openTerm.index === idx ? null : { docId, index: idx };
    render(`[data-term-doc="${CSS.escape(docId)}"][data-term-idx="${idx}"]`);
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
      await addItem({ title: doc.title, url: doc.url, claim: doc.claim, original: current().store.snapshot ? doc.excerpt : "", analysis: doc.claim, kind: doc.publisher, publishedAt: doc.publishedAt, memo: memoParts.join(" | ") });
      b.textContent = "資料庫に保存済み"; b.disabled = true;
      if (status) status.textContent = "保存しました。";
      announce("追跡指標付きで資料庫へ保存しました。");
    } catch (err) {
      if (status) status.textContent = err.name === "ConstraintError" ? "このURLは既に登録済みです。" : "保存できませんでした。";
    }
    return;
  }
  if (b.hasAttribute("data-edition-reset")) {
    await resetEdition();
    openTerm = null; readerPage = 0;
    dialog.close(); render();
    announce("標準号に戻しました。");
    return;
  }
  if (b.dataset.paperJump) {
    selectedPaperUrl = b.dataset.paperJump;
    dialog.close(); render("#paper-next");
    announce("選択した論文を表示しました。");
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
      dialog.close(); render();
      announce("論文URLを初期URLに戻しました。");
    } catch {
      announce("論文URLをリセットできませんでした。");
    }
    return;
  }
  if (b.dataset.paperToggle) {
    const url = b.dataset.paperToggle;
    const isRead = localStorage.getItem("folio:read:" + url) === "1";
    try {
      if (isRead) localStorage.removeItem("folio:read:" + url);
      else localStorage.setItem("folio:read:" + url, "1");
    } catch { announce("既読状態を更新できませんでした。"); return; }
    showPanel("papers-list"); render();
    announce(isRead ? "未読に戻しました。" : "既読にしました。");
    return;
  }
  if (b.hasAttribute("data-papers-reset")) {
    try { for (const p of courses[course].papers) localStorage.removeItem("folio:read:" + p[4]); }
    catch { announce("既読状態をリセットできませんでした。"); return; }
    selectedPaperUrl = "";
    showPanel("papers-list"); render();
    announce("このコースの既読をリセットしました。");
    return;
  }
  showPanel(b.dataset.panel || b.dataset.inspect, b);
});

document.addEventListener("change", event => {
  if (event.target.id === "subfield") { subfield = event.target.value; readerPage = 0; render("#subfield"); return; }
  if (event.target.matches("[data-watch-idx]")) {
    const box = event.target.closest("[data-watch-doc]");
    if (!box) return;
    const indices = [...box.querySelectorAll("[data-watch-idx]:checked")].map(el => Number(el.dataset.watchIdx));
    saveWatchChecks(box.dataset.watchDoc, indices);
  }
});

dialog.addEventListener("submit", async event => {
  if (event.target.id === "interest-form") {
    event.preventDefault(); const weights = [...new FormData(event.target).values()].map(Number);
    if (!weights.some(Boolean)) { event.target.querySelector("[role=status]").textContent = "1つ以上の重みを設定してください。"; return; }
    current().display.interests = weights; persist(); dialog.close(); readerPage = 0; render();
    return;
  }
  if (event.target.id === "paper-url-form") {
    event.preventDefault();
    const input = dialog.querySelector("#paper-url-input");
    const status = dialog.querySelector("#paper-url-status");
    try {
      setPaperUrlOverride(editingPaperUrl, input.value);
      dialog.close(); render();
      announce(input.value.trim() ? "論文URLを更新しました。" : "論文URLを初期URLに戻しました。");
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
      openTerm = null; readerPage = 0;
      dialog.close(); render();
      announce(`ブリーフィング（${data.issueDate}）を読み込みました。`);
    } catch (err) {
      const msg = err instanceof SyntaxError ? "JSONの構文エラーです。" : (err.message || "ブリーフィングJSONを読み込めませんでした。");
      if (status) status.textContent = msg;
      announce(msg);
    }
  }
});

for (const mq of [narrow, short]) mq.addEventListener("change", () => { if (view === "run") render(); });
document.addEventListener("keydown", event => {
  if (view !== "run" || dialog.open || event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.target.closest("input, textarea, select, [contenteditable]")) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  const { shown } = readerRecords(current());
  const pages = Math.max(1, Math.ceil(shown.length / pageSize()));
  if (pages <= 1) return;
  const delta = event.key === "ArrowRight" ? 1 : -1;
  const next = Math.max(0, Math.min(pages - 1, readerPage + delta));
  if (next === readerPage) return;
  event.preventDefault();
  readerPage = next;
  openTerm = null;
  render();
  announce(`${readerPage + 1} / ${pages} ページを表示しました。`);
});

function guideView() {
  return `<div class="page-head"><h1 tabindex="-1">使い方と設計</h1></div><section class="guide panel"><h2>読む・保存する・検証する</h2><p>「注目トピック」はAI・開発／経済・経営／世界・政策の3分野（1記事＝1主所属・横断タグ付き）で構成されます。記事の「有益」「不要」ボタンで関心を学習し、関心上位7割と未知の重要記事（探索枠）3割を組み合わせて表示します。</p><p>「資料庫」には一般資料・PDF・画像に加えてX投稿を専用フォームから登録できます。登録した資料はワンクリックでDeep Research向けの検証用プロンプトをコピーでき、検証後はYAMLフロントマター付きMarkdownとしてObsidian（00 Inbox/Folio等）へ書き出せます。</p>
  <h2>4層の責務とデータ</h2>${layers.map(l => `<details><summary>${l.name}</summary><p>${l.summary} ${l.handoff}</p>${contractFields(l, current())}</details>`).join("")}
  <h2>現行構成とプライバシー</h2><table><tbody>
  <tr><th>土台</th><td>初回表示にサーバー処理や外部フォントを必要としないゼロ依存・オフライン対応構成です。</td></tr>
  <tr><th>7:3パーソナライズ</th><td>トピック・サブ分野・タグ別の関心重みをブラウザ内の <code>localStorage</code> のみに保存し、外部へ送信しません。</td></tr>
  <tr><th>資料庫とObsidian</th><td>IndexedDBに資料・添付・検証履歴・書き出しフォルダハンドルを保存します。File System Access API対応ブラウザではフォルダへ直接Markdownを保存し、非対応時はダウンロードへフォールバックします。</td></tr>
  <tr><th>ネットワーク</th><td>「新着候補を取得」のみ公開API（Crossref / Hugging Face / PyPI / 世界銀行）へ <code>credentials: "omit"</code> で問い合わせます。</td></tr></tbody></table></section>`;
}

function updateLayer(form) {
  const feedback = document.querySelector("#editor-feedback");
  const saveState = document.querySelector("#save-state");
  const data = new FormData(form);
  const proposal = current();
  const settings = proposal[layerId];
  const weights = layerId === "process" ? Object.keys(metrics).map(key => Number(data.get(key))) : [];

  if (!form.checkValidity() || (layerId === "process" && weights.every(value => value === 0))) {
    saveState.textContent = "未保存";
    feedback.textContent = form.checkValidity()
      ? "少なくとも1つの評価項目に重みを付けてください。"
      : "時刻を入力するか、指定範囲内の整数を入力してください。";
    return;
  }

  switch (layerId) {
    case "collect":
      settings.sources = data.getAll("sources");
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

  persist();
  feedback.textContent = storageAvailable ? "" : "ブラウザへの保存ができません。必要に応じてJSONを書き出してください。";
  saveState.innerHTML = storageAvailable ? "" : "保存不可";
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
  announce("関心プロファイル（profile.json）を書き出しました。");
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
  announce("設定JSONを書き出しました。");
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
    announce("Obsidian保存先パスを端末内に保存しました。");
  }
});

document.addEventListener("click", async event => {
  const target = event.target.closest("[data-topic],[data-discover],[data-save-story],[data-candidate]");
  if (!target) return;
  const topic = target.dataset.topic;
  if (topic) {
    subfield = ""; openTerm = null; readerPage = 0;
    const c = current().collect;
    c.topic = topic; c.sources = [...new Set(routes(topic).map(row => row[2]))];
    persist(); render(`[data-topic="${topic}"]`); return;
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
  const doc = documents.find(d => d.id === target.dataset.saveStory);
  const candidate = discoveryCache.get(current().collect.topic || "tech")?.items?.[Number(target.dataset.candidate)];
  if (!doc && !candidate) return;
  try {
    const item = doc ? { title: doc.title, url: doc.url, claim: doc.claim, original: current().store.snapshot ? doc.excerpt : "", analysis: doc.claim, kind: doc.publisher, publishedAt: doc.publishedAt, memo: [topics[doc.topics[0]], ...(doc.tags || [])].filter(Boolean).join(" | ") }
      : { title: candidate.title, url: candidate.url, kind: candidate.source, publishedAt: candidate.date };
    await addItem(item); target.textContent = "資料庫に保存済み"; target.disabled = true;
  } catch (err) { target.textContent = err.name === "ConstraintError" ? "登録済み" : "保存できませんでした"; }
});

const privacyEl = document.querySelector("#privacy");
privacyEl.title = "メモ・検証履歴・学習重みはこの端末内（ブラウザ）のみに保存されます";
privacyEl.innerHTML = `${icon("database")}<span>端末内保存</span><span id="offline" role="status"></span>`;
function connectivity() { document.querySelector("#offline").textContent = navigator.onLine ? "" : "オフライン"; if (dialog.open && dialogKind === "new") showPanel("new"); }
window.addEventListener("online", connectivity); window.addEventListener("offline", connectivity); connectivity();
render();

async function loadStoryJudgments() {
  try { notebookVerdicts = await storyJudgments(); if (view === "run" && !dialog.open) render(); } catch { /* The edition also works without IndexedDB. */ }
}
loadStoryJudgments();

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
      !Object.hasOwn(transport, c.via) || !Array.isArray(c.sources) ||
      !c.sources.every(k => Object.hasOwn(sources, k)) || ![1, 2].includes(v.evidence) ||
      !Object.keys(metrics).every(k => integer(v[k], 100)) || !(v.reach + v.severity + v.urgency) ||
      !Object.hasOwn(storageTargets, s.target) || typeof s.snapshot !== "boolean" ||
      !Object.hasOwn(formats, d.format) || !integer(d.threshold, 100) ||
      (d.interests && !(Array.isArray(d.interests) && d.interests.length === 3 && d.interests.every(n => integer(n, 10)) && d.interests.some(Boolean)))) throw Error();
    const incoming = { ...p, id: current().id, name: "基本設定", collect: { ...c, topic: topicKey } };
    const next = { schema_version: 1, selected: incoming.id, proposals: [incoming] };
    localStorage.setItem(storageKey, JSON.stringify(next));
    state = next;
    render();
    const msg = "設定を読み込みました。";
    announce(msg); const feedback = document.querySelector(".editor-feedback"); if (feedback) feedback.textContent = msg;
  } catch {
    announce("設定JSONを読み込めませんでした。");
    const feedback = document.querySelector(".editor-feedback"); if (feedback) feedback.textContent = "設定JSONを読み込めませんでした。";
  }
  input.value = "";
});
