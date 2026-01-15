# AIチャットボックス アプリケーション - 実行計画

## 概要
Claude APIを使用したWebベースのAIチャットアプリケーションを構築する。

---

## Phase 1: プロジェクト初期化 ✅

- [x] **1.1** Next.js 14プロジェクトを作成（App Router、TypeScript）
- [x] **1.2** Tailwind CSSを設定
- [x] **1.3** 必要なパッケージをインストール
  - hono
  - @prisma/client
  - @mastra/core
  - @anthropic-ai/sdk
  - react-markdown
  - react-syntax-highlighter
- [x] **1.4** TypeScript型定義パッケージをインストール
- [x] **1.5** ディレクトリ構造を作成
- [x] **1.6** `.env.local`ファイルを作成（環境変数テンプレート）

---

## Phase 2: データベース設定 ✅

- [x] **2.1** Prismaを初期化
- [x] **2.2** `schema.prisma`でMessageモデルを定義
- [x] **2.3** MongoDB Atlas接続を設定（DATABASE_URL）
- [x] **2.4** Prismaクライアントを生成
- [x] **2.5** `lib/prisma.ts`にPrismaクライアントシングルトンを作成

---

## Phase 3: バックエンドAPI開発 ✅

- [x] **3.1** Honoアプリケーションを設定（`lib/hono/index.ts`）
- [x] **3.2** Next.js App RouterでHonoをマウント（`app/api/[...route]/route.ts`）
- [x] **3.3** Mastraエージェントを設定（`lib/mastra/`）
  - Claude APIとの連携設定
  - ストリーミング対応
- [x] **3.4** APIエンドポイントを実装
  - [x] `POST /api/chat` - メッセージ送信（ストリーミングレスポンス）
  - [x] `GET /api/messages` - 会話履歴取得
  - [x] `DELETE /api/messages` - 会話履歴削除

---

## Phase 4: フロントエンドUI開発 ✅

- [x] **4.1** 共通UIコンポーネントを作成（`components/ui/`）
- [x] **4.2** チャットコンポーネントを作成
  - [x] `ChatContainer.tsx` - メインコンテナ
  - [x] `MessageList.tsx` - メッセージ一覧表示
  - [x] `MessageItem.tsx` - 個別メッセージ表示
  - [x] `ChatInput.tsx` - 入力フォーム
- [x] **4.3** Markdownレンダリングを実装（react-markdown）
- [x] **4.4** コードブロックのシンタックスハイライトを実装（react-syntax-highlighter）
- [x] **4.5** ストリーミングレスポンスの表示処理を実装
- [x] **4.6** メインページ（`app/page.tsx`）を作成

---

## Phase 5: 統合・スタイリング ✅

- [x] **5.1** フロントエンドとバックエンドを統合
- [x] **5.2** Tailwind CSSでUIをスタイリング
  - チャットバブルのデザイン
  - レスポンシブ対応
  - ダークモード対応（オプション）
- [x] **5.3** ローディング状態の表示を実装
- [x] **5.4** エラーハンドリングを実装

---

## Phase 6: テスト・デプロイ

- [ ] **6.1** ローカル環境で動作確認
  - メッセージ送受信
  - ストリーミング表示
  - 履歴保存・取得・削除
- [ ] **6.2** ビルドの確認（`npm run build`）
- [ ] **6.3** Vercelプロジェクトを設定
- [ ] **6.4** 環境変数をVercelに設定
- [ ] **6.5** 本番デプロイ

---

## 環境変数チェックリスト

- [ ] `ANTHROPIC_API_KEY` - Claude APIキー
- [ ] `DATABASE_URL` - MongoDB Atlas接続文字列

---

## 注意事項

- APIキーは絶対にGitにコミットしない
- `.env.local`は`.gitignore`に含める
- MongoDB Atlasの接続IPを許可リストに追加する

---

## 参考コマンド

```bash
# プロジェクト作成
npx create-next-app@latest . --typescript --tailwind --app --src-dir

# パッケージインストール
npm install hono @prisma/client @mastra/core @anthropic-ai/sdk react-markdown react-syntax-highlighter

# 開発用パッケージ
npm install -D prisma @types/react-syntax-highlighter

# Prisma初期化
npx prisma init

# Prismaクライアント生成
npx prisma generate

# 開発サーバー起動
npm run dev
```
