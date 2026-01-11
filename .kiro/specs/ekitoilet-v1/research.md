# Research & Design Decisions

---
**Purpose**: エキトイレ v1.0 の技術設計に向けた調査結果と設計判断を記録
---

## Summary
- **Feature**: ekitoilet-v1
- **Discovery Scope**: Extension（既存DBスキーマを活用した新規フロントエンド機能）
- **Key Findings**:
  - 既存Prismaスキーマに Station, Line, StationLine, Toilet, NearestCar が定義済み
  - 既存パターン（fastify-autoload, SWR, Zod統合）を踏襲可能
  - Geolocation API はブラウザ標準APIで追加ライブラリ不要
  - 多言語対応は next-intl が Next.js 15 App Router と最も相性が良い

## Research Log

### 既存データモデル分析
- **Context**: 要件実現に必要なデータ構造の確認
- **Sources Consulted**: `backend/prisma/schema.prisma`
- **Findings**:
  - Station: 駅情報（name, lat, lon）- 位置情報検索に lat/lon 使用可能
  - Line: 路線情報（name）
  - StationLine: 駅-路線の中間テーブル（displayOrder で路線順序管理）
  - Toilet: トイレ詳細（gateName, isInsideGate, floor, walkingTime, 各種設備フラグ）
  - NearestCar: 至近号車情報（direction, carNumber, formation, isElevator）
- **Implications**:
  - DBスキーマ変更不要
  - BigInt ID は文字列変換が必要（JSON シリアライズ時）

### Geolocation API
- **Context**: 現在地周辺トイレ表示（Requirement 1）の実装方式
- **Sources Consulted**: MDN Web Docs, Can I Use
- **Findings**:
  - `navigator.geolocation.getCurrentPosition()` はすべての主要ブラウザでサポート
  - HTTPS 必須（localhost は例外）
  - 精度オプション: `enableHighAccuracy`, `timeout`, `maximumAge`
  - エラーハンドリング: `PERMISSION_DENIED`, `POSITION_UNAVAILABLE`, `TIMEOUT`
- **Implications**:
  - 追加ライブラリ不要
  - フロントエンドでユーザー位置を取得し、API にクエリパラメータとして送信

### 距離計算アルゴリズム
- **Context**: 半径3km以内のトイレ検索
- **Sources Consulted**: PostgreSQL/Prisma ドキュメント
- **Findings**:
  - Haversine 公式でバックエンドで距離計算
  - Prisma raw query または計算フィールドで実装
  - PostGIS 拡張は過剰（駅数は限定的）
- **Implications**:
  - 単純な Haversine 計算をバックエンドで実装
  - インデックスは lat/lon 複合インデックスで十分

### 多言語対応（i18n）
- **Context**: 日/英/中/韓 4言語対応（Requirement 8）
- **Sources Consulted**: next-intl ドキュメント, Next.js 15 App Router 互換性
- **Findings**:
  - next-intl 4.x が Next.js 15 App Router と最適な統合を提供
  - 駅名・路線名・改札名の翻訳は JSON ファイルで管理
  - URL パス方式（/ja/..., /en/...）またはクッキー方式
- **Implications**:
  - next-intl を採用
  - `/public/locales/{lang}.json` で翻訳データ管理
  - 備考（notes）は翻訳対象外（日本語のまま表示）

### 既存コードパターン
- **Context**: 既存実装パターンの踏襲
- **Sources Consulted**: `backend/src/controller/users/`, `web-frontend/src/app/users/`
- **Findings**:
  - Backend: fastify-autoload + Zod スキーマ + Swagger 自動生成
  - Frontend: SWR + `_components/` パターン + Zod スキーマ駆動 Props
  - コロケーション原則: フック・スキーマは使用箇所と同一ファイル
- **Implications**:
  - 新規 API エンドポイントは同一パターンで実装
  - 新規ページは `_components/` パターンで構成

## Architecture Pattern Evaluation

| Option | Description | Strengths | Risks / Limitations | Notes |
|--------|-------------|-----------|---------------------|-------|
| 既存パターン踏襲 | Fastify + Next.js App Router + SWR | 一貫性、学習コスト低 | なし | 選択 |
| GraphQL 導入 | Apollo Server + Client | 柔軟なクエリ | 過剰設計、学習コスト | 却下 |

## Design Decisions

### Decision: API 設計方針
- **Context**: 8つの要件を満たす API エンドポイント設計
- **Alternatives Considered**:
  1. リソース指向 REST API（/api/lines, /api/stations, /api/toilets）
  2. BFF パターン（画面ごとの専用エンドポイント）
- **Selected Approach**: リソース指向 REST API
- **Rationale**: 既存パターンとの一貫性、Swagger 自動生成との相性、将来的なモバイルアプリ共用
- **Trade-offs**: 画面最適化された単一クエリは不可（複数 API 呼び出しが必要な場合あり）
- **Follow-up**: N+1 問題への注意（Prisma include で解決）

### Decision: 多言語対応実装方式
- **Context**: 4言語サポート（日/英/中/韓）
- **Alternatives Considered**:
  1. next-intl（App Router 最適化）
  2. react-i18next（実績豊富だが App Router 対応は追加設定必要）
  3. 自前実装（Context + JSON）
- **Selected Approach**: next-intl
- **Rationale**: Next.js 15 App Router との公式統合、型安全な翻訳キー
- **Trade-offs**: 追加依存関係
- **Follow-up**: 翻訳 JSON の初期データ準備

### Decision: 位置情報処理
- **Context**: 現在地周辺トイレ検索
- **Alternatives Considered**:
  1. フロントエンドで距離計算（全駅データ取得）
  2. バックエンドで距離計算（座標をクエリパラメータで送信）
- **Selected Approach**: バックエンドで距離計算
- **Rationale**: データ転送量削減、将来的なキャッシュ最適化
- **Trade-offs**: API リクエストに位置情報を含める必要
- **Follow-up**: プライバシーポリシーの明記

## Risks & Mitigations
- **位置情報拒否時の UX**: 路線一覧をデフォルト表示することでフォールバック
- **BigInt シリアライズ**: フロントエンド受け渡し時に文字列変換
- **翻訳データ不足**: 未翻訳項目は日本語フォールバック

## References
- [next-intl Documentation](https://next-intl-docs.vercel.app/)
- [MDN Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API)
- [Haversine Formula](https://en.wikipedia.org/wiki/Haversine_formula)
