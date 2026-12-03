import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { formatObsidianMarkdown, obsidianFilename } from "../dist/notebook.mjs";

export function resolveObsidianOutDir(argDir, env = process.env) {
  const target = String(argDir || env.OBSIDIAN_INBOX_DIR || "").trim();
  if (!target) {
    throw Error("出力先フォルダを指定してください（第2引数、または環境変数 OBSIDIAN_INBOX_DIR を設定）。");
  }
  return path.resolve(target);
}

export async function syncNotesToObsidian(notes, outDir) {
  if (!Array.isArray(notes)) throw Error("folio-notes.json は配列形式である必要があります。");
  const resolvedDir = resolveObsidianOutDir(outDir);
  await mkdir(resolvedDir, { recursive: true });
  const written = [];
  const skipped = [];

  for (const item of notes) {
    if (!item || typeof item !== "object" || item.removedAt) continue;
    const filename = obsidianFilename(item);
    const targetPath = path.join(resolvedDir, filename);
    const markdown = formatObsidianMarkdown(item);
    try {
      await writeFile(targetPath, markdown, { encoding: "utf8", flag: "wx" });
      written.push(filename);
    } catch (err) {
      if (err && err.code === "EEXIST") {
        skipped.push(filename);
      } else {
        throw err;
      }
    }
  }
  return { outDir: resolvedDir, written, skipped };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) {
  const inputPath = process.argv[2];
  const argDir = process.argv[3];
  if (!inputPath) {
    console.error("Usage: OBSIDIAN_INBOX_DIR=/path/to/Vault/00\\ Inbox node scripts/sync-obsidian.mjs <folio-notes.json> [output-dir]");
    process.exit(1);
  }
  try {
    const outDir = resolveObsidianOutDir(argDir);
    const raw = await readFile(path.resolve(inputPath), "utf8");
    const notes = JSON.parse(raw);
    const result = await syncNotesToObsidian(notes, outDir);
    console.log(`Obsidian sync complete -> ${result.outDir}`);
    console.log(`  Written: ${result.written.length}, Skipped (already exists): ${result.skipped.length}`);
  } catch (err) {
    console.error(`sync-obsidian failed: ${err.message}`);
    process.exitCode = 1;
  }
}
