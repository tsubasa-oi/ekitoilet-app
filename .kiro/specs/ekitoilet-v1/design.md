# Technical Design Document: ekitoilet-v1

## Overview

**Purpose**: エキトイレ v1.0 は、東京都区内 JR 駅のトイレ情報を提供し、電車利用者が「降りる前から迷わない」体験を実現する。

**Users**: 電車利用者（通勤・通学・旅行者）、子連れ・車椅子利用者、外国人観光客が、駅到着前にトイレ位置・設備・至近号車を確認する。

**Impact**: 既存の Prisma スキーマ（Station, Line, Toilet, NearestCar）を活用し、新規 REST API エンドポイントと Next.js フロントエンドを追加する。

### Goals
- 現在地から半径3km以内のトイレを距離順で表示
- 路線→駅→トイレの階層的ナビゲーション提供
- 至近号車情報と改札内外の明確な表示
- 設備条件によるフィルタリング機能
- 4言語対応（日/英/中/韓）

### Non-Goals
- トイレ情報の編集・管理機能（管理画面は対象外）
- ユーザー認証・お気に入り機能
- プッシュ通知
- モバイルアプリ（Flutter）の実装

---

## Architecture

### Architecture Pattern & Boundary Map

```mermaid
graph TB
    subgraph Frontend
        HomePage[HomePage]
        LinesPage[LinesPage]
        StationsPage[StationsPage]
        ToiletsPage[ToiletsPage]
        ToiletDetailPage[ToiletDetailPage]
    end

    subgraph Backend
        LinesAPI[Lines Controller]
        StationsAPI[Stations Controller]
        ToiletsAPI[Toilets Controller]
        NearbyAPI[Nearby Controller]
        SearchAPI[Search Controller]
    end

    subgraph Database
        PostgreSQL[(PostgreSQL)]
    end

    HomePage --> NearbyAPI
    HomePage --> LinesAPI
    LinesPage --> LinesAPI
    StationsPage --> StationsAPI
    ToiletsPage --> ToiletsAPI
    ToiletDetailPage --> ToiletsAPI
    HomePage --> SearchAPI

    LinesAPI --> PostgreSQL
    StationsAPI --> PostgreSQL
    ToiletsAPI --> PostgreSQL
    NearbyAPI --> PostgreSQL
    SearchAPI --> PostgreSQL
```

**Architecture Integration**:
- **Selected pattern**: 既存パターン踏襲（Fastify REST API + Next.js App Router + SWR）
- **Domain boundaries**: API は Lines, Stations, Toilets, Nearby, Search の5ドメイン
- **Existing patterns preserved**: fastify-autoload, Zod スキーマ駆動, _components コロケーション
- **New components rationale**: 新規 API エンドポイント5種 + フロントエンドページ5種を追加
- **Steering compliance**: 既存の tech.md, structure.md に準拠

### Technology Stack

| Layer | Choice / Version | Role in Feature | Notes |
|-------|------------------|-----------------|-------|
| Frontend | Next.js 15.x (App Router) | ページルーティング、SSR | Turbopack 使用 |
| Frontend | SWR 2.x | データフェッチ + キャッシュ | 既存パターン |
| Frontend | next-intl 4.x | 多言語対応 | **新規追加** |
| Frontend | shadcn/ui + Tailwind 4.x | UI コンポーネント | 既存パターン |
| Backend | Fastify 5.x | REST API サーバー | 既存パターン |
| Backend | fastify-type-provider-zod | スキーマバリデーション | 既存パターン |
| Data | Prisma 6.x | ORM | 既存パターン |
| Data | PostgreSQL | データストレージ | 既存 |

---

## System Flows

### 現在地周辺トイレ表示フロー

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant Frontend
    participant NearbyAPI
    participant DB

    User->>Browser: アプリを開く
    Browser->>Browser: Geolocation API 呼び出し
    alt 位置情報許可
        Browser->>Frontend: 座標取得成功
        Frontend->>NearbyAPI: GET /api/nearby?lat=x&lon=y&radius=3000&limit=5
        NearbyAPI->>DB: Haversine 距離計算クエリ
        DB-->>NearbyAPI: トイレ一覧
        NearbyAPI-->>Frontend: 距離順ソート済みトイレ
        Frontend-->>User: トイレカード表示
    else 位置情報拒否/失敗
        Browser->>Frontend: エラー
        Frontend-->>User: 路線一覧画面表示
    end
```

### 路線→駅→トイレ ナビゲーションフロー

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant LinesAPI
    participant StationsAPI
    participant ToiletsAPI
    participant DB

    User->>Frontend: 路線一覧画面アクセス
    Frontend->>LinesAPI: GET /api/lines
    LinesAPI->>DB: 路線取得
    DB-->>LinesAPI: Line[]
    LinesAPI-->>Frontend: 路線一覧

    User->>Frontend: 路線選択
    Frontend->>StationsAPI: GET /api/lines/:lineId/stations
    StationsAPI->>DB: 駅取得（displayOrder順）
    DB-->>StationsAPI: Station[] with toiletCount
    StationsAPI-->>Frontend: 駅一覧

    User->>Frontend: 駅選択
    Frontend->>ToiletsAPI: GET /api/stations/:stationId/toilets
    ToiletsAPI->>DB: トイレ取得
    DB-->>ToiletsAPI: Toilet[]
    ToiletsAPI-->>Frontend: トイレ一覧

    User->>Frontend: トイレ選択
    Frontend->>ToiletsAPI: GET /api/toilets/:toiletId
    ToiletsAPI->>DB: トイレ詳細 + NearestCar
    DB-->>ToiletsAPI: Toilet with NearestCar[]
    ToiletsAPI-->>Frontend: トイレ詳細
```

---

## Requirements Traceability

| Requirement | Summary | Components | Interfaces | Flows |
|-------------|---------|------------|------------|-------|
| 1.1-1.4 | 現在地周辺トイレ表示 | HomePage, NearbyController | GET /api/nearby | 現在地周辺フロー |
| 2.1-2.2 | 路線一覧表示 | LinesPage, LinesController | GET /api/lines | ナビゲーションフロー |
| 3.1-3.3 | 駅一覧表示 | StationsPage, StationsController | GET /api/lines/:lineId/stations | ナビゲーションフロー |
| 4.1-4.4 | トイレ一覧表示 | ToiletsPage, ToiletsController | GET /api/stations/:stationId/toilets | ナビゲーションフロー |
| 5.1-5.6 | トイレ詳細表示 | ToiletDetailPage, ToiletsController | GET /api/toilets/:toiletId | ナビゲーションフロー |
| 6.1-6.3 | 駅名検索 | SearchBar, SearchController | GET /api/search/stations | - |
| 7.1-7.3 | 条件検索 | FilterPanel, ToiletsController | GET /api/toilets?filters | - |
| 8.1-8.5 | 多言語対応 | next-intl, LocaleSwitcher | - | - |

---

## Components and Interfaces

### Summary Table

| Component | Domain/Layer | Intent | Req Coverage | Key Dependencies | Contracts |
|-----------|--------------|--------|--------------|------------------|-----------|
| NearbyController | Backend/API | 現在地周辺トイレ取得 | 1.1-1.4 | Prisma (P0) | API |
| LinesController | Backend/API | 路線一覧取得 | 2.1-2.2 | Prisma (P0) | API |
| StationsController | Backend/API | 駅一覧取得 | 3.1-3.3 | Prisma (P0) | API |
| ToiletsController | Backend/API | トイレ一覧・詳細取得 | 4.1-4.4, 5.1-5.6, 7.1-7.3 | Prisma (P0) | API |
| SearchController | Backend/API | 駅名検索 | 6.1-6.3 | Prisma (P0) | API |
| HomePage | Frontend/Page | 現在地表示 + 路線一覧 | 1.1-1.4, 2.1-2.2 | SWR (P0), Geolocation (P0) | State |
| LinesPage | Frontend/Page | 路線一覧 | 2.1-2.2 | SWR (P0) | State |
| StationsPage | Frontend/Page | 駅一覧 | 3.1-3.3 | SWR (P0) | State |
| ToiletsPage | Frontend/Page | トイレ一覧 | 4.1-4.4 | SWR (P0) | State |
| ToiletDetailPage | Frontend/Page | トイレ詳細 | 5.1-5.6 | SWR (P0) | State |
| LocaleSwitcher | Frontend/UI | 言語切り替え | 8.5 | next-intl (P0) | State |

---

### Backend / API Layer

#### NearbyController

| Field | Detail |
|-------|--------|
| Intent | 現在地座標から半径内のトイレを距離順で取得 |
| Requirements | 1.1, 1.2, 1.3 |

**Responsibilities & Constraints**
- Haversine 公式で距離計算
- 最大5件、半径3km以内でフィルタ
- 駅情報・設備情報を含めて返却

**Dependencies**
- Inbound: HomePage — 現在地座標送信 (P0)
- Outbound: Prisma — Station, Toilet クエリ (P0)

**Contracts**: API [x]

##### API Contract
| Method | Endpoint | Request | Response | Errors |
|--------|----------|---------|----------|--------|
| GET | /api/nearby | `?lat=number&lon=number&radius=number&limit=number` | NearbyToiletResponse[] | 400 |

```typescript
// Response Schema
interface NearbyToiletResponse {
  toiletId: string;
  stationName: string;
  gateName: string | null;
  isInsideGate: boolean;
  distance: number; // meters
  hasWashlet: boolean;
  hasMultipurpose: boolean;
  babyChanging: BabyChangingAvailability;
  cleanliness: ToiletCleanliness;
}
```

---

#### LinesController

| Field | Detail |
|-------|--------|
| Intent | JR路線一覧を取得 |
| Requirements | 2.1, 2.2 |

**Responsibilities & Constraints**
- 全路線を返却（東京都区内JR限定はシードデータで管理）

**Dependencies**
- Inbound: LinesPage, HomePage — 路線一覧取得 (P0)
- Outbound: Prisma — Line クエリ (P0)

**Contracts**: API [x]

##### API Contract
| Method | Endpoint | Request | Response | Errors |
|--------|----------|---------|----------|--------|
| GET | /api/lines | - | LineResponse[] | - |

```typescript
interface LineResponse {
  lineId: string;
  name: string;
}
```

---

#### StationsController

| Field | Detail |
|-------|--------|
| Intent | 指定路線の駅一覧を displayOrder 順で取得 |
| Requirements | 3.1, 3.2, 3.3 |

**Responsibilities & Constraints**
- StationLine.displayOrder でソート
- 各駅のトイレ数を集計

**Dependencies**
- Inbound: StationsPage — 路線ID送信 (P0)
- Outbound: Prisma — StationLine, Station, Toilet クエリ (P0)

**Contracts**: API [x]

##### API Contract
| Method | Endpoint | Request | Response | Errors |
|--------|----------|---------|----------|--------|
| GET | /api/lines/:lineId/stations | - | StationResponse[] | 404 |

```typescript
interface StationResponse {
  stationId: string;
  name: string;
  toiletCount: number;
}
```

---

#### ToiletsController

| Field | Detail |
|-------|--------|
| Intent | 駅のトイレ一覧・詳細・フィルタリング |
| Requirements | 4.1-4.4, 5.1-5.6, 7.1-7.3 |

**Responsibilities & Constraints**
- 一覧: 改札名、改札内外、階数、徒歩時間、設備アイコン、綺麗度
- 詳細: 全設備情報 + 至近号車情報（路線別）
- フィルタ: 設備条件による AND 検索

**Dependencies**
- Inbound: ToiletsPage, ToiletDetailPage — 駅ID/トイレID送信 (P0)
- Outbound: Prisma — Toilet, NearestCar クエリ (P0)

**Contracts**: API [x]

##### API Contract
| Method | Endpoint | Request | Response | Errors |
|--------|----------|---------|----------|--------|
| GET | /api/stations/:stationId/toilets | `?hasWashlet=bool&hasMultipurpose=bool&...` | ToiletListResponse[] | 404 |
| GET | /api/toilets/:toiletId | - | ToiletDetailResponse | 404 |

```typescript
interface ToiletListResponse {
  toiletId: string;
  gateName: string | null;
  isInsideGate: boolean;
  floor: string | null;
  walkingTime: number | null;
  hasWashlet: boolean;
  hasMultipurpose: boolean;
  babyChanging: BabyChangingAvailability;
  cleanliness: ToiletCleanliness;
}

interface ToiletDetailResponse extends ToiletListResponse {
  maleStalls: number | null;
  maleUrinals: number | null;
  femaleStalls: number | null;
  hasFittingBoard: boolean;
  powderCorner: PowderCornerLevel;
  hasKidsUrinal: boolean;
  hasBabyRoom: boolean;
  notes: string | null;
  nearestCars: NearestCarResponse[];
}

interface NearestCarResponse {
  lineName: string;
  direction: string | null;
  carNumber: number | null;
  formation: number | null;
  isElevator: boolean;
  notes: string | null;
}
```

---

#### SearchController

| Field | Detail |
|-------|--------|
| Intent | 駅名部分一致検索 |
| Requirements | 6.1, 6.2, 6.3 |

**Responsibilities & Constraints**
- 部分一致（contains）で検索
- リアルタイム検索のため軽量レスポンス

**Dependencies**
- Inbound: SearchBar — 検索キーワード送信 (P0)
- Outbound: Prisma — Station クエリ (P0)

**Contracts**: API [x]

##### API Contract
| Method | Endpoint | Request | Response | Errors |
|--------|----------|---------|----------|--------|
| GET | /api/search/stations | `?q=string` | StationSearchResponse[] | 400 |

```typescript
interface StationSearchResponse {
  stationId: string;
  name: string;
}
```

---

### Frontend / Page Layer

#### HomePage

| Field | Detail |
|-------|--------|
| Intent | 現在地周辺トイレ表示 + 路線一覧フォールバック |
| Requirements | 1.1-1.4, 2.1-2.2 |

**Responsibilities & Constraints**
- Geolocation API で位置情報取得
- 許可時: NearbyAPI 呼び出し、トイレカード表示
- 拒否/失敗時: 路線一覧表示

**Dependencies**
- Inbound: User — アプリアクセス (P0)
- Outbound: NearbyAPI, LinesAPI — データ取得 (P0)
- External: Geolocation API — 位置情報取得 (P0)

**Contracts**: State [x]

##### State Management
```typescript
interface HomePageState {
  locationStatus: 'pending' | 'granted' | 'denied' | 'error';
  coordinates: { lat: number; lon: number } | null;
  nearbyToilets: NearbyToiletResponse[] | null;
  lines: LineResponse[] | null;
}
```

**Implementation Notes**
- `useGeolocation` カスタムフックで位置情報管理
- SWR の条件付きフェッチ（座標取得後に NearbyAPI 呼び出し）

---

#### LinesPage, StationsPage, ToiletsPage, ToiletDetailPage

**Summary**: 既存の users ページパターンを踏襲。各ページは `page.tsx` + `_components/` で構成。

| Page | Route | Key Components |
|------|-------|----------------|
| LinesPage | /lines | LineList |
| StationsPage | /lines/[lineId] | StationList |
| ToiletsPage | /stations/[stationId] | ToiletList, FilterPanel |
| ToiletDetailPage | /toilets/[toiletId] | ToiletInfo, NearestCarList |

---

### Frontend / Shared Components

#### SearchBar

| Field | Detail |
|-------|--------|
| Intent | 駅名検索入力 + サジェスト表示 |
| Requirements | 6.1, 6.2, 6.3 |

**Implementation Notes**
- デバウンス処理（300ms）でリアルタイム検索
- 候補選択時に `/stations/[stationId]` へ遷移

#### FilterPanel

| Field | Detail |
|-------|--------|
| Intent | 設備条件フィルタリング UI |
| Requirements | 7.1, 7.2, 7.3 |

**Implementation Notes**
- チェックボックス形式で設備選択
- クリアボタンで全条件解除

#### LocaleSwitcher

| Field | Detail |
|-------|--------|
| Intent | 言語切り替え UI |
| Requirements | 8.5 |

**Implementation Notes**
- next-intl の `useLocale` と `useRouter` で言語切り替え
- ドロップダウンまたはセグメントボタン

---

## Data Models

### Domain Model

```mermaid
erDiagram
    Line ||--o{ StationLine : has
    Station ||--o{ StationLine : has
    Station ||--o{ Toilet : has
    Toilet ||--o{ NearestCar : has
    Line ||--o{ NearestCar : has

    Line {
        BigInt lineId PK
        String name
    }

    Station {
        BigInt stationId PK
        String name
        Decimal lat
        Decimal lon
    }

    StationLine {
        BigInt stationLineId PK
        BigInt stationId FK
        BigInt lineId FK
        Int displayOrder
    }

    Toilet {
        BigInt toiletId PK
        BigInt stationId FK
        String gateName
        Boolean isInsideGate
        String floor
        Int walkingTime
        Int maleStalls
        Int maleUrinals
        Int femaleStalls
        Boolean hasWashlet
        Boolean hasMultipurpose
        Enum babyChanging
        Boolean hasFittingBoard
        Enum powderCorner
        Boolean hasKidsUrinal
        Boolean hasBabyRoom
        Enum cleanliness
        String notes
    }

    NearestCar {
        BigInt nearestCarId PK
        BigInt toiletId FK
        BigInt lineId FK
        String direction
        Int carNumber
        Int formation
        Boolean isElevator
        String notes
    }
```

### Physical Data Model

既存の Prisma スキーマをそのまま使用。変更不要。

**BigInt 変換**: API レスポンスでは文字列に変換（JavaScript の Number 精度制限回避）

---

## Error Handling

### Error Strategy
- ユーザーエラー（400）: バリデーションエラーはフィールド単位で表示
- リソース未検出（404）: 「見つかりませんでした」メッセージ + 前画面へのリンク
- 位置情報エラー: 路線一覧へのフォールバック + エラートースト

### Error Categories and Responses

| Category | Trigger | Response |
|----------|---------|----------|
| 400 Bad Request | 無効なクエリパラメータ | バリデーションエラーメッセージ |
| 404 Not Found | 存在しない路線/駅/トイレ | 「見つかりませんでした」 |
| 位置情報拒否 | PERMISSION_DENIED | 路線一覧表示 + 案内メッセージ |
| 位置情報取得失敗 | POSITION_UNAVAILABLE, TIMEOUT | 路線一覧表示 + エラートースト |

---

## Testing Strategy

### Unit Tests
- Haversine 距離計算関数
- Zod スキーマバリデーション
- フィルタリングロジック

### Integration Tests
- 各 API エンドポイントのリクエスト/レスポンス検証
- Prisma クエリの正確性

### E2E Tests
- 現在地許可→トイレカード表示フロー
- 路線→駅→トイレ→詳細 ナビゲーションフロー
- 検索→駅選択フロー
- フィルタ適用→結果絞り込みフロー
- 言語切り替えフロー

---

## Optional Sections

### Performance & Scalability

- **API 応答時間目標**: 500ms 以内
- **Prisma include**: N+1 問題回避のため積極的に使用
- **SWR キャッシュ**: 路線・駅データは revalidateOnFocus: false で不要な再取得を防止
- **インデックス**: Station.lat, Station.lon への複合インデックス推奨

### Security Considerations

- **位置情報**: HTTPS 必須（プロダクション環境）
- **入力バリデーション**: Zod による厳密なスキーマ検証
- **BigInt ID**: 推測困難だが、認証なしの公開 API のため問題なし
