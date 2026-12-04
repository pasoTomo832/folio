import {judgments, jstDate} from "./edition.mjs";
export const OBSIDIAN_INBOX_PATH = "~/Documents/Obsidian/Vault/00 Inbox";
export const obsidianPathStorageKey = "folio:obsidian-path";
export const obsidianAutoExportKey = "folio:obsidian-auto-export";
export function getObsidianAutoExport(storage = typeof localStorage !== "undefined" ? localStorage : null) {
  if (!storage) return false;
  try { return storage.getItem(obsidianAutoExportKey) === "1"; } catch { return false; }
}
export function setObsidianAutoExport(enabled, storage = typeof localStorage !== "undefined" ? localStorage : null) {
  const on = Boolean(enabled);
  try {
    if (on) storage?.setItem(obsidianAutoExportKey, "1");
    else storage?.removeItem(obsidianAutoExportKey);
  } catch {}
  return on;
}
export function getObsidianInboxPath(storage = typeof localStorage !== "undefined" ? localStorage : null) {
  if (!storage) return OBSIDIAN_INBOX_PATH;
  try {
    const saved = storage.getItem(obsidianPathStorageKey);
    if (saved && saved.trim()) return saved.trim();
  } catch {}
  return OBSIDIAN_INBOX_PATH;
}
export function setObsidianInboxPath(nextPath, storage = typeof localStorage !== "undefined" ? localStorage : null) {
  const cleaned = String(nextPath ?? "").trim();
  if (!cleaned) {
    storage?.removeItem(obsidianPathStorageKey);
    return OBSIDIAN_INBOX_PATH;
  }
  storage?.setItem(obsidianPathStorageKey, cleaned);
  return cleaned;
}
const kinds = ["一次情報","独立報道","専門メディア","学術研究","専門家の見解","SNS・個人投稿","広報資料","個人メモ"];
const safe = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
let dbPromise;
function database() {
  if (!dbPromise) dbPromise = new Promise((resolve,reject)=>{
    const req = indexedDB.open("folio-research",3);
    req.onupgradeneeded = event => {
      const db=req.result;
      if(event.oldVersion<1) db.createObjectStore("items",{keyPath:"id"}).createIndex("identity","identity",{unique:true});
      let files;
      if(event.oldVersion<2) files=db.createObjectStore("attachments",{keyPath:"id"});
      if(event.oldVersion===1 && files){
        const cursor=req.transaction.objectStore("items").openCursor();
        cursor.onsuccess=()=>{
          const row=cursor.result;
          if(!row)return;
          const item=row.value;
          if(item.attachment){
            files.add({id:item.id,file:item.attachment});
            item.filename=item.attachment.name;
            item.hasFile=true;
            delete item.attachment;
            row.update(item);
          }
          row.continue();
        };
      }
      if(event.oldVersion<3 && !db.objectStoreNames.contains("handles")) {
        db.createObjectStore("handles",{keyPath:"id"});
      }
    };
    req.onblocked=()=>message("ほかのタブでFolioを閉じると資料庫を更新できます。");
    req.onsuccess=()=>{
      const db=req.result;
      db.onversionchange=()=>{db.close();dbPromise=null;};
      resolve(db);
    };
    req.onerror=()=>{dbPromise=null; reject(req.error);};
  });
  return dbPromise;
}
async function transact(mode, execute, stores="items") {
  const db=await database();
  return new Promise((resolve,reject)=>{
    const tx=db.transaction(stores,mode);
    let result;
    execute(tx.objectStore(Array.isArray(stores)?stores[0]:stores), value=>{result=value;}, tx);
    tx.oncomplete=()=>resolve(result);
    tx.onabort=()=>reject(tx.error || Error("保存が中断されました"));
  });
}
const all=()=>transact("readonly",(store,done)=>{const req=store.getAll();req.onsuccess=()=>done(req.result);});
export async function listSavedItems() {
  try {
    return (await all()).filter(item => !item.removedAt);
  } catch {
    return [];
  }
}
export async function storyJudgments() {
  const result=new Map();
  for (const item of await all()) {
    if(item.removedAt || !item.url)continue;
    for (const review of item.reviews) {
      const key=reviewKey(item.url);
      if(!result.has(key) || result.get(key).at<=review.at) result.set(key,review);
    }
  }
  return result;
}
export function normalizeURL(input) {
  if (!String(input ?? "").trim()) return "";
  const url=new URL(String(input).trim());
  if (!["https:","http:"].includes(url.protocol)||url.username||url.password) throw Error("http または https のURLを入力してください。");
  return url.href;
}
export function reviewKey(input) {
  const url=new URL(normalizeURL(input));
  url.hash="";
  return url.origin + url.pathname.replace(/\/+$/,"") + url.search;
}
export async function addItem(fields) {
  const url=normalizeURL(fields.url || "");
  const original=(fields.original || "").trim();
  const attachment=fields.attachment;
  if (!url && !original && !attachment) throw Error("URL・本文・ファイルのいずれかが必要です。");
  if (attachment && !["image/png","image/jpeg","image/webp","application/pdf"].includes(attachment.type)) throw Error("PDF・PNG・JPEG・WebPを選んでください。");
  const hashBytes=attachment ? await attachment.arrayBuffer() : new TextEncoder().encode(original || url);
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",hashBytes)),v=>v.toString(16).padStart(2,"0")).join("");
  const item={...fields,url,original,id:crypto.randomUUID(),savedAt:new Date().toISOString(),hash,identity:url || hash,reviews:[]};
  delete item.attachment;
  if(attachment){item.hasFile=true;item.filename=attachment.name;}
  await transact("readwrite",(store,done,tx)=>{
    store.add(item);
    if(attachment)tx.objectStore("attachments").add({id:item.id,file:attachment});
  },["items","attachments"]);
  return item;
}

export async function upsertItemMemo(fields) {
  try {
    const item = await addItem(fields);
    return { item, updated: false };
  } catch (err) {
    if (err?.name !== "ConstraintError") throw err;
    const targetUrl = normalizeURL(fields.url || "");
    const existing = (await all()).find(i => !i.removedAt && targetUrl && i.url === targetUrl);
    if (!existing) throw err;
    const incomingMemo = String(fields.memo || "").trim();
    if (incomingMemo && !(existing.memo || "").includes(incomingMemo)) {
      existing.memo = existing.memo ? `${existing.memo} | ${incomingMemo}` : incomingMemo;
    }
    await transact("readwrite", store => { store.put(existing); });
    return { item: existing, updated: true };
  }
}

export async function getLinkedFolderName() {
  const handle = await getSavedDirHandle();
  return handle?.name || "";
}

export function buildVerificationPrompt(item) {
  const lines = [
    "以下の情報（特にSNS投稿・二次情報に含まれる主張）について、一次情報に基づく厳密なファクトチェックを行ってください。",
    "",
    "## 検証対象",
    `- タイトル: ${item.title || "（無題）"}`,
    item.author ? `- 投稿者・発信元: ${item.author}` : `- 情報源区分: ${item.kind || "未分類"}`,
    item.url ? `- URL: ${item.url}` : "- URL: なし",
    item.publishedAt ? `- 公開日: ${item.publishedAt}` : "- 公開日: 不明",
    item.original ? `- 原文・投稿本文:\n"""\n${item.original}\n"""` : "",
    item.analysis ? `- 編集要約・メモ上の主張: ${item.analysis}` : "",
    item.memo ? `- 補足メモ: ${item.memo}` : "",
    "",
    "## 調査・出力手順",
    "1. **主張の分解**: 本文に含まれる個別の主張を「事実」「解釈」「予測」「意見」に分解してください。",
    "2. **一次情報の探索**: 官公庁・企業IR・査読論文・公式統計・公式発表などの一次資料を特定し、URLと該当箇所を明記してください。",
    "3. **反証・文脈の確認**: 切り取り、前提条件の欠落、数値の誤読、よくある誤解がないか検証してください。",
    `4. **総合判定**: 次の5段階から最も適切な判定を1つ選び、根拠を簡潔にまとめてください。`,
    `   - 判定基準: ${judgments.join(" / ")}`,
    "5. **未確認事項**: 一次情報で確認できなかった点や、今後の続報で確認すべき指標を列挙してください。",
  ];
  return lines.filter(line => line !== "").join("\n");
}

function yamlScalar(value) {
  return `"${String(value ?? "").replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\r?\n/g, " ")}"`;
}

export function obsidianFilename(item) {
  const rawDate = item.publishedAt || (item.savedAt ? jstDate(new Date(item.savedAt)) : jstDate());
  const date = /^\d{4}-\d{2}-\d{2}/.test(rawDate) ? rawDate.slice(0, 10) : jstDate();
  const raw = String(item.title || "folio-note")
    .replace(/[\\/:*?"<>|#^[\]]+/g, " ")
    .replace(/\s+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return `${date}_${raw || "folio-note"}.md`;
}

export function formatObsidianMarkdown(item) {
  const reviews = Array.isArray(item.reviews) ? item.reviews : [];
  const latest = reviews.at(-1);
  const isX = item.sourceType === "x" || /https?:\/\/(?:x|twitter)\.com\//i.test(item.url || "") || item.kind === "SNS・個人投稿";
  const type = isX ? "x-post" : item.url ? "article" : "note";
  const status = latest ? "verified" : "unverified";
  const verdict = latest ? latest.judgment : "未検証";
  const tagSet = new Set(["folio", isX ? "x-factcheck" : "source"]);
  if (item.kind) tagSet.add(String(item.kind).replace(/\s+/g, "-"));
  for (const part of String(item.memo || "").split(/[|,、#\s]+/)) {
    const clean = part.trim();
    if (clean && clean.length <= 24 && !clean.includes(":")) tagSet.add(clean);
  }
  const tagsYaml = [...tagSet].slice(0, 8).map(t => `  - ${yamlScalar(t)}`).join("\n");
  const frontmatter = [
    "---",
    `title: ${yamlScalar(item.title || "無題")}`,
    `type: ${yamlScalar(type)}`,
    `status: ${yamlScalar(status)}`,
    `source_url: ${yamlScalar(item.url || "")}`,
    ...(item.author ? [`author: ${yamlScalar(item.author)}`] : []),
    `published: ${yamlScalar(item.publishedAt || "")}`,
    `saved: ${yamlScalar(item.savedAt ? jstDate(new Date(item.savedAt)) : "")}`,
    `kind: ${yamlScalar(item.kind || "")}`,
    `verdict: ${yamlScalar(verdict)}`,
    "tags:",
    tagsYaml,
    "---",
  ].join("\n");

  const sections = [`# ${item.title || "無題"}`];
  if (item.url) sections.push(`- 出典: ${item.url}`);
  if (item.author) sections.push(`- 投稿者: ${item.author}`);
  if (item.original) sections.push(`## 原文・本文\n\n${item.original}`);
  if (item.analysis) sections.push(`## 編集要約・主張\n\n${item.analysis}`);
  if (reviews.length) {
    const list = [...reviews].reverse().map(r => [
      `- **${(r.at || "").slice(0, 10)}** | ${r.claimType || "事実"} | **${r.judgment}**`,
      `  - 主張: ${r.claim}`,
      `  - 理由: ${r.reason}`,
      ...(r.evidence ? [`  - 根拠: ${r.evidence}`] : []),
    ].join("\n")).join("\n");
    sections.push(`## 検証履歴\n\n${list}`);
  } else {
    sections.push("## 検証履歴\n\n- 未検証");
  }
  if (item.memo) sections.push(`## メモ\n\n${item.memo}`);
  sections.push("## 関連リンク\n\n- [[Folio]]\n- [[00 Inbox]]\n- [[]]");
  return `${frontmatter}\n\n${sections.join("\n\n")}\n`;
}

function download(blob,name) {
  const u=URL.createObjectURL(blob);
  const a=document.createElement("a");a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1500);
}

export async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.append(ta);
  ta.select();
  document.execCommand("copy");
  ta.remove();
}

async function getSavedDirHandle() {
  try {
    const row = await transact("readonly", (store, done) => {
      const req = store.get("obsidian-dir");
      req.onsuccess = () => done(req.result);
    }, "handles");
    return row?.handle || null;
  } catch {
    return null;
  }
}

async function saveDirHandle(handle) {
  try {
    await transact("readwrite", store => {
      store.put({ id: "obsidian-dir", handle });
    }, "handles");
  } catch {}
}

async function ensureWritePermission(handle) {
  if (!handle) return false;
  if (typeof handle.queryPermission === "function") {
    if ((await handle.queryPermission({ mode: "readwrite" })) === "granted") return true;
  }
  if (typeof handle.requestPermission === "function") {
    return (await handle.requestPermission({ mode: "readwrite" })) === "granted";
  }
  return true;
}

async function exportItemToObsidian(item, forcePick = false) {
  const markdown = formatObsidianMarkdown(item);
  const filename = obsidianFilename(item);
  const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
  if (typeof window !== "undefined" && typeof window.showDirectoryPicker === "function") {
    try {
      let handle = forcePick ? null : await getSavedDirHandle();
      if (!handle) {
        handle = await window.showDirectoryPicker({ id: "folio-obsidian", mode: "readwrite" });
        await saveDirHandle(handle);
      }
      const allowed = await ensureWritePermission(handle);
      if (!allowed) throw Error("permission-denied");
      // Never overwrite existing Vault files (AGENTS.md rule)
      try {
        await handle.getFileHandle(filename, { create: false });
        return { mode: "skipped", filename, folder: handle.name || "選択フォルダ" };
      } catch (probeErr) {
        if (probeErr?.name !== "NotFoundError") throw probeErr;
      }
      const fileHandle = await handle.getFileHandle(filename, { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(markdown);
      await writable.close();
      return { mode: "fs", filename, folder: handle.name || "選択フォルダ" };
    } catch (err) {
      if (err?.name === "AbortError") return { mode: "cancelled", filename };
      download(blob, filename);
      return { mode: "download", filename };
    }
  }
  download(blob, filename);
  return { mode: "download", filename };
}

export async function tryAutoExportToObsidian(item, { allowPrompt = true } = {}) {
  if (!getObsidianAutoExport()) return { mode: "disabled" };
  if (typeof window === "undefined" || typeof window.showDirectoryPicker !== "function") {
    return { mode: "unsupported" };
  }
  const filename = obsidianFilename(item);
  try {
    const handle = await getSavedDirHandle();
    if (!handle) return { mode: "unlinked", filename };
    let allowed = false;
    if (typeof handle.queryPermission === "function") {
      allowed = (await handle.queryPermission({ mode: "readwrite" })) === "granted";
    }
    if (!allowed && allowPrompt) {
      allowed = await ensureWritePermission(handle);
    }
    if (!allowed) return { mode: "denied", filename };
    try {
      await handle.getFileHandle(filename, { create: false });
      return { mode: "skipped", filename, folder: handle.name || "選択フォルダ" };
    } catch (probeErr) {
      if (probeErr?.name !== "NotFoundError") throw probeErr;
    }
    const markdown = formatObsidianMarkdown(item);
    const fileHandle = await handle.getFileHandle(filename, { create: true });
    const writable = await fileHandle.createWritable();
    await writable.write(markdown);
    await writable.close();
    return { mode: "fs", filename, folder: handle.name || "選択フォルダ" };
  } catch (err) {
    if (err?.name === "AbortError") return { mode: "cancelled", filename };
    return { mode: "error", filename };
  }
}

export function notebookView() {
  const supportsFS = typeof window !== "undefined" && typeof window.showDirectoryPicker === "function";
  const inboxPath = getObsidianInboxPath();
  return `<div class="page-head"><h1 tabindex="-1">資料庫</h1><div class="page-actions">${supportsFS ? '<button type="button" class="button" data-obsidian-dir>Obsidianフォルダ設定</button>' : ""}<button type="button" class="button" data-notes-import>資料をインポート</button><input hidden id="notes-import" type="file" accept=".json,application/json"><button type="button" class="button" data-notes-export>資料をエクスポート</button></div></div>
  <div class="obsidian-path-bar panel"><span>Obsidian 保存先メモ: <code>${safe(inboxPath)}</code><span class="linked-folder-badge" data-linked-folder></span></span><button type="button" class="flat compact" data-copy-obsidian-path>パスをコピー</button></div>
  <div class="capture-grid">
    <details class="capture panel"><summary>＋ X投稿を登録（ファクトチェック用）</summary><form id="x-capture-form" class="sheet">
      <div class="form-row"><label class="field">X投稿URL<input name="url" type="url" placeholder="https://x.com/user/status/..."></label><label class="field">投稿者（@handle 等）<input name="author" maxlength="120" placeholder="@example"></label></div>
      <label class="field">投稿本文<textarea name="original" rows="3" required placeholder="検証したいX投稿の本文を貼り付け"></textarea></label>
      <div class="form-row"><label class="field">公開日<input type="date" name="publishedAt"></label><label class="field">タグ・メモ<input name="memo" placeholder="例: AI, 半導体, 要確認"></label></div>
      <p class="form-error" role="alert"></p>
      <button class="button primary">X投稿を登録</button></form></details>
    <details class="capture panel"><summary>＋ 一般資料・PDF・画像を登録</summary><form id="capture-form" class="sheet">
      <label class="field">タイトル<input name="title" required maxlength="240"></label><label class="field">原文URL<input name="url" type="url"></label>
      <label class="field">原文・テキスト<textarea name="original" rows="3"></textarea></label>
      <label class="field">ファイル<input type="file" name="attachment" accept="application/pdf,image/png,image/jpeg,image/webp"></label>
      <div class="form-row"><label class="field">情報源の種類<select name="kind">${kinds.map(k=>`<option>${k}</option>`).join("")}</select></label><label class="field">原文公開日<input type="date" name="publishedAt"></label></div>
      <label class="field">タグ・保存した理由<input name="memo"></label>
      <p class="form-error" role="alert"></p>
      <button class="button primary">登録</button></form></details>
  </div>
  <div class="notes-search"><label class="field">資料を検索<input type="search" id="notes-filter" placeholder="タイトル・原文・投稿者・タグ・主張"></label></div><p id="notes-message" role="status"></p><div id="notes-list"></div>`;
}
function details(item, openId = "") {
  const review=item.reviews.at(-1);
  return `<details class="note-card panel" name="notes" data-note-id="${safe(item.id)}"${openId === item.id ? " open" : ""}><summary><strong>${safe(item.title)}</strong><small>${safe(item.author || item.kind)} · ${review?safe(review.judgment):"未検証"}</small></summary>
  <section class="sheet">
  <div class="note-actions">
    <button type="button" class="button" data-copy-prompt="${safe(item.id)}">検証用プロンプトをコピー</button>
    <button type="button" class="button primary" data-obsidian-export="${safe(item.id)}">Obsidianへ書き出し</button>
    ${item.url ? `<a class="button" href="${safe(item.url)}" target="_blank" rel="noopener noreferrer">原文を開く</a>`:""}
  </div>
  ${item.author?`<p>投稿者　${safe(item.author)}</p>`:""}
  ${item.original?`<p class="original">${safe(item.original)}</p>`:""}
  ${item.analysis?`<p><b>編集要約</b>　${safe(item.analysis)}</p>`:""}
  ${item.memo?`<p>メモ　${safe(item.memo)}</p>`:""}
  ${item.publishedAt?`<p>公開日　${safe(item.publishedAt)}</p>`:""}
  ${item.hasFile?`<button type="button" class="button" data-file="${safe(item.id)}">${safe(item.filename)} を保存</button>`:""}
  <details><summary>主張を検証・追記</summary>
  <form class="review-form sheet" data-id="${safe(item.id)}">
  <label class="field">検証する主張<input required name="claim" value="${safe(item.claim || "")}"></label>
  <div class="form-row"><label class="field">分類<select name="claimType"><option>事実</option><option>解釈</option><option>予測</option><option>意見</option></select></label>
  <label class="field">判定<select name="judgment">${[...judgments].reverse().map(k=>`<option>${k}</option>`).join("")}</select></label></div>
  <label class="field">根拠URL<input type="url" name="evidence"></label><label class="field">理由・反証・未確認事項<textarea name="reason" required></textarea></label>
  <p class="form-error" role="alert"></p>
  <button class="button">検証履歴に追加</button></form></details>
  ${item.reviews.map(r=>`<div class="revision"><small>${safe(r.at.slice(0,10))} · ${safe(r.claimType)} · ${safe(r.judgment)}</small><h3>${safe(r.claim)}</h3><p>${safe(r.reason)}</p>${r.evidence?`<a href="${safe(r.evidence)}" target="_blank" rel="noopener noreferrer">根拠</a>`:""}</div>`).reverse().join("")}
  <button type="button" class="button" data-remove="${safe(item.id)}">資料を削除</button></section></details>`;
}
export async function refreshLinkedFolderBadges() {
  if (typeof document === "undefined") return;
  const name = await getLinkedFolderName();
  for (const el of document.querySelectorAll("[data-linked-folder]")) {
    el.textContent = name ? `（連携中: ${name}）` : "";
  }
}
export async function refreshNotebook(keepOpenId = "") {
  const list=document.querySelector("#notes-list"); if (!list) return;
  const activeOpenId = keepOpenId || list.querySelector("details.note-card[open]")?.dataset.noteId || "";
  try {
    const items=await all(), filter=document.querySelector("#notes-filter")?.value.toLowerCase() || "";
    const trash=items.filter(i=>i.removedAt);
    const found=items.filter(i=>!i.removedAt).filter(i=>[i.title,i.url,i.author,i.original,i.analysis,i.memo,i.kind,...i.reviews.map(r=>r.claim)].join(" ").toLowerCase().includes(filter));
    list.innerHTML=found.sort((a,b)=>b.savedAt.localeCompare(a.savedAt)).map(i=>details(i, activeOpenId)).join("") || '<p class="empty">該当する資料はありません。</p>';
    if(trash.length)list.insertAdjacentHTML("beforeend",`<details class="trash"><summary>ごみ箱（${trash.length}）</summary>${trash.map(i=>`<div><span>${safe(i.title)}</span><button type="button" class="button" data-restore="${safe(i.id)}">復元</button></div>`).join("")}</details>`);
    refreshLinkedFolderBadges();
  }catch{list.textContent="このブラウザで資料庫を開けません。";}
}
let toastTimer;
export function showToast(s) {
  if (typeof document === "undefined" || !s) return;
  const ann = document.querySelector("#announcer");
  if (ann) ann.textContent = s;
  const toast = document.querySelector("#toast");
  if (!toast) return;
  toast.textContent = s;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3200);
}
function notifyNotesChanged() {
  if (typeof document !== "undefined") {
    document.dispatchEvent(new CustomEvent("folio:notes-changed"));
  }
}
function message(s){
  const el=document.querySelector("#notes-message");if(el)el.textContent=s;
  showToast(s);
}
if (typeof document !== "undefined") {
  let filterTimer;
  document.addEventListener("input",e=>{if(e.target.id==="notes-filter"){clearTimeout(filterTimer);filterTimer=setTimeout(()=>refreshNotebook(),180);}});
  document.addEventListener("submit",async e=>{
    const form=e.target;
    if(form.id!=="capture-form" && form.id!=="x-capture-form" && !form.matches(".review-form"))return;
    e.preventDefault();
    const errBox = form.querySelector(".form-error");
    if (errBox) errBox.textContent = "";
    const data=Object.fromEntries(new FormData(form));
    try {
      let openId = "";
      if(form.id==="x-capture-form"){
        const author=(data.author || "").trim();
        const body=(data.original || "").trim();
        const snippet=body.replace(/\s+/g," ").slice(0,36);
        const title=author ? `X投稿（${author}）: ${snippet}` : `X投稿: ${snippet}`;
        const saved = await addItem({
          title,
          url:data.url || "",
          author,
          original:body,
          publishedAt:data.publishedAt || "",
          memo:data.memo || "",
          kind:"SNS・個人投稿",
          sourceType:"x",
        });
        openId = saved.id;
        form.reset();form.closest("details").open=false;
      } else if(form.id==="capture-form"){
        if(!data.attachment?.size) delete data.attachment;
        const saved = await addItem(data);
        openId = saved.id;
        form.reset();form.closest("details").open=false;
      } else {
        data.evidence=normalizeURL(data.evidence);
        if(data.judgment!=="情報不足・確認不能"&&!data.evidence)throw Error("判定の根拠URLを入力してください。");
        openId = form.dataset.id;
        await transact("readwrite",store=>{const req=store.get(form.dataset.id);req.onsuccess=()=>{if(req.result){req.result.reviews.push({...data,at:new Date().toISOString()});store.put(req.result);}};});
      }
      message("保存しました。");await refreshNotebook(openId);notifyNotesChanged();
    } catch(err){
      const msg = err.name==="ConstraintError"?"同じURLまたは内容の資料は登録済みです。":err.message;
      if (errBox) errBox.textContent = msg;
      message(msg);
    }
  });
  document.addEventListener("click",async e=>{
    const button=e.target.closest("[data-file],[data-remove],[data-restore],[data-notes-export],[data-copy-prompt],[data-obsidian-export],[data-obsidian-dir],[data-copy-obsidian-path]");if(!button)return;
    try {
      if(button.hasAttribute("data-copy-obsidian-path")){
        await copyText(getObsidianInboxPath());
        message("Obsidian保存先パスをクリップボードにコピーしました。");
        return;
      }
      if(button.hasAttribute("data-obsidian-dir")){
        if(typeof window.showDirectoryPicker!=="function"){message("このブラウザはフォルダ直接書き出しに非対応のため、ダウンロード方式を使います。");return;}
        const handle=await window.showDirectoryPicker({id:"folio-obsidian",mode:"readwrite"});
        await saveDirHandle(handle);
        refreshLinkedFolderBadges();
        message(`Obsidian書き出し先を「${handle.name}」に設定しました。`);
        return;
      }
      if(button.dataset.copyPrompt){
        const item=await transact("readonly",(store,done)=>{const req=store.get(button.dataset.copyPrompt);req.onsuccess=()=>done(req.result);});
        if(!item)throw Error("資料が見つかりません。");
        await copyText(buildVerificationPrompt(item));
        message("検証用プロンプトをクリップボードにコピーしました。");
        return;
      }
      if(button.dataset.obsidianExport){
        const item=await transact("readonly",(store,done)=>{const req=store.get(button.dataset.obsidianExport);req.onsuccess=()=>done(req.result);});
        if(!item)throw Error("資料が見つかりません。");
        const result=await exportItemToObsidian(item);
        if (result.mode === "cancelled") return;
        if (result.mode === "skipped") {
          message(`「${result.folder}」に同名ファイル（${result.filename}）が既に存在するため、上書きせずスキップしました。`);
        } else if (result.mode === "fs") {
          message(`「${result.folder}」へ ${result.filename} を書き出しました。`);
        } else {
          message(`${result.filename} をダウンロードしました。`);
        }
        return;
      }
      if(button.hasAttribute("data-notes-export")){
        const rows=(await all()).filter(i=>!i.removedAt).map(({hasFile,...item})=>item);
        download(new Blob([JSON.stringify(rows,null,2)],{type:"application/json"}),"folio-notes.json");return;
      }
      if(button.dataset.file){const row=await transact("readonly",(store,done)=>{const req=store.get(button.dataset.file);req.onsuccess=()=>done(req.result);},"attachments");if(!row)throw Error("添付が見つかりません。");download(row.file,row.file.name);return;}
      const restore=button.hasAttribute("data-restore");
      await transact("readwrite",store=>{
        const req=store.get(restore?button.dataset.restore:button.dataset.remove);
        req.onsuccess=()=>{
          const item=req.result;if(!item)return;
          if(restore){delete item.removedAt;item.identity=item.url || item.hash;}
          else {item.removedAt=new Date().toISOString();item.identity="trash:"+item.id;}
          store.put(item);
        };
      });
      await refreshNotebook();notifyNotesChanged();message(restore?"復元しました。":"ごみ箱に移動しました。");
    }catch(err){if(err?.name!=="AbortError")message(err.name==="ConstraintError"?"同じ資料が既に登録されています。":err.message);}
  });

  document.addEventListener("click",event=>{
    if(event.target.closest("[data-notes-import]"))document.querySelector("#notes-import").click();
  });
  document.addEventListener("change",async event=>{
    if(event.target.id!=="notes-import" || !event.target.files.length)return;
    try{
      const rows=JSON.parse(await event.target.files[0].text());
      if(!Array.isArray(rows))throw Error("資料一覧のJSONを選んでください。");
      const items=rows.map(row=>{
        const url=normalizeURL(row.url||"");
        if(typeof row.title!=="string" || typeof row.savedAt!=="string" || !Array.isArray(row.reviews) ||
           !/^[a-f0-9]{64}$/.test(row.hash) || row.identity!==(url||row.hash))throw Error("資料の形式が不正です。");
        const reviews=row.reviews.map(r=>{
          if(typeof r.at!=="string" || typeof r.claim!=="string" || !judgments.includes(r.judgment))throw Error("検証履歴を確認してください。");
          return {...r,evidence:normalizeURL(r.evidence||"")};
        });
        const {attachment,hasFile,removedAt,...metadata}=row;
        return {...metadata,id:crypto.randomUUID(),url,reviews};
      });
      let added=0;
      await transact("readwrite",store=>{
        for(const item of items){
          const request=store.add(item);
          request.onsuccess=()=>added++;
          request.onerror=event=>{if(request.error.name==="ConstraintError"){event.preventDefault();event.stopPropagation();}};
        }
      });
      await refreshNotebook();notifyNotesChanged();
      message(added+" 件を復元、重複 "+(items.length-added)+" 件をスキップしました。");
    }catch(error){message(error.message);}
    event.target.value="";
  });
}
