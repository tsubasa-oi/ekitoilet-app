# Requirements Document

## Introduction

エキトイレ v1.0 は、東京都区内のJR駅トイレ情報を検索・確認できるWebアプリケーションです。「電車を降りる前から迷わない」をコンセプトに、至近号車情報と改札内外の明記を必須とし、電車利用者が目的駅のトイレに効率的にアクセスできるようサポートします。

### 対象ユーザー
- 電車利用者（通勤・通学・旅行者）
- 子連れ・車椅子利用者
- 外国人観光客

### 対象路線
山手線、中央線快速、中央・総武線各停、京浜東北線、埼京線、湘南新宿ライン、上野東京ライン、常磐線、総武線快速、横須賀線、京葉線

---

## Requirements

### Requirement 1: 現在地周辺トイレ表示

**Objective:** As a 電車利用者, I want 現在地から近いトイレを素早く見つけたい, so that 急いでいる時でも最寄りのトイレにアクセスできる

#### Acceptance Criteria
1. When ユーザーが位置情報許可済みでアプリを開いた時, the システム shall 半径3km以内の駅トイレを最大5件、距離順（近い順）で表示する
2. When トイレカードを表示する時, the システム shall 駅名、改札名、改札内外、距離、主要設備アイコンを含める
3. If ユーザーが位置情報を拒否した場合, then the システム shall 路線一覧画面をデフォルト表示する
4. If 位置情報取得に失敗した場合, then the システム shall エラーメッセージを表示し、路線一覧画面にフォールバックする

---

### Requirement 2: 路線一覧表示

**Objective:** As a 電車利用者, I want 路線から駅を探したい, so that 利用する路線のトイレ情報を確認できる

#### Acceptance Criteria
1. When ユーザーが路線一覧画面にアクセスした時, the システム shall 東京都区内のJR全路線を一覧表示する
2. When ユーザーが路線をタップした時, the システム shall その路線の駅一覧画面に遷移する

---

### Requirement 3: 駅一覧表示

**Objective:** As a 電車利用者, I want 路線上の駅を順番に確認したい, so that 目的の駅を見つけやすい

#### Acceptance Criteria
1. When ユーザーが路線を選択した時, the システム shall その路線の全駅を実際の路線順（displayOrder）で一覧表示する
2. When 駅を表示する時, the システム shall 駅名とトイレ数を表示する
3. When ユーザーが駅をタップした時, the システム shall その駅のトイレ一覧画面に遷移する

---

### Requirement 4: トイレ一覧表示

**Objective:** As a 電車利用者, I want 駅のトイレ一覧を確認したい, so that どのトイレを使うか判断できる

#### Acceptance Criteria
1. When ユーザーが駅を選択した時, the システム shall その駅の全トイレを一覧表示する
2. When トイレを表示する時, the システム shall 改札名、改札内外、階数、徒歩時間（秒）を表示する
3. When トイレを表示する時, the システム shall 主要設備アイコン（ウォシュレット、多機能、おむつ台等）を表示する
4. When トイレを表示する時, the システム shall 綺麗度を視覚的に表示する

---

### Requirement 5: トイレ詳細表示

**Objective:** As a 電車利用者, I want トイレの詳細情報を確認したい, so that 自分のニーズに合うトイレかどうか判断できる

#### Acceptance Criteria
1. When ユーザーがトイレを選択した時, the システム shall トイレの基本情報（改札名、改札内外、階数、徒歩時間）を表示する
2. When トイレ詳細を表示する時, the システム shall 個室数（男性個室、男性小便器、女性個室）を表示する
3. When トイレ詳細を表示する時, the システム shall 全設備情報を表示する（ウォシュレット、多機能トイレ、おむつ交換台と設置場所区分、着替えボード、パウダーコーナーと規模、子ども用小便器、ベビールーム）
4. When トイレ詳細を表示する時, the システム shall 綺麗度を表示する
5. When トイレ詳細を表示する時, the システム shall 至近号車情報を路線別に表示する（方面、号車、編成、エレベーター有無）
6. Where 備考が存在する場合, the システム shall 備考を表示する

---

### Requirement 6: 駅名検索

**Objective:** As a 電車利用者, I want 駅名で直接検索したい, so that 素早く目的の駅を見つけられる

#### Acceptance Criteria
1. When ユーザーが検索バーにテキストを入力した時, the システム shall マッチする駅候補をリアルタイムで表示する
2. When 検索を実行する時, the システム shall 部分一致で検索する
3. When ユーザーが候補を選択した時, the システム shall その駅のトイレ一覧画面に遷移する

---

### Requirement 7: 条件検索（設備フィルタリング）

**Objective:** As a 特定のニーズを持つ利用者, I want 設備条件でトイレを絞り込みたい, so that 必要な設備があるトイレだけを見つけられる

#### Acceptance Criteria
1. When ユーザーが設備フィルタを適用した時, the システム shall 選択された全条件に一致するトイレのみを表示する
2. When 複数のフィルタ条件が選択された時, the システム shall AND検索を実行する
3. When ユーザーがフィルタクリアを選択した時, the システム shall 全フィルタ条件を解除し、全トイレを表示する

---

### Requirement 8: 多言語対応

**Objective:** As a 外国人観光客, I want 母国語でアプリを使いたい, so that トイレ情報を理解できる

#### Acceptance Criteria
1. The システム shall 日本語（デフォルト）、英語、中国語（簡体字）、韓国語に対応する
2. When ユーザーが言語を切り替えた時, the システム shall 全UIラベル・ボタンを選択言語で表示する
3. When ユーザーが言語を切り替えた時, the システム shall 駅名、路線名、改札名を選択言語で表示する
4. While 言語が切り替えられている間, the システム shall 備考（notes）は日本語のまま表示する
5. The システム shall 言語切り替えUIを提供する

---

## Non-Functional Requirements

### NFR-1: パフォーマンス

1. The システム shall API応答時間を500ms以内に維持する
2. The システム shall 初期表示時間を3秒以内に維持する
3. The システム shall Lighthouse Performance スコア90以上を達成する

### NFR-2: レスポンシブ対応

1. The システム shall モバイルファースト設計を採用する
2. The システム shall ブレークポイント640px / 768px / 1024pxに対応する
3. The システム shall タップ領域を44px以上確保する

### NFR-3: ブラウザ対応

1. The システム shall Chrome、Safari、Edge（最新2バージョン）をサポートする
2. The システム shall iOS Safari、Android Chromeをサポートする

---

## Glossary

| 用語 | 説明 |
|------|------|
| 改札内 | 切符または交通系ICで入場した後のエリア |
| 改札外 | 駅構内だが改札を通らずにアクセスできるエリア |
| 多機能トイレ | 車いす対応、オストメイト対応等の設備を持つトイレ |
| パウダーコーナー | 化粧直し用のスペース |
| 至近号車 | トイレに最も近い乗車位置の号車番号 |
| 編成 | 電車の車両数（例: 10両編成、15両編成） |
| displayOrder | データベース上の駅の路線内表示順序 |
