// Zero-dependency serverless device-to-device profile sync for Folio:
// - Deflate-raw compression via Web CompressionStream (with plain fallback)
// - Base64URL encoding into #sync=<token> hash fragment (never transmitted to servers)
// - ISO/IEC 18004 QR Code (Byte mode, ECC Level L, Versions 1-20) pure-JS SVG renderer

import { normalizeInterestWeights } from "./model.mjs";
import { normalizeTheme, normalizeReadStories, normalizeWatchReminders } from "./features.mjs";

export const SYNC_HASH_PREFIX = "#sync=";
export const MAX_SYNC_TOKEN_LEN = 32768;
export const MAX_SYNC_RAW_BYTES = 131072;
export const MAX_QR_BYTES = 858; // QR Version 20-L Byte-mode capacity

function safeHttpUrl(input) {
  try {
    const u = new URL(String(input || "").trim());
    if (!["https:", "http:"].includes(u.protocol) || u.username || u.password) return "";
    return u.href;
  } catch {
    return "";
  }
}

function bytesToBase64Url(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlToBytes(str) {
  const clean = String(str || "").replace(/-/g, "+").replace(/_/g, "/");
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(clean) || clean.length % 4 === 1) {
    throw Error("同期データの形式が不正です。");
  }
  const pad = clean.length % 4 === 0 ? "" : "=".repeat(4 - (clean.length % 4));
  let binary;
  try {
    binary = atob(clean + pad);
  } catch {
    throw Error("同期データの形式が不正です。");
  }
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) out[i] = binary.charCodeAt(i);
  return out;
}

async function readStreamWithLimit(stream, maxBytes) {
  const reader = stream.getReader();
  const chunks = [];
  let total = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel().catch(() => {});
        throw Error("同期データが大きすぎます。");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return merged;
}

async function deflateRaw(bytes) {
  const cs = new CompressionStream("deflate-raw");
  const writer = cs.writable.getWriter();
  const writePromise = writer.write(bytes).then(() => writer.close());
  const readPromise = readStreamWithLimit(cs.readable, MAX_SYNC_RAW_BYTES);
  const [compressed] = await Promise.all([readPromise, writePromise]);
  return compressed;
}

async function inflateRaw(bytes) {
  const ds = new DecompressionStream("deflate-raw");
  const writer = ds.writable.getWriter();
  try {
    const writePromise = writer.write(bytes).then(() => writer.close()).catch(err => {
      throw err;
    });
    const readPromise = readStreamWithLimit(ds.readable, MAX_SYNC_RAW_BYTES);
    const [raw] = await Promise.all([readPromise, writePromise]);
    return raw;
  } catch (err) {
    await writer.abort().catch(() => {});
    if (err?.message === "同期データが大きすぎます。") throw err;
    throw Error("同期データの展開に失敗しました。");
  }
}

export function normalizeSyncPayload(raw) {
  if (!raw || typeof raw !== "object" || raw.v !== 1) {
    throw Error("対応していない同期データ形式です。");
  }
  const validTopics = ["tech", "economy", "world"];
  const theme = raw.t === undefined ? undefined : normalizeTheme(raw.t);
  const weights = normalizeInterestWeights(raw.w);
  const readStories = normalizeReadStories(raw.rs, 80);
  const watchReminders = normalizeWatchReminders(raw.r).slice(0, 40);

  const paperCourse = typeof raw.pc === "string" && /^[a-z0-9_-]{1,32}$/i.test(raw.pc) ? raw.pc : "";
  const readPapers = Array.isArray(raw.rp)
    ? [...new Set(raw.rp.map(safeHttpUrl).filter(Boolean))].slice(0, 80)
    : [];
  const paperOverrides = {};
  if (raw.po && typeof raw.po === "object") {
    let count = 0;
    for (const [orig, next] of Object.entries(raw.po)) {
      if (count >= 60) break;
      const k = safeHttpUrl(orig);
      const v = safeHttpUrl(next);
      if (k && v) { paperOverrides[k] = v; count += 1; }
    }
  }

  let settings = null;
  if (raw.s && typeof raw.s === "object") {
    const s = raw.s;
    const topic = validTopics.includes(s.topic) ? s.topic : "tech";
    const time = typeof s.time === "string" && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s.time) ? s.time : "07:00";
    const threshold = Number.isInteger(s.threshold) && s.threshold >= 0 && s.threshold <= 100 ? s.threshold : 60;
    const format = s.format === "list" ? "list" : "brief";
    const interests = Array.isArray(s.interests) && s.interests.length === 3 && s.interests.every(n => Number.isInteger(n) && n >= 0 && n <= 10) && s.interests.some(Boolean)
      ? s.interests
      : [5, 3, 2];
    settings = { topic, time, threshold, format, interests };
  }

  const obsidianAuto = raw.oa === undefined ? undefined : Boolean(raw.oa);
  return {
    v: 1,
    t: theme,
    w: weights,
    rs: readStories,
    r: watchReminders,
    pc: paperCourse,
    rp: readPapers,
    po: paperOverrides,
    s: settings,
    oa: obsidianAuto,
  };
}

export function buildSyncPayload({
  theme = "auto",
  weights = {},
  readStories = [],
  watchReminders = [],
  paperCourse = "",
  readPapers = [],
  paperOverrides = {},
  settings = null,
  obsidianAuto = false,
} = {}) {
  const allRem = Array.isArray(watchReminders) ? watchReminders : [];
  const prioritizedReminders = [
    ...allRem.filter(r => r?.status !== "done"),
    ...allRem.filter(r => r?.status === "done"),
  ].slice(0, 30);
  const norm = normalizeSyncPayload({
    v: 1,
    t: theme,
    w: weights,
    rs: readStories.slice(-40),
    r: prioritizedReminders,
    pc: paperCourse,
    rp: readPapers,
    po: paperOverrides,
    s: settings,
    oa: obsidianAuto,
  });
  // Strip empty/default buckets to keep URL / QR code ultra-compact
  const compactWeights = {};
  for (const k of ["topics", "subfields", "tags", "sources", "feedback"]) {
    if (Object.keys(norm.w[k]).length) compactWeights[k] = norm.w[k];
  }
  const out = { v: 1 };
  if (norm.t && norm.t !== "auto") out.t = norm.t;
  if (Object.keys(compactWeights).length) out.w = compactWeights;
  if (norm.rs.length) out.rs = norm.rs;
  if (norm.r.length) out.r = norm.r;
  if (norm.pc) out.pc = norm.pc;
  if (norm.rp.length) out.rp = norm.rp;
  if (Object.keys(norm.po).length) out.po = norm.po;
  if (norm.s) out.s = norm.s;
  if (norm.oa === true) out.oa = 1;
  return out;
}

export async function encodeSyncToken(payload) {
  const validated = buildSyncPayload({
    theme: payload?.t ?? payload?.theme ?? "auto",
    weights: payload?.w ?? payload?.weights ?? {},
    readStories: payload?.rs ?? payload?.readStories ?? [],
    watchReminders: payload?.r ?? payload?.watchReminders ?? [],
    paperCourse: payload?.pc ?? payload?.paperCourse ?? "",
    readPapers: payload?.rp ?? payload?.readPapers ?? [],
    paperOverrides: payload?.po ?? payload?.paperOverrides ?? {},
    settings: payload?.s ?? payload?.settings ?? null,
    obsidianAuto: payload?.oa ?? payload?.obsidianAuto ?? false,
  });
  const jsonBytes = new TextEncoder().encode(JSON.stringify(validated));
  if (typeof CompressionStream === "function") {
    try {
      const compressed = await deflateRaw(jsonBytes);
      if (compressed.byteLength < jsonBytes.byteLength) {
        return `z1.${bytesToBase64Url(compressed)}`;
      }
    } catch {
      // Fall back to plain base64url if deflate fails
    }
  }
  return `j1.${bytesToBase64Url(jsonBytes)}`;
}

export function extractSyncToken(input) {
  const text = String(input || "").trim();
  if (!text) return "";
  const hashIdx = text.indexOf(SYNC_HASH_PREFIX);
  if (hashIdx >= 0) {
    return text.slice(hashIdx + SYNC_HASH_PREFIX.length).split(/[&#\s]/)[0].trim();
  }
  if (/^(?:z1|j1)\.[A-Za-z0-9_-]+$/.test(text)) return text;
  return "";
}

export async function decodeSyncToken(input) {
  const token = extractSyncToken(input);
  if (!token) throw Error("同期URLまたはトークンが見つかりません。");
  if (token.length > MAX_SYNC_TOKEN_LEN) throw Error("同期データが大きすぎます。");
  const dot = token.indexOf(".");
  if (dot <= 0) throw Error("同期データの形式が不正です。");
  const kind = token.slice(0, dot);
  const body = token.slice(dot + 1);
  const bytes = base64UrlToBytes(body);
  let rawBytes;
  if (kind === "z1") {
    if (typeof DecompressionStream !== "function") {
      throw Error("このブラウザは圧縮同期データの展開に対応していません。");
    }
    rawBytes = await inflateRaw(bytes);
  } else if (kind === "j1") {
    if (bytes.byteLength > MAX_SYNC_RAW_BYTES) throw Error("同期データが大きすぎます。");
    rawBytes = bytes;
  } else {
    throw Error("対応していない同期バージョンです。");
  }
  let parsed;
  try {
    parsed = JSON.parse(new TextDecoder().decode(rawBytes));
  } catch {
    throw Error("同期データの形式が不正です。");
  }
  return normalizeSyncPayload(parsed);
}

export function summarizeSyncPayload(payload) {
  const feedbackCount = Object.keys(payload.w?.feedback || {}).length;
  const activeReminders = (payload.r || []).filter(r => r.status !== "done").length;
  return {
    theme: payload.t,
    feedbackCount,
    readStoriesCount: (payload.rs || []).length,
    remindersCount: (payload.r || []).length,
    activeReminders,
    readPapersCount: (payload.rp || []).length,
    overridesCount: Object.keys(payload.po || {}).length,
    hasSettings: Boolean(payload.s),
    obsidianAuto: payload.oa,
  };
}

export function mergeSyncData(local, incoming) {
  const localW = normalizeInterestWeights(local.weights);
  const inW = normalizeInterestWeights(incoming.w);
  const nextWeights = normalizeInterestWeights(localW);
  const localFb = localW.feedback;
  const inFb = inW.feedback;
  let inNew = 0, localOnly = 0, overlap = 0;
  for (const [id, v] of Object.entries(inFb)) {
    if (localFb[id] === undefined) inNew += 1;
    else if (localFb[id] !== v) { inNew += 1; overlap += 1; }
    else overlap += 1;
  }
  for (const id of Object.keys(localFb)) {
    if (inFb[id] === undefined) localOnly += 1;
  }
  const hasIncomingBucketOnly = Object.keys(inFb).length === 0 && ["topics", "subfields", "tags", "sources"].some(b => Object.keys(inW[b]).length > 0);
  if (localOnly === 0 && (inNew > 0 || hasIncomingBucketOnly)) {
    for (const bucket of ["topics", "subfields", "tags", "sources"]) {
      nextWeights[bucket] = { ...inW[bucket] };
    }
  } else if (inNew > 0 || hasIncomingBucketOnly) {
    const clamp = n => Math.max(-10, Math.min(10, n));
    for (const bucket of ["topics", "subfields", "tags", "sources"]) {
      const keys = new Set([...Object.keys(localW[bucket]), ...Object.keys(inW[bucket])]);
      for (const k of keys) {
        const a = localW[bucket][k] || 0;
        const b = inW[bucket][k] || 0;
        let combined;
        if (overlap === 0) combined = clamp(a + b);
        else if (a > 0 && b > 0) combined = Math.max(a, b);
        else if (a < 0 && b < 0) combined = Math.min(a, b);
        else combined = clamp(a + b);
        if (combined === 0) delete nextWeights[bucket][k];
        else nextWeights[bucket][k] = combined;
      }
    }
  }
  for (const [id, fb] of Object.entries(inFb)) {
    nextWeights.feedback[id] = fb;
  }

  const nextReadStories = normalizeReadStories([...(local.readStories || []), ...(incoming.rs || [])], 240);

  const remById = new Map(normalizeWatchReminders(local.watchReminders || []).map(r => [r.id, r]));
  for (const item of normalizeWatchReminders(incoming.r || [])) {
    const prev = remById.get(item.id);
    // Preserve local "done" unless incoming was explicitly snoozed to a strictly later dueDate
    if (prev && prev.status === "done" && item.status !== "done" && item.dueDate <= prev.dueDate) continue;
    remById.set(item.id, item);
  }
  const nextWatchReminders = normalizeWatchReminders([...remById.values()]);

  const nextReadPapers = [...new Set([...(local.readPapers || []), ...(incoming.rp || [])])];
  const nextPaperOverrides = { ...(local.paperOverrides || {}), ...(incoming.po || {}) };

  return {
    theme: incoming.t !== undefined ? incoming.t : (local.theme || "auto"),
    weights: nextWeights,
    readStories: nextReadStories,
    watchReminders: nextWatchReminders,
    paperCourse: incoming.pc || local.paperCourse || "thinking",
    readPapers: nextReadPapers,
    paperOverrides: nextPaperOverrides,
    settings: incoming.s || local.settings || null,
    obsidianAuto: incoming.oa !== undefined ? Boolean(incoming.oa) : Boolean(local.obsidianAuto),
  };
}

// ============================================================================
// Pure Zero-Dependency ISO/IEC 18004 QR Code Generator (Byte mode, ECC L, V1-20)
// ============================================================================

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
{
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i += 1) GF_EXP[i] = GF_EXP[i - 255];
}
function gfMul(a, b) {
  return a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]];
}
function rsGeneratorPoly(degree) {
  let poly = [1];
  for (let i = 0; i < degree; i += 1) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j += 1) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}
function rsComputeRemainder(data, ecLen) {
  const gen = rsGeneratorPoly(ecLen);
  const rem = new Uint8Array(ecLen);
  for (let i = 0; i < data.length; i += 1) {
    const factor = data[i] ^ rem[0];
    for (let j = 0; j < ecLen - 1; j += 1) rem[j] = rem[j + 1];
    rem[ecLen - 1] = 0;
    if (factor !== 0) {
      for (let j = 0; j < ecLen; j += 1) rem[j] ^= gfMul(gen[j + 1], factor);
    }
  }
  return rem;
}

// ISO/IEC 18004 Table 9 — ECC Level L for Versions 1..20
// [totalDataCodewords, ecPerBlock, g1Blocks, g1DataCW, g2Blocks, g2DataCW]
const QR_L_TABLE = [
  null,
  [19, 7, 1, 19, 0, 0],     // V1
  [34, 10, 1, 34, 0, 0],    // V2
  [55, 15, 1, 55, 0, 0],    // V3
  [80, 20, 1, 80, 0, 0],    // V4
  [108, 26, 1, 108, 0, 0],  // V5
  [136, 18, 2, 68, 0, 0],   // V6
  [156, 20, 2, 78, 0, 0],   // V7
  [194, 24, 2, 97, 0, 0],   // V8
  [232, 30, 2, 116, 0, 0],  // V9
  [274, 18, 2, 68, 2, 69],  // V10
  [324, 20, 4, 81, 0, 0],   // V11
  [370, 24, 2, 92, 2, 93],  // V12
  [428, 26, 4, 107, 0, 0],  // V13
  [461, 30, 3, 115, 1, 116],// V14
  [523, 22, 5, 87, 1, 88],  // V15
  [589, 24, 5, 98, 1, 99],  // V16
  [647, 28, 1, 107, 5, 108],// V17
  [721, 30, 5, 120, 1, 121],// V18
  [795, 28, 3, 113, 4, 114],// V19
  [861, 28, 3, 107, 5, 108],// V20
];

// Alignment pattern center positions (ISO/IEC 18004 Annex E, V1..20)
const ALIGN_POS = [
  null,
  [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34],
  [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50],
  [6, 30, 54], [6, 32, 58], [6, 34, 62], [6, 26, 46, 66],
  [6, 26, 48, 70], [6, 26, 50, 74], [6, 30, 54, 78],
  [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90],
];

function bchFormatBits(mask) {
  // ECC Level L indicator = 01 (binary) -> 5-bit data = (0b01 << 3) | mask
  const data = (0b01 << 3) | mask;
  let rem = data << 10;
  for (let i = 14; i >= 10; i -= 1) {
    if (rem & (1 << i)) rem ^= 0x537 << (i - 10);
  }
  return ((data << 10) | rem) ^ 0x5412;
}

function bchVersionBits(version) {
  let rem = version << 12;
  for (let i = 17; i >= 12; i -= 1) {
    if (rem & (1 << i)) rem ^= 0x1f25 << (i - 12);
  }
  return (version << 12) | rem;
}

function selectQrVersion(byteLen) {
  for (let v = 1; v < QR_L_TABLE.length; v += 1) {
    const totalData = QR_L_TABLE[v][0];
    const headerBits = 4 + (v <= 9 ? 8 : 16);
    if (headerBits + byteLen * 8 <= totalData * 8) return v;
  }
  return -1;
}

export function encodeQrMatrix(text) {
  const bytes = new TextEncoder().encode(String(text || ""));
  const version = selectQrVersion(bytes.length);
  if (version < 1) return null;

  const [totalDataCW, ecPerBlock, g1Blocks, g1DataCW, g2Blocks, g2DataCW] = QR_L_TABLE[version];
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i -= 1) bits.push((val >>> i) & 1);
  };
  // Mode 0100 (Byte), Char Count, Data Bytes
  pushBits(0b0100, 4);
  pushBits(bytes.length, version <= 9 ? 8 : 16);
  for (let i = 0; i < bytes.length; i += 1) pushBits(bytes[i], 8);
  // Terminator & byte alignment
  const maxBits = totalDataCW * 8;
  const term = Math.min(4, maxBits - bits.length);
  pushBits(0, term);
  while (bits.length % 8 !== 0) bits.push(0);
  const dataCW = [];
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j += 1) b = (b << 1) | bits[i + j];
    dataCW.push(b);
  }
  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (dataCW.length < totalDataCW) {
    dataCW.push(padBytes[padIdx]);
    padIdx ^= 1;
  }

  // Split into RS blocks & interleave
  const dataBlocks = [];
  const ecBlocks = [];
  let pos = 0;
  for (let b = 0; b < g1Blocks; b += 1) {
    const slice = dataCW.slice(pos, pos + g1DataCW);
    pos += g1DataCW;
    dataBlocks.push(slice);
    ecBlocks.push(rsComputeRemainder(slice, ecPerBlock));
  }
  for (let b = 0; b < g2Blocks; b += 1) {
    const slice = dataCW.slice(pos, pos + g2DataCW);
    pos += g2DataCW;
    dataBlocks.push(slice);
    ecBlocks.push(rsComputeRemainder(slice, ecPerBlock));
  }

  const finalCW = [];
  const maxDataLen = Math.max(g1DataCW, g2DataCW);
  for (let i = 0; i < maxDataLen; i += 1) {
    for (let b = 0; b < dataBlocks.length; b += 1) {
      if (i < dataBlocks[b].length) finalCW.push(dataBlocks[b][i]);
    }
  }
  for (let i = 0; i < ecPerBlock; i += 1) {
    for (let b = 0; b < ecBlocks.length; b += 1) finalCW.push(ecBlocks[b][i]);
  }

  const size = version * 4 + 17;
  const mod = Array.from({ length: size }, () => new Uint8Array(size));
  const isFunc = Array.from({ length: size }, () => new Uint8Array(size));
  const setFunc = (r, c, dark) => {
    if (r < 0 || c < 0 || r >= size || c >= size) return;
    mod[r][c] = dark ? 1 : 0;
    isFunc[r][c] = 1;
  };

  // Finder patterns + separators
  const drawFinder = (tr, tc) => {
    for (let dr = -1; dr <= 7; dr += 1) {
      for (let dc = -1; dc <= 7; dc += 1) {
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const dark = inOuter && (
          dr === 0 || dr === 6 || dc === 0 || dc === 6 ||
          (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)
        );
        setFunc(tr + dr, tc + dc, dark);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i += 1) {
    setFunc(6, i, i % 2 === 0);
    setFunc(i, 6, i % 2 === 0);
  }

  // Alignment patterns
  const centers = ALIGN_POS[version];
  for (let i = 0; i < centers.length; i += 1) {
    for (let j = 0; j < centers.length; j += 1) {
      const cr = centers[i], cc = centers[j];
      if ((i === 0 && j === 0) || (i === 0 && j === centers.length - 1) || (i === centers.length - 1 && j === 0)) continue;
      for (let dr = -2; dr <= 2; dr += 1) {
        for (let dc = -2; dc <= 2; dc += 1) {
          const dist = Math.max(Math.abs(dr), Math.abs(dc));
          setFunc(cr + dr, cc + dc, dist === 0 || dist === 2);
        }
      }
    }
  }

  // Dark module + reserve format info areas
  setFunc(4 * version + 9, 8, true);
  for (let i = 0; i <= 8; i += 1) {
    if (!isFunc[8][i]) setFunc(8, i, false);
    if (!isFunc[i][8]) setFunc(i, 8, false);
  }
  for (let i = size - 8; i < size; i += 1) {
    if (!isFunc[8][i]) setFunc(8, i, false);
    if (!isFunc[i][8]) setFunc(i, 8, false);
  }

  // Version info (V7+)
  if (version >= 7) {
    const vBits = bchVersionBits(version);
    for (let i = 0; i < 18; i += 1) {
      const dark = Boolean((vBits >>> i) & 1);
      const r = Math.floor(i / 3);
      const c = size - 11 + (i % 3);
      setFunc(r, c, dark);
      setFunc(c, r, dark);
    }
  }

  // Place data bits zig-zag
  const bitStream = [];
  for (const byte of finalCW) {
    for (let b = 7; b >= 0; b -= 1) bitStream.push((byte >>> b) & 1);
  }
  let bitIdx = 0;
  let upward = true;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < size; step += 1) {
      const r = upward ? size - 1 - step : step;
      for (let dc = 0; dc < 2; dc += 1) {
        const c = right - dc;
        if (!isFunc[r][c]) {
          mod[r][c] = bitIdx < bitStream.length ? bitStream[bitIdx++] : 0;
        }
      }
    }
    upward = !upward;
  }

  const maskFns = [
    (r, c) => (r + c) % 2 === 0,
    (r) => r % 2 === 0,
    (_, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
    (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
  ];

  const writeFormat = (grid, maskIdx) => {
    const fmt = bchFormatBits(maskIdx);
    // Around top-left finder
    for (let i = 0; i <= 5; i += 1) grid[8][i] = (fmt >>> (14 - i)) & 1;
    grid[8][7] = (fmt >>> 8) & 1;
    grid[8][8] = (fmt >>> 7) & 1;
    grid[7][8] = (fmt >>> 6) & 1;
    for (let i = 0; i <= 5; i += 1) grid[5 - i][8] = (fmt >>> (5 - i)) & 1;
    // Bottom-left & top-right
    for (let i = 0; i <= 6; i += 1) grid[size - 1 - i][8] = (fmt >>> (14 - i)) & 1;
    for (let i = 0; i <= 7; i += 1) grid[8][size - 8 + i] = (fmt >>> (7 - i)) & 1;
  };

  const penaltyScore = grid => {
    let score = 0;
    // Rule 1: adjacent runs >= 5
    for (let r = 0; r < size; r += 1) {
      let runR = 1, runC = 1;
      for (let c = 1; c < size; c += 1) {
        if (grid[r][c] === grid[r][c - 1]) {
          runR += 1;
          if (runR === 5) score += 3;
          else if (runR > 5) score += 1;
        } else runR = 1;
        if (grid[c][r] === grid[c - 1][r]) {
          runC += 1;
          if (runC === 5) score += 3;
          else if (runC > 5) score += 1;
        } else runC = 1;
      }
    }
    // Rule 2: 2x2 blocks
    for (let r = 0; r < size - 1; r += 1) {
      for (let c = 0; c < size - 1; c += 1) {
        const v = grid[r][c];
        if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) score += 3;
      }
    }
    // Rule 3: finder-like 1:1:3:1:1 + 4 light modules (+40 each)
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c <= size - 11; c += 1) {
        const rowA = grid[r][c] && !grid[r][c + 1] && grid[r][c + 2] && grid[r][c + 3] && grid[r][c + 4] && !grid[r][c + 5] && grid[r][c + 6] && !grid[r][c + 7] && !grid[r][c + 8] && !grid[r][c + 9] && !grid[r][c + 10];
        const rowB = !grid[r][c] && !grid[r][c + 1] && !grid[r][c + 2] && !grid[r][c + 3] && grid[r][c + 4] && !grid[r][c + 5] && grid[r][c + 6] && grid[r][c + 7] && grid[r][c + 8] && !grid[r][c + 9] && grid[r][c + 10];
        if (rowA || rowB) score += 40;
        const colA = grid[c][r] && !grid[c + 1][r] && grid[c + 2][r] && grid[c + 3][r] && grid[c + 4][r] && !grid[c + 5][r] && grid[c + 6][r] && !grid[c + 7][r] && !grid[c + 8][r] && !grid[c + 9][r] && !grid[c + 10][r];
        const colB = !grid[c][r] && !grid[c + 1][r] && !grid[c + 2][r] && !grid[c + 3][r] && grid[c + 4][r] && !grid[c + 5][r] && grid[c + 6][r] && grid[c + 7][r] && grid[c + 8][r] && !grid[c + 9][r] && grid[c + 10][r];
        if (colA || colB) score += 40;
      }
    }
    // Rule 4: dark ratio balance
    let dark = 0;
    for (let r = 0; r < size; r += 1) for (let c = 0; c < size; c += 1) dark += grid[r][c];
    const k = Math.floor(Math.abs((dark * 100) / (size * size) - 50) / 5);
    score += k * 10;
    return score;
  };

  let bestGrid = null;
  let bestScore = Infinity;
  let bestMask = 0;
  for (let m = 0; m < 8; m += 1) {
    const fn = maskFns[m];
    const cand = mod.map((row, r) => {
      const next = new Uint8Array(row);
      for (let c = 0; c < size; c += 1) {
        if (!isFunc[r][c] && fn(r, c)) next[c] ^= 1;
      }
      return next;
    });
    writeFormat(cand, m);
    const sc = penaltyScore(cand);
    if (sc < bestScore) {
      bestScore = sc;
      bestGrid = cand;
      bestMask = m;
    }
  }

  return { version, size, mask: bestMask, modules: bestGrid };
}

export function generateQrSvg(text, { quietZone = 4 } = {}) {
  const qr = encodeQrMatrix(text);
  if (!qr) return null;
  const total = qr.size + quietZone * 2;
  const parts = [];
  for (let r = 0; r < qr.size; r += 1) {
    let c = 0;
    while (c < qr.size) {
      if (!qr.modules[r][c]) { c += 1; continue; }
      const start = c;
      while (c < qr.size && qr.modules[r][c]) c += 1;
      parts.push(`M${start + quietZone},${r + quietZone}h${c - start}v1h-${c - start}z`);
    }
  }
  return {
    version: qr.version,
    size: qr.size,
    svg: `<svg class="sync-qr-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges" role="img" aria-label="端末間同期QRコード"><rect width="${total}" height="${total}" fill="#ffffff"/><path fill="#111111" d="${parts.join("")}"/></svg>`,
  };
}
