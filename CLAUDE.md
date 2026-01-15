# CLAUDE.md

AIチャットボックス アプリケーションの仕様書

## プロジェクト概要

Claude APIを使用したWebベースのAIチャットアプリケーション。
リアルタイムストリーミング対応で、会話履歴をMongoDBに保存する。

## 技術スタック

### フロントエンド
- **フレームワーク**: Next.js 14+ (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS

### バックエンド
- **APIフレームワーク**: Hono
- **ORM**: Prisma.js
- **データベース**: MongoDB

### AI
- **API**: Claude API (Anthropic)
- **エージェントフレームワーク**: Mastra

### デプロイ
- **ホスティング**: Vercel

## 機能要件

### 必須機能
- [x] テキストチャット機能
- [x] ストリーミングレスポンス（リアルタイム文字表示）
- [x] Markdown表示対応
- [x] コードブロックのシンタックスハイライト
- [x] 会話履歴のDB保存

### 対象外
- [ ] ユーザー認証
- [ ] 複数スレッド管理
- [ ] 画像・音声対応

## ディレクトリ構成（予定）

```
ai-chat/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx
│   │   ├── page.tsx            # チャットUI
│   │   └── api/
│   │       └── [...route]/     # Hono API routes
│   │           └── route.ts
│   ├── components/
│   │   ├── Chat/
│   │   │   ├── ChatContainer.tsx
│   │   │   ├── MessageList.tsx
│   │   │   ├── MessageItem.tsx
│   │   │   └── ChatInput.tsx
│   │   └── ui/                 # 共通UIコンポーネント
│   ├── lib/
│   │   ├── prisma.ts           # Prismaクライアント
│   │   ├── mastra/             # Mastra設定
│   │   │   ├── index.ts
│   │   │   └── agents/
│   │   └── hono/               # Honoルート定義
│   │       └── index.ts
│   └── types/
│       └── index.ts            # 型定義
├── prisma/
│   └── schema.prisma           # Prismaスキーマ
├── public/
├── .env.local                  # 環境変数
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## データモデル

### Message
```prisma
model Message {
  id        String   @id @default(auto()) @map("_id") @db.ObjectId
  role      String   // "user" | "assistant"
  content   String
  createdAt DateTime @default(now())
}
```

## API エンドポイント

| メソッド | パス | 説明 |
|---------|------|------|
| POST | `/api/chat` | メッセージ送信（ストリーミング） |
| GET | `/api/messages` | 会話履歴取得 |
| DELETE | `/api/messages` | 会話履歴削除 |

## 環境変数

```env
# Claude API
ANTHROPIC_API_KEY=your_api_key

# MongoDB
DATABASE_URL=mongodb+srv://...

# Mastra (必要に応じて)
MASTRA_API_KEY=your_mastra_key
```

## 開発コマンド

```bash
# 依存関係インストール
npm install

# Prismaクライアント生成
npx prisma generate

# 開発サーバー起動
npm run dev

# ビルド
npm run build

# 本番起動
npm start
```

## 主要パッケージ

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "hono": "^4.0.0",
    "@prisma/client": "^5.0.0",
    "@mastra/core": "latest",
    "@anthropic-ai/sdk": "latest",
    "react-markdown": "^9.0.0",
    "react-syntax-highlighter": "^15.0.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "prisma": "^5.0.0",
    "tailwindcss": "^3.0.0",
    "@types/react": "^18.0.0",
    "@types/node": "^20.0.0"
  }
}
```

## 注意事項

- APIキーは絶対にコミットしない（.env.localを使用）
- MongoDBはMongoDB Atlas推奨
- Vercelデプロイ時は環境変数を設定すること
