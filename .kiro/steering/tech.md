# Technology Stack

## Architecture

モノレポ構成の3層アーキテクチャ（Backend API / Web Frontend / Mobile Client）

```
ekitoilet-app/
├── backend/          # Fastify REST API
├── web-frontend/     # Next.js 管理画面
└── mobile-client/    # Flutter モバイルアプリ
```

## Core Technologies

### Backend (`/backend`)
- **Language**: TypeScript (ES Modules)
- **Framework**: Fastify 5.x + fastify-type-provider-zod
- **ORM**: Prisma 6.x
- **Database**: PostgreSQL
- **Validation**: Zod 4.x

### Web Frontend (`/web-frontend`)
- **Language**: TypeScript
- **Framework**: Next.js 15.x (App Router, Turbopack)
- **Data Fetching**: SWR 2.x
- **UI**: shadcn/ui + Tailwind CSS 4.x
- **Form**: React Hook Form 7.x + Zod 3.x

### Mobile Client (`/mobile-client`)
- **Framework**: Flutter

## Key Libraries

| Layer | Library | Purpose |
|-------|---------|---------|
| Backend | fastify-autoload | コントローラー自動ロード |
| Backend | @fastify/swagger | OpenAPI自動生成 |
| Frontend | SWR | データフェッチ + キャッシュ |
| Frontend | sonner | トースト通知 |
| Both | Zod | スキーマバリデーション |
| Both | dayjs | 日付処理 |

## Development Standards

### Type Safety
- TypeScript strict mode
- Zodスキーマから型推論（`z.infer<typeof schema>`）
- バックエンドとフロントエンドでスキーマ定義を各自管理

### Code Quality
- Backend: Biome（lint + format）
- Frontend: ESLint + Next.js config

### API Design
- REST API（`/api/` prefix）
- Swagger UI: `http://localhost:3002/docs`
- 書き込み系レスポンスは `{ message: string }` 統一

## Development Environment

### Required Tools
- Node.js 20+
- Docker（PostgreSQL用）

### Common Commands
```bash
# Backend
cd backend
npm run dev           # 開発サーバー（ポート3002）
npm run db:generate   # Prismaクライアント生成
npm run db:migrate    # マイグレーション実行
npm run db:seed       # シードデータ投入

# Frontend
cd web-frontend
npm run dev           # 開発サーバー（ポート3000）
npm run build         # プロダクションビルド
```

## Key Technical Decisions

- **fastify-autoload**: ディレクトリ構造がそのままルーティングになる
- **Zod統合**: リクエスト/レスポンスの型安全性を担保
- **SWR**: データフェッチにmutate機能でキャッシュ更新
- **スキーマ駆動Props**: Zodスキーマからコンポーネントの型を導出

---
_Document standards and patterns, not every dependency_
