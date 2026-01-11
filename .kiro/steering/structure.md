# Project Structure

## Organization Philosophy

- **モノレポ構成**: backend, web-frontend, mobile-client を独立管理
- **ファイルシステムルーティング**: ディレクトリ構造がURLパスに対応
- **コロケーション**: 関連コードは同一ディレクトリに配置（スキーマ、コンポーネント）

## Directory Patterns

### Backend Controller (`/backend/src/controller/`)
**Location**: `controller/{resource}/controller.ts`
**Purpose**: REST APIエンドポイント定義
**Pattern**:
- `_`プレフィックスディレクトリ → URLパラメータ（`_userId/` → `/:userId`）
- 各ディレクトリに `controller.ts` + `schema.ts`

```
controller/
└── users/
    ├── controller.ts      # GET /api/users, POST /api/users
    ├── schema.ts          # リクエスト/レスポンススキーマ
    └── _userId/
        ├── controller.ts  # GET/PUT/DELETE /api/users/:userId
        └── schema.ts
```

### Backend Model (`/backend/src/model/`)
**Location**: `model/{entity}.ts`
**Purpose**: ドメインモデル（Zodスキーマ）のみ
**Note**: ビジネスロジックはcontrollerに記述

### Frontend Page (`/web-frontend/src/app/`)
**Location**: `app/{route}/page.tsx`
**Purpose**: Next.js App Router ページコンポーネント
**Pattern**:
- `_components/` でページ専用コンポーネントを管理
- `[param]` で動的ルート

```
app/
└── users/
    ├── page.tsx           # 一覧ページ + useUsers フック
    ├── _components/       # 一覧ページ専用
    │   ├── UserListHeader.tsx
    │   ├── UserListTable.tsx
    │   └── CreateUserDialog.tsx  # + useCreateUser フック
    └── [userId]/
        ├── page.tsx       # 詳細ページ
        └── _components/   # 詳細ページ専用
            ├── UserInfoCard.tsx
            └── EditUserDialog.tsx
```

### Frontend Schema (`/web-frontend/src/schemas/`)
**Location**: `schemas/{entity}/{operation}.schema.ts`
**Purpose**: API通信用Zodスキーマ + 型エクスポート

```
schemas/
├── error-response.schema.ts
├── pagination.schema.ts
└── user/
    ├── user.schema.ts           # エンティティ定義
    ├── list-users.schema.ts     # 一覧取得
    ├── get-user.schema.ts       # 詳細取得
    ├── create-user.schema.ts    # 作成
    ├── update-user.schema.ts    # 更新
    └── command-response.schema.ts  # 書き込み系共通
```

### Frontend UI Components (`/web-frontend/src/components/ui/`)
**Location**: `components/ui/{component}.tsx`
**Purpose**: shadcn/ui コンポーネント（再利用可能）
**Note**: ビジネスロジックなし、スタイルのみ

## Naming Conventions

- **Files**: kebab-case（`user-list-table.tsx`）またはPascalCase（`UserListTable.tsx`）
- **Components**: PascalCase（`UserListTable`）
- **Functions/Variables**: camelCase（`formatUserResponse`）
- **Schemas**: `{action}{Resource}{Type}Schema`（`listUsersQuerySchema`）
- **Types**: スキーマから推論（`type User = z.infer<typeof userSchema>`）

## Import Organization

```typescript
// Backend: 相対パス、拡張子なし
import { prisma } from "../../database";
import { ServerInstance } from "../../lib/fastify";
import { listUsersQuerySchema } from "./schema";

// Frontend: @/ エイリアス
import { fetcher } from '@/lib/fetcher';
import { userSchema } from '@/schemas/user/user.schema';
import { Button } from '@/components/ui/button';
```

**Path Aliases**:
- `@/`: `web-frontend/src/`

## Code Organization Principles

- **SWRフックのコロケーション**: データフェッチフックは使用するコンポーネントと同一ファイルに定義
- **index.ts禁止**: バレルエクスポートしない、ファイルを直接import
- **ページ専用コンポーネント**: `_components/` は該当ページ専用、共有しない
- **スキーマ駆動**: コンポーネントPropsはZodスキーマから型を導出

---
_Document patterns, not file trees. New files following patterns shouldn't require updates_
