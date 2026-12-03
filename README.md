# Folio — Personal Intelligence Desk

一次情報を読み、検証し、自分の知識ベースへ蓄積するための **ゼロ依存・オフラインファースト PWA ニュース＆リサーチ・デスク** です。

> **Live Demo (GitHub Pages):** `https://<username>.github.io/<repo>/`
> （GitHub Pages 有効化後、ご自身の公開 URL に差し替えてご利用ください）

---

## 設計思想（Why）

1. **ゼロ依存・Vanilla ES Modules**
   外部 npm パッケージ・フロントエンドフレームワーク・ビルドツール・外部フォントを一切使用していません。ブラウザ標準 API と Node.js 標準機能（`fetch`, `fs`, `path`, `crypto`, `node:test`）のみで完結するため、長期運用での依存破損やサプライチェーンリスクを最小化しています。
2. **オフラインファースト＆インストール可能 PWA**
   Service Worker（`dist/sw.js`）によるアプリシェルキャッシュ、`manifest.webmanifest`、およびブラウザ内 IndexedDB により、GitHub Pages 上の静的サイトでありながらアプリとしてインストールでき、オフライン環境でも記事閲覧・資料検索・検証メモ作成が動作します。
3. **ローカルプライバシー設計**
   個人の関心重み（`localStorage`）、資料・添付ファイル・ファクトチェック履歴（IndexedDB）、Obsidian 保存先フォルダハンドルはすべて端末内のみに保持し、外部サーバーへ送信しません。外部 API 取得時も `credentials: "omit"`・`referrerPolicy: "no-referrer"` を徹底しています。
4. **一次情報検証と 7:3 パーソナライズ**
   1記事＝1主所属（`AI・開発` / `経済・経営` / `世界・政策`）＋横断 `tags` で重複を排除。記事への「有益／不要」フィードバックを学習しつつ、**関心スコア上位 7 割 ＋ 未接触だが重要度の高い探索枠 3 割** を組み合わせることで、フィルターバブルを防ぎながら未知領域への視野を保ちます。

---

## システム構成

```mermaid
flowchart LR
    subgraph GHA["GitHub Actions (毎朝 06:30 JST)"]
        A["公開一次ソース 19種<br/>(arXiv / HF / 公式ブログ / 中央銀行 / SEC / EU / UN)"] --> B["scripts/build-edition.mjs<br/>ゼロ依存XML/JSON収集・重複排除・7:3選定・日本語化"]
        P["data/profile.json<br/>関心・探索プロファイル"] --> B
        B --> C["dist/data/edition.json<br/>& dist/fallback.mjs"]
        C --> T["node --test<br/>整合性・セキュリティ検証"]
    end

    subgraph GHP["GitHub Pages (PWA)"]
        T --> D["dist/ 静的配信<br/>Service Worker + Web Manifest"]
    end

    subgraph LOCAL["ユーザー端末（完全ローカル）"]
        D --> E["Folio デスク<br/>3カテゴリ×10本・横ページ送り・4タブ詳細"]
        E -->|"有益 / 不要 / 保存"| F["localStorage & IndexedDB<br/>関心重み・資料庫・検証履歴"]
        F -->|"profile.json 書き出し"| P
        F -->|"File System Access API / DL / CLI"| O["Obsidian Vault<br/>(00 Inbox へ YAML付 Markdown出力)"]
    end
```

---

## 主な機能

- **3カテゴリ × 10本（計30本）の 7:3 ブリーフィング**
  - `AI・開発` / `経済・経営` / `世界・政策` の3タブに各10本を毎朝自動収集・日本語化して配信。
  - 1画面3件ずつの **スクロール不要な横ページ送り**（ページ番号ボタン・キーボード `←` / `→` キー対応）で快適に閲覧できます。
  - 各カードに重要度バッジ（`S`/`A`/`B`）、探索枠ラベル、クリックで1行定義を展開する **専門用語チップ**、`有益` / `不要` フィードバックボタンを配置。
- **記事詳細の4タブ構造**
  - `要点・検証`（確定事実・原題・よくある誤解・根拠リンク）/ `背景・概念`（前提知識・構造式・専門用語）/ `分析・シナリオ`（構造分析・基本/楽観/悲観・影響度）/ `追跡・保存`（チェックリスト指標付きで1クリック資料庫保存）。
- **ブリーフィング JSON 直接読込**
  - 任意の `edition.json` をファイル選択またはテキスト貼り付けでバリデーション後に `localStorage` へ保存し、即座にオフライン閲覧可能。
- **1日1本の必読論文カリキュラム**
  - 思考の仕方コース（16本）・AI/分散基盤コース（15本）を収録。無料公開PDFを優先し、UI から任意のURLへ差し替え（既読キーは元URLで維持）・進捗一覧・ジャンプ・リセットに対応。
- **X投稿ファクトチェック導線 ＆ Obsidian 連携**
  - 「資料庫」から X 投稿を手軽に登録し、ワンクリックで **Deep Research 向けファクトチェック検証プロンプト** をコピー可能。
  - YAML フロントマター（`title`, `type`, `status`, `source_url`, `published`, `verdict`, `tags`）と内部リンク `[[...]]` 付き Markdown を、File System Access API（対応ブラウザ）またはダウンロード／CLIスクリプトで Obsidian の Inbox へ書き出せます。

---

## 開発・テスト・手動更新コマンド

Node.js 22 以上（標準機能のみ、`npm install` 不要）で動作します。

```bash
# 1. 全テストの実行（データ整合性・7:3選定・セキュリティ・Obsidian出力・PWA検証）
node --test

# 2. 最新30本ブリーフィングの手動収集・日本語化（dist/data/edition.json & dist/fallback.mjs 更新）
node scripts/build-edition.mjs

# 3. ローカルプレビュー起動
npx serve dist -l 4173

# 4. 資料庫エクスポート JSON から Obsidian Inbox へ一括書き出し（既存ファイルはスキップ）
OBSIDIAN_INBOX_DIR="/path/to/Obsidian/Vault/00 Inbox" node scripts/sync-obsidian.mjs folio-notes.json
```

> **任意の翻訳品質アップグレード:** `build-edition.mjs` は API キーなしでも自動で日本語翻訳を行いますが、GitHub Actions の Repository Secrets に `GEMINI_API_KEY` を設定すると Gemini API による翻訳へ自動切替されます。

---

## GitHub Pages 公開・PWA インストール

1. GitHub リポジトリの **Settings → Pages → Build and deployment → Source** を **`GitHub Actions`** に設定します。
2. `main` ブランチへプッシュ（または Actions タブから **`Deploy Folio to GitHub Pages`** を手動実行）すると公開されます。
3. 毎朝 **06:30 JST** に `Daily Folio Edition` ワークフローが 30 本収集 → `node --test` → コミット＆プッシュ → Pages デプロイまで自動実行します。
4. 公開された URL を Chrome / Edge / Safari で開き、アドレスバーの「インストール（またはホーム画面に追加）」からスタンドアロン PWA アプリとして利用できます。

---

## License

[MIT](./LICENSE)
