# エキトイレ デザインプロンプト

## 美的方向性（Aesthetic Direction）

### コンセプト: 「朝の東京駅、ホームに立つ瞬間」

**Tone**: クリーン × 都市トランジット × JR路線カラー
- 明るく清潔感のある駅構内
- JR路線カラーを大胆にアクセントとして使用
- 駅の案内サインのような明快さと視認性
- 白いホームに差し込む光のような爽やかさ

**Differentiation（忘れられない要素）**:
- 路線カラーが画面を彩り、どの路線か一目でわかる
- 「EKITOILE」のロゴが路線カラーのグラデーションで輝く
- 改札内/外が瞬時に判別できる明快な色分け

---

## カラーシステム

### ベースカラー（ライトテーマ）
```css
:root {
  /* Base - 明るい駅構内 */
  --color-bg-primary: #FFFFFF;        /* 白 */
  --color-bg-secondary: #F8F9FA;      /* ライトグレー */
  --color-bg-tertiary: #F1F3F4;       /* ホバー状態 */
  
  /* Text */
  --color-text-primary: #1A1A2E;      /* ダークネイビー */
  --color-text-secondary: #5F6368;    /* グレー */
  --color-text-muted: #9AA0A6;        /* ライトグレー */
  
  /* Border & Shadow */
  --color-border: #E8EAED;
  --color-shadow: rgba(0, 0, 0, 0.08);
}
```

### JR路線カラー（メインアクセント）
```css
:root {
  /* JR Line Colors - 公式カラーを採用、大胆に使用 */
  --line-yamanote: #9ACD32;           /* 山手線 - ウグイス */
  --line-chuo-rapid: #F15A22;         /* 中央線快速 - オレンジ */
  --line-chuo-sobu: #FFD400;          /* 中央・総武線 - 黄色 */
  --line-keihin-tohoku: #00B2E5;      /* 京浜東北線 - スカイブルー */
  --line-saikyo: #00AC9B;             /* 埼京線 - 緑 */
  --line-yokosuka-sobu: #0068B7;      /* 横須賀・総武快速 - 青 */
  --line-shonan-shinjuku: #E85298;    /* 湘南新宿ライン - ピンク */
  --line-joban: #00B261;              /* 常磐線 - グリーン */
  --line-ueno-tokyo: #B86CB8;         /* 上野東京ライン - 紫 */
  --line-keiyo: #C9252F;              /* 京葉線 - 赤 */
  
  /* グラデーション用 */
  --gradient-lines: linear-gradient(
    90deg,
    var(--line-yamanote) 0%,
    var(--line-chuo-rapid) 20%,
    var(--line-keihin-tohoku) 40%,
    var(--line-joban) 60%,
    var(--line-keiyo) 80%,
    var(--line-shonan-shinjuku) 100%
  );
}
```

### セマンティックカラー
```css
:root {
  /* Gate Status - 明確な色分け */
  --color-inside-gate: #00A854;       /* 改札内 - 緑 */
  --color-inside-gate-bg: #E6F7EF;
  --color-inside-gate-border: #00A854;
  
  --color-outside-gate: #FA541C;      /* 改札外 - オレンジ */
  --color-outside-gate-bg: #FFF2E8;
  --color-outside-gate-border: #FA541C;
  
  /* Cleanliness */
  --color-clean: #52C41A;             /* 綺麗 - 緑 */
  --color-normal: #FAAD14;            /* 普通 - 黄色 */
  --color-dirty: #FF4D4F;             /* 汚め - 赤 */
  
  /* Facility Icons */
  --color-facility-active: #1890FF;   /* アクティブ - 青 */
  --color-facility-inactive: #D9D9D9; /* 非アクティブ */
}
```

---

## タイポグラフィ

### フォント選定
```css
:root {
  /* 
   * メイン: M PLUS 1p - 駅案内板のような視認性
   * 代替: Noto Sans JP
   */
  --font-display: 'M PLUS 1p', 'Noto Sans JP', sans-serif;
  --font-body: 'M PLUS 1p', 'Noto Sans JP', sans-serif;
  
  /* アクセント用（英字タイトル） */
  --font-accent: 'Outfit', 'M PLUS 1p', sans-serif;
}
```

### タイトルスタイル
```css
.app-title {
  font-family: var(--font-accent);
  font-size: 3.5rem;         /* 56px - 大きく表示 */
  font-weight: 800;
  letter-spacing: 0.05em;
  
  /* 路線カラーグラデーション */
  background: var(--gradient-lines);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.app-subtitle {
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  letter-spacing: 0.15em;
}
```

---

## トップ画面デザイン

### ヒーローセクション（ファーストビュー）
```
┌─────────────────────────────────────────────────────┐
│  [🌐 JA]                                       [≡]  │  ← ヘッダー
├─────────────────────────────────────────────────────┤
│                                                     │
│  ═══════════════════════════════════════════════   │  ← 路線カラーライン
│                                                     │
│                    EKITOILE                         │  ← 路線カラーグラデーション
│                                                     │
│               東京JR駅トイレ検索                     │
│                                                     │
│     ┌─────────────────────────────────────────┐    │
│     │  🔍  駅名を入力して検索...               │    │  ← 検索バー
│     └─────────────────────────────────────────┘    │
│                                                     │
│     ┌──────────────┐  ┌──────────────┐            │
│     │ 📍 現在地から │  │ 🚃 路線から  │            │  ← CTAボタン
│     │    探す      │  │    探す     │            │
│     └──────────────┘  └──────────────┘            │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### 路線カラーライン（ヘッダー下）
```css
.line-stripe-bar {
  height: 4px;
  background: var(--gradient-lines);
  width: 100%;
}
```

### 実装イメージ
```jsx
<section className="hero bg-white min-h-screen">
  {/* 路線カラーライン */}
  <div className="line-stripe-bar h-1 w-full" />
  
  {/* タイトル */}
  <div className="text-center py-16">
    <h1 className="app-title text-6xl font-extrabold">
      EKITOILE
    </h1>
    <p className="app-subtitle mt-2 text-gray-500 tracking-widest">
      東京JR駅トイレ検索
    </p>
  </div>
  
  {/* 検索バー */}
  <SearchBar />
  
  {/* CTAボタン */}
  <div className="flex gap-4 justify-center mt-8">
    <Button variant="primary" icon="location">
      現在地から探す
    </Button>
    <Button variant="secondary" icon="train">
      路線から探す
    </Button>
  </div>
</section>
```

---

## 路線一覧デザイン

### 路線カード - カラフルなアクセント
```
┌─────────────────────────────────────────────────────┐
│                                                     │
│  🚃 路線から探す                                    │
│                                                     │
│  ┌─────────────────────────────────────────────┐   │
│  │ ████  山手線                        30駅 → │   │  ← ウグイス色バー
│  └─────────────────────────────────────────────┘   │
│                                                     │
│  ┌─────────────────────────────────────────────┐   │
│  │ ████  中央線快速                    12駅 → │   │  ← オレンジバー
│  └─────────────────────────────────────────────┘   │
│                                                     │
│  ┌─────────────────────────────────────────────┐   │
│  │ ████  京浜東北線                    20駅 → │   │  ← スカイブルーバー
│  └─────────────────────────────────────────────┘   │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### CSSイメージ
```css
.line-card {
  background: var(--color-bg-primary);
  border-radius: 12px;
  padding: 1rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  
  /* 左端の路線カラーバー */
  border-left: 5px solid var(--line-color);
  
  /* 影 */
  box-shadow: 0 2px 8px var(--color-shadow);
  
  transition: all 0.2s ease;
}

.line-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px var(--color-shadow);
}

/* 路線アイコン（円形） */
.line-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--line-color);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 0.875rem;
}
```

---

## トイレカードデザイン

### 改札内/外の視覚的区別（明るいバージョン）
```
┌─────────────────────────────────────────────────────┐
│                                                     │
│  ┌─────────────────────────────────────────────┐   │
│  │ ┌─────────┐                                 │   │
│  │ │ 改札内  │  中央西口改札                   │   │  ← 緑バッジ
│  │ └─────────┘                                 │   │
│  │                                             │   │
│  │  📍 2F  ⏱ 30秒                             │   │
│  │                                             │   │
│  │  🚿  ♿  🚼  💄                            │   │  ← 設備アイコン
│  │                                             │   │
│  │  ⭐⭐⭐ 綺麗                                │   │  ← 綺麗度
│  │                                             │   │
│  │  ──────────────────────────────────────    │   │  ← 緑のアンダーライン
│  └─────────────────────────────────────────────┘   │
│                                                     │
│  ┌─────────────────────────────────────────────┐   │
│  │ ┌─────────┐                                 │   │
│  │ │ 改札外  │  南口改札                       │   │  ← オレンジバッジ
│  │ └─────────┘                                 │   │
│  │                                             │   │
│  │  📍 1F  ⏱ 45秒                             │   │
│  │                                             │   │
│  │  ♿                                         │   │
│  │                                             │   │
│  │  ⭐⭐ 普通                                  │   │
│  │                                             │   │
│  │  ──────────────────────────────────────    │   │  ← オレンジのアンダーライン
│  └─────────────────────────────────────────────┘   │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### CSSイメージ
```css
.toilet-card {
  background: var(--color-bg-primary);
  border-radius: 16px;
  padding: 1.25rem;
  box-shadow: 0 2px 12px var(--color-shadow);
  position: relative;
  overflow: hidden;
  transition: all 0.2s ease;
}

.toilet-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px var(--color-shadow);
}

/* 改札内 - 緑のアクセント */
.toilet-card.inside-gate {
  border-bottom: 3px solid var(--color-inside-gate);
}

/* 改札外 - オレンジのアクセント */
.toilet-card.outside-gate {
  border-bottom: 3px solid var(--color-outside-gate);
}
```

---

## 改札内/外バッジ

### 明るいバッジデザイン
```css
.gate-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.gate-badge.inside {
  background: var(--color-inside-gate-bg);
  color: var(--color-inside-gate);
  border: 2px solid var(--color-inside-gate);
}

.gate-badge.outside {
  background: var(--color-outside-gate-bg);
  color: var(--color-outside-gate);
  border: 2px solid var(--color-outside-gate);
}

/* アイコンドット */
.gate-badge::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
}
```

---

## 設備アイコン

### カラフルアイコン
```css
.facility-icons {
  display: flex;
  gap: 0.5rem;
}

.facility-icon {
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  font-size: 1.125rem;
  transition: all 0.2s ease;
}

.facility-icon.active {
  background: #E6F4FF;
  color: var(--color-facility-active);
}

.facility-icon.inactive {
  background: #F5F5F5;
  color: var(--color-facility-inactive);
}
```

---

## 綺麗度表示

### スター + カラーバー
```css
.cleanliness {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.cleanliness-bar {
  height: 6px;
  border-radius: 3px;
  width: 60px;
}

.cleanliness.clean .cleanliness-bar {
  background: linear-gradient(90deg, var(--color-clean), #95DE64);
}

.cleanliness.normal .cleanliness-bar {
  background: linear-gradient(90deg, var(--color-normal), #FFD666);
}

.cleanliness.dirty .cleanliness-bar {
  background: linear-gradient(90deg, var(--color-dirty), #FF7875);
}

.cleanliness-label {
  font-size: 0.875rem;
  font-weight: 600;
}
```

---

## 至近号車情報

### 路線カラーで彩る
```
┌─────────────────────────────────────────────────────┐
│  🚃 至近号車                                        │
│                                                     │
│  ┌─────────────────────────────────────────────┐   │
│  │  ●━━━━━━━━━━━━━━━━━━━━━━━━━━━━━●            │   │  ← 路線イメージ
│  │  山手線                                     │   │
│  │                                             │   │
│  │  ┌─────────┐                                │   │
│  │  │   10    │ 号車                          │   │  ← 大きな号車番号
│  │  │  号車   │ 11両編成                       │   │
│  │  └─────────┘                                │   │
│  └─────────────────────────────────────────────┘   │
│                                                     │
│  ┌─────────────────────────────────────────────┐   │
│  │  ●━━━━━━━━━━━━━━━━━━━━━━━━━━━━━●            │   │
│  │  中央線快速  → 東京方面                      │   │
│  │                                             │   │
│  │  ┌─────────┐                                │   │
│  │  │    8    │ 号車                          │   │
│  │  │  号車   │ 10両編成                       │   │
│  │  └─────────┘                                │   │
│  └─────────────────────────────────────────────┘   │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### 号車番号スタイル
```css
.car-number-box {
  width: 80px;
  height: 80px;
  border-radius: 12px;
  background: var(--line-color);
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-family: var(--font-accent);
}

.car-number {
  font-size: 2.5rem;
  font-weight: 800;
  line-height: 1;
}

.car-label {
  font-size: 0.75rem;
  font-weight: 500;
}
```

---

## アニメーション

### 路線カラーライン（ローディング）
```css
@keyframes lineSlide {
  0% { background-position: 0% 50%; }
  100% { background-position: 200% 50%; }
}

.loading-line {
  height: 3px;
  background: var(--gradient-lines);
  background-size: 200% 100%;
  animation: lineSlide 2s linear infinite;
}
```

### リスト表示 - Staggered Fade In
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.list-item {
  animation: fadeInUp 0.4s ease-out forwards;
  opacity: 0;
}

.list-item:nth-child(1) { animation-delay: 0.05s; }
.list-item:nth-child(2) { animation-delay: 0.1s; }
.list-item:nth-child(3) { animation-delay: 0.15s; }
.list-item:nth-child(4) { animation-delay: 0.2s; }
.list-item:nth-child(5) { animation-delay: 0.25s; }
```

### カードホバー
```css
.card-interactive {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card-interactive:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
}

.card-interactive:active {
  transform: translateY(-2px);
}
```

---

## ボタンスタイル

### プライマリボタン（路線カラーグラデーション）
```css
.btn-primary {
  background: var(--gradient-lines);
  color: white;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-weight: 700;
  font-size: 1rem;
  border: none;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
  transition: all 0.2s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}
```

### セカンダリボタン
```css
.btn-secondary {
  background: white;
  color: var(--color-text-primary);
  padding: 1rem 2rem;
  border-radius: 12px;
  font-weight: 700;
  font-size: 1rem;
  border: 2px solid var(--color-border);
  transition: all 0.2s ease;
}

.btn-secondary:hover {
  border-color: var(--line-keihin-tohoku);
  color: var(--line-keihin-tohoku);
}
```

---

## 検索バー

### 明るくクリーンなデザイン
```css
.search-bar {
  background: var(--color-bg-secondary);
  border: 2px solid var(--color-border);
  border-radius: 16px;
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  transition: all 0.2s ease;
}

.search-bar:focus-within {
  border-color: var(--line-keihin-tohoku);
  box-shadow: 0 0 0 4px rgba(0, 178, 229, 0.1);
}

.search-bar input {
  background: transparent;
  border: none;
  outline: none;
  font-size: 1rem;
  color: var(--color-text-primary);
  flex: 1;
}

.search-bar input::placeholder {
  color: var(--color-text-muted);
}
```

---

## Claude Code用プロンプト

以下をClaude Codeに渡してください：

```
このプロジェクトのUIデザインは以下の方針で実装してください：

【コンセプト】
「朝の東京駅、ホームに立つ瞬間」- クリーン × 都市トランジット × JR路線カラー

【必須要素】
1. ライトモードベース（白 #FFFFFF）
2. JR路線カラーを積極的に使用（路線カラーグラデーション）
3. タイトル「EKITOILE」は大きく（56px）、路線カラーグラデーション
4. 改札内（緑 #00A854）/ 改札外（オレンジ #FA541C）の明確な色分け
5. フォント: M PLUS 1p または Outfit（Interは禁止）

【トップ画面】
- ヘッダー下に路線カラーのグラデーションライン
- 「EKITOILE」ロゴは路線カラーグラデーションで大きく
- 白背景、影付きカード

【路線カード】
- 左端に5px幅の路線カラーバー
- 路線アイコンは丸型で路線カラー背景

【トイレカード】
- 下部に3px幅の改札内/外カラーライン
- 改札バッジは背景色＋ボーダー

【アニメーション】
- ローディング: 路線カラーがスライド
- リスト: staggered fade-in
- ホバー: translateY(-4px) + 影増加

デザイン詳細: .kiro/specs/ekitoile-v1/design-prompt.md を参照
```

---

## 配色まとめ

| 要素 | カラー | 用途 |
|------|--------|------|
| 背景 | `#FFFFFF` | メイン背景 |
| カード背景 | `#F8F9FA` | セクション背景 |
| テキスト | `#1A1A2E` | 見出し・本文 |
| 改札内 | `#00A854` 緑 | バッジ・ライン |
| 改札外 | `#FA541C` オレンジ | バッジ・ライン |
| 路線カラー | 各路線公式色 | アクセント全般 |
| 綺麗 | `#52C41A` 緑 | 評価 |
| 普通 | `#FAAD14` 黄 | 評価 |
| 汚め | `#FF4D4F` 赤 | 評価 |

---

## 参考イメージキーワード

- "JR East app design light mode"
- "Transit app clean UI"
- "Japanese railway app white theme"
- "Colorful accent card design"
- "Station signage inspired UI"