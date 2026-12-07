# Literary Zen & Ink (文禅墨香) — HSK Reader & Trainer
## Comprehensive Developer Specification & Build Guide

> **Document Purpose:** Single source of truth for building the **Minimalist Chinese HSK Reader & Trainer** web application. It unifies the **"Literary Zen & Ink" (文禅墨香)** aesthetic with the **100% client-side HSK 1–3 learning & incremental story reader** architecture.
>
> **Core Engineering Directive:** Keep everything as simple as possible. No frameworks, no build tools, no external network calls, and zero feature bloat.

---

## 1. Product Identity & Guiding Philosophy

### 1.1 Concept
A calm, book-like Chinese learning web app combining two tightly linked loops:
1. **Learn Mode (`学习`):** Master HSK 1–3 vocabulary in structured 20-word units using Flashcards or Type-in Dictation.
2. **Story Books (`阅览`):** Passing a unit with **≥ 80%** unlocks the corresponding chapter across **4 serialized genre books** (Romance, Manga Adventure, Mystery, School) following recurring characters, written strictly using the cumulative vocabulary learned up to that unit.

### 1.2 Non-Negotiable Constraints ("Zero Bloat Policy")
- **100% Client-Side SPA:** Runs entirely in the browser with zero server, zero backend, zero database, and zero network API calls.
- **Zero Build Step / `file://` Ready:** Must run directly by double-clicking `index.html` *or* hosting on static hosts (GitHub Pages, Netlify).
- **100% Offline Typography & Assets:** System fonts only, inline SVGs only, browser-native Web Speech API for Mandarin audio.
- **Mobile-First Book Container:** Designed for mobile screens and wrapped in a centered `max-width: 480px` container on desktop.
- **No Gamification Clutter:** Strictly **no** daily streaks, leaderboards, virtual coins, countdown timers, flashing animations, ads, or nag popups.
- **Scope Lock:** HSK 1, HSK 2, and HSK 3 only (HSK 4–6 reserved for future updates).

---

## 2. Visual Design System ("Literary Zen & Ink")

The UI emulates an old pocket novel printed on warm traditional Xuan paper: completely flat elevation (no drop shadows), hairline borders, generous whitespace, and organic ink tones.

### 2.1 Color Palette (CSS Custom Properties)

```css
:root {
  /* Surface & Canvas */
  --bg-xuan-paper:     #F6F3EB; /* Primary canvas: warm non-glare rice paper */
  --surface-clay:      #ECE9E0; /* Cards, tiles, buttons, inactive pills */
  --border-line-art:   #DDD8CB; /* 1px hairline rules and borders */

  /* Typography & Ink */
  --ink-primary:       #232726; /* Ground charcoal ink with a hint of dark pine */
  --text-muted:        #6E726E; /* Metadata, hints, secondary labels */

  /* Semantic Accents */
  --seal-cinnabar:     #B84A39; /* Red seal stamps, tone-marked Pinyin, active indicators */
  --pine-sage:         #4A6055; /* Primary quiet buttons, progress fills, "Got It" */
  --slate-practice:    #5A5D5C; /* Grounded charcoal-slate for "Need Practice" button */
  --highlight-word:    rgba(184, 74, 57, 0.12); /* Subtle tint on tapped Hanzi word */
}
```

### 2.2 Typography Stack (100% Offline System Fonts)

```css
:root {
  /* Chinese Characters (Hanzi): Classic book Songti serif */
  --font-hanzi: "Songti SC", "STSong", "Noto Serif CJK SC", "Source Han Serif SC", "SimSun", Georgia, serif;

  /* Calligraphic Display Accent (headers / large flashcard back) */
  --font-calligraphy: "Kaiti SC", "STKaiti", "KaiTi", "Songti SC", serif;

  /* English & Pinyin Narrative */
  --font-serif: Georgia, "Times New Roman", "Palatino Linotype", serif;

  /* Technical UI Labels (e.g., "80% Pass Rate", "Page 3 of 8", badges) */
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
}
```

### 2.3 Spatial Rules, Elevation & Motion
- **Viewport Shell:** `max-width: 480px; margin: 0 auto; min-height: 100dvh; background: var(--bg-xuan-paper);`
  - On desktop screens wider than `480px`, render subtle vertical `1px solid var(--border-line-art)` side borders on the centered container against a slightly warmer outer margin (`#EFECE2`) so it rests like an open book on a desk.
- **Line Height & Padding:** Global reading `line-height: 1.8`; wide deckle-style horizontal padding (`24px`–`28px`).
- **Flat Elevation Only:** Zero `box-shadow`. Use `1px solid var(--border-line-art)` and `--surface-clay` fill shifts to separate surfaces.
- **Page-Turn Transitions:** View changes animate via a subtle horizontal slide (`translateX(16px)` → `0`) combined with opacity fade (`220ms ease-out`). Respect `@media (prefers-reduced-motion: reduce)` by disabling motion.
- **Iconography:** All icons (genre emblems, audio icon, lock icon, seal ring) must be small inline SVGs (`stroke-width: 1.5`, `fill: none`) so there are zero external files or font dependencies.

---

## 3. Technical Architecture & File Layout

### 3.1 Why Plain `<script defer>` + JS Data Files?
Opening an `index.html` directly via `file://` triggers browser CORS blocks on `<script type="module">` and `fetch('./data.json')`. To guarantee **double-click `index.html` compatibility** *and* static hosting compatibility with zero build tools:
- Use standard `<script defer>` tags in `index.html`.
- Store curriculum and story datasets in `.js` files that attach cleanly to a single global namespace (`window.HSKData`).
- Keep application logic cleanly separated into small `.js` files attached to a single namespace (`window.HSKApp`).

### 3.2 Directory Structure

```text
chinese-stories/
├── index.html                  # Single SPA entry point & semantic view containers
├── css/
│   ├── tokens.css              # Design tokens, color palette, typography, reset
│   ├── layout.css              # 480px shell, transitions, top bar, common cards/seals
│   ├── learn.css               # Unit index grid, flashcards, type-in input, summary
│   └── reader.css              # Bookshelf, chapter list, paginated/scroll reader, gloss sheet
├── js/
│   ├── state.js                # localStorage read/write, progression logic, backup/reset
│   ├── audio.js                # Web Speech API (zh-CN) wrapper & voice fallback
│   ├── router.js               # Simple view navigation stack & slide-fade transitions
│   ├── views/
│   │   ├── hub.js              # View A: Level Hub + Settings/Progress sheet
│   │   ├── dashboard.js        # View B: 2-Tile Main Dashboard
│   │   ├── learn-units.js      # View C1: Unit Selection Grid (Exercises I–XV)
│   │   ├── learn-unit-sheet.js # View C2: Self-Paced Unit Word Sheet (词表)
│   │   ├── learn-session.js    # View C3: Study Cards (学词) & Mixed Quiz (测验) + Summary
│   │   ├── reader-shelf.js     # View D1 & D2: "Currently Reading" Bookshelf & Chapter Index
│   │   └── reader-view.js      # View D3: Focus Mode Reader (Paginated/Scroll) & Tap-to-Gloss
│   └── app.js                  # Bootstraps state, dictionary index, audio, and initial route
└── data/
    ├── hsk1-vocab.js           # 300 words (Units 1–15)
    ├── hsk1-stories.js         # 4 Serialized Genre Books × 15 Chapters (pre-tokenized)
    ├── hsk2-vocab.js           # 300 words (Units 1–15)
    ├── hsk2-stories.js         # 4 Serialized Genre Books × 15 Chapters (pre-tokenized)
    ├── hsk3-vocab.js           # 300 words (Units 1–15)
    └── hsk3-stories.js         # 4 Serialized Genre Books × 15 Chapters (pre-tokenized)
```

### 3.3 Script Loading Order in `index.html`
1. `data/hsk*-vocab.js` and `data/hsk*-stories.js`
2. `js/state.js`, `js/audio.js`, `js/router.js`
3. `js/views/*.js`
4. `js/app.js` (initializes everything on `DOMContentLoaded`)

---

## 4. Curriculum Scope & Data Schemas

### 4.1 Curriculum & Vocabulary Rules
- **Uniform Structure:** Each HSK level (`hsk1`, `hsk2`, `hsk3`) contains **300 vocabulary words**, divided into **15 discrete units of 20 words** (`900 words` total across all 3 volumes).
  - *Implementation Tip:* Always derive UI loops dynamically from `level.units.length` rather than hardcoding `15`, so content can be authored and tested incrementally (e.g., testing Units 1–3 before all 15 are written).
- **Cumulative Story Constraint:**
  - **HSK 1, Chapter $N$:** Strictly uses HSK 1 Words `1` through `20 × N`.
  - **HSK 2, Chapter $N$:** Cumulatively uses all 300 HSK 1 words + HSK 2 Words `1` through `20 × N`.
  - **HSK 3, Chapter $N$:** Cumulatively uses all 600 HSK 1–2 words + HSK 3 Words `1` through `20 × N`.
- **Exemptions:** Standard Chinese punctuation (`，`, `。`, `？`, `！`, `“`, `”`, `：`) and character/place proper names are exempt from the strict vocabulary cap. Proper names carry their own inline gloss so readers can still tap them!

### 4.2 Vocabulary Data Schema (`data/hsk1-vocab.js`)

```javascript
window.HSKData = window.HSKData || {};
window.HSKData.vocab = window.HSKData.vocab || {};

window.HSKData.vocab.hsk1 = [
  {
    unit: 1,
    roman: "I",
    wordRange: "1–20",
    words: [
      {
        id: "hsk1_001",
        hanzi: "你好",
        pinyin: "nǐ hǎo",           // Displayed with tone marks
        pinyinNum: "ni3hao3",       // Accepted in Type-in mode (spaces optional)
        pinyinPlain: "nihao",       // Accepted in forgiving Type-in mode
        english: "hello",
        example: {
          hanzi: "你好，很高兴认识你。",
          pinyin: "Nǐ hǎo, hěn gāoxìng rènshi nǐ.",
          english: "Hello, very happy to meet you."
        },
        note: "你 (you) + 好 (good) — literally 'you good'."
      }
      // ... 19 more words in Unit 1
    ]
  }
  // ... Units 2–15
];
```

> **Boot-Time Dictionary Index:** On startup, `app.js` flattens all vocab across `hsk1`, `hsk2`, and `hsk3` into a fast O(1) lookup map: `HSKApp.vocabMap[hanzi] = wordObject`. This powers instant Tap-to-Gloss inside every story with zero search latency.

### 4.3 Story Data Schema (`data/hsk1-stories.js`) — Pre-Tokenized Arrays

Because Chinese has no spaces between words, stories are stored as **pre-tokenized arrays of words/punctuation**. This eliminates the need for any NLP segmentation library while ensuring tapping `你好` glosses the entire word accurately.

```javascript
window.HSKData = window.HSKData || {};
window.HSKData.stories = window.HSKData.stories || {};

window.HSKData.stories.hsk1 = [
  {
    id: "romance",
    genreEn: "Romance",
    genreZh: "言情",
    icon: "heart", // Maps to inline SVG emblem
    bookTitleEn: "Beneath the Autumn Rain",
    bookTitleZh: "秋雨初见",
    chapters: [
      {
        chapter: 1,
        requiredUnit: 1,
        titleZh: "第一章：初见",
        titleEn: "Chapter 1: First Meeting",
        // Optional per-chapter proper names not in HSK vocab
        properNames: {
          "林安": { pinyin: "Lín Ān", english: "Lin An (name)" },
          "苏梅": { pinyin: "Sū Méi", english: "Su Mei (name)" }
        },
        // Paragraphs = array of token arrays
        paragraphs: [
          ["林安", "：", "“", "你好", "！", "我", "叫", "林安", "。", "”"],
          ["苏梅", "说", "：", "“", "你好", "，", "我", "叫", "苏梅", "。", "”"]
        ]
      }
      // ... Chapters 2–15
    ]
  }
  // ... 3 more serialized genre books: adventure, mystery, school
];
```

**Token Rendering Rule:**
- If token exists in `chapter.properNames` → render clickable `<span class="word" data-token="小明">`.
- Else if token exists in `HSKApp.vocabMap` → render clickable `<span class="word" data-token="你好">`.
- Else (punctuation like `。`, `，`, `“`) → render plain `<span class="punct">。</span>` (non-clickable).

### 4.4 `localStorage` State Schema (`hsk_reader_state_v1`)

```json
{
  "schemaVersion": 1,
  "activeLevel": "hsk1",
  "preferences": {
    "learnMode": "flashcard",
    "readerLayout": "paginated",
    "readerFontSize": "md",
    "showPinyin": false
  },
  "levels": {
    "hsk1": {
      "unlockedUnits": [1, 2],
      "completedUnits": [1],
      "unlockedChapters": [1],
      "unitScores": {
        "1": 95
      },
      "readingProgress": {
        "daily_life_ch1": { "page": 2, "scrollRatio": 0.45 }
      }
    },
    "hsk2": {
      "unlockedUnits": [1],
      "completedUnits": [],
      "unlockedChapters": [],
      "unitScores": {},
      "readingProgress": {}
    },
    "hsk3": {
      "unlockedUnits": [1],
      "completedUnits": [],
      "unlockedChapters": [],
      "unitScores": {},
      "readingProgress": {}
    }
  }
}
```

### 4.5 Progression & Unlocking Rules
1. **Level Independence:** All 3 volumes (`HSK 1`, `HSK 2`, `HSK 3`) are freely selectable from the Level Hub at any time.
2. **Initial State per Level:**
   - `unlockedUnits: [1]` (Unit 1 is open so the learner can start immediately).
   - `unlockedChapters: []` (All 15 chapters across all 4 serialized books start locked so learning drives reading).
3. **Pass Condition:** Completing a 20-word unit in **either** Flashcard mode **or** Type-in mode with **≥ 16/20 (80%)** marks Unit $N$ complete:
   - Adds $N$ to `completedUnits` (if not present).
   - Adds $N + 1$ to `unlockedUnits` (if $N < 15$).
   - Adds $N$ to `unlockedChapters` (unlocking Chapter $N$ across all 4 serialized books for that HSK level).
   - Updates `unitScores[N]` to `Math.max(existingScore, newScore)` so re-practicing never erases a higher seal score.

---

## 5. Screen-by-Screen UI & Interaction Architecture

### 5.1 Navigation Map

```text
                    ┌──────────────────────────────────────────┐
                    │         VIEW A: LEVEL HUB                │
                    │     (HSK 1 / HSK 2 / HSK 3 + Settings)   │
                    └────────────────────┬─────────────────────┘
                                         │ Select Volume
                                         ▼
                    ┌──────────────────────────────────────────┐
                    │       VIEW B: MAIN DASHBOARD             │
                    │   [ Learn Mode 学习 ] [ Story Books 阅览 ] │
                    └──────────┬───────────────────┬───────────┘
                               │                   │
              ┌────────────────┘                   └────────────────┐
              ▼                                                     ▼
┌───────────────────────────────┐                     ┌───────────────────────────────┐
│   VIEW C1: UNIT INDEX         │                     │   VIEW D1: 4 GENRE BOOKS      │
│   Exercise I  (1–20)  [95%]   │                     │   Romance / Adventure / ...   │
│   Exercise II (21–40) [Open]  │                     └───────────────┬───────────────┘
│   Exercise III (41–60)[Lock]  │                                     ▼
└───────────────┬───────────────┘                     ┌───────────────────────────────┐
                ▼                                     │   VIEW D2: CHAPTER INDEX      │
┌───────────────────────────────┐                     │   Ch. 1 (1–20)   [Unlocked]   │
│   VIEW C2: PRACTICE DESK      │                     │   Ch. 2 (1–40)   [Locked]     │
│   Toggle: Flashcard | Type-in │                     └───────────────┬───────────────┘
└───────────────┬───────────────┘                                     ▼
                ▼                                     ┌───────────────────────────────┐
┌───────────────────────────────┐                     │   VIEW D3: FOCUS READER       │
│   VIEW C3: SESSION SUMMARY    │                     │   Kindle Pages (Default) /    │
│   Seal Earned -> Jump to Ch.N │                     │   Vertical Scroll + Gloss     │
└───────────────────────────────┘                     └───────────────────────────────┘
```

---

### 5.2 View A: Level Hub (The Cover & Spine)
- **Vibe:** A quiet boxed set of three traditional thread-bound volumes resting on Xuan paper.
- **Header:** Centered calligraphy-styled title:
  - `HSK Reader` (serif)
  - `汉语阶梯阅读` (calligraphic Hanzi, muted Cinnabar accent dot or hairline divider below)
- **Volume Cards (`HSK 1`, `HSK 2`, `HSK 3`):**
  - 3 stacked horizontal/spine-styled cards (`--surface-clay`, `1px solid var(--border-line-art)`), with a thin decorative thread-binding vertical line along the left edge.
  - Each card displays:
    - Roman numeral label: `Volume I · HSK 1` (with `300 Words` in small `--font-sans` muted label).
    - Progress stamp in `--seal-cinnabar`: e.g., `3 / 15 Chapters Unlocked`.
  - Tapping a card sets `activeLevel` and slides horizontally into **View B (Main Dashboard)**.
- **Quiet Footer Utility (`Settings / Progress`):**
  - Subtle text link pinned cleanly at the bottom of the hub.
  - Opens a minimal Xuan-paper modal/sheet with three actions only:
    1. **Export Progress (JSON):** Downloads `hsk-reader-backup-YYYY-MM-DD.json`.
    2. **Import Progress (JSON):** File picker that validates schema, restores `localStorage`, and refreshes UI.
    3. **Reset Progress:** Choose a specific HSK level or All Levels, protected by a confirmation prompt.

---

### 5.3 View B: Main Dashboard (Table of Contents)
- **Vibe:** Clean title page inside the opened volume.
- **Top Bar:**
  - Left: quiet `← Volumes` button returning to View A.
  - Right: active volume badge (`Volume I · HSK 1`) in `--pine-sage`.
- **Center Action Tiles:** Two large, balanced ink-printed rectangular tiles with hairline borders:
  1. **Learn Mode (`学习`):**
     - Subtle inline SVG brush/card emblem.
     - Subtitle showing next active unit queue (e.g., *"Unit 3 · Words 41–60"* or *"All 15 Units Mastered"*).
  2. **Story Books (`阅览`):**
     - Subtle inline SVG open-book emblem.
     - Subtitle showing *"4 Serialized Books · X/15 Chapters Unlocked"*.

---

### 5.4 View C: Feature 1 — Learn Mode (`学习`) — 3-Tier Mastery & Final Test

#### C1. Unit Selection Index
- Styled like a vintage textbook exercise index (`Exercise I · Words 1–20` … `Exercise XV · Words 281–300`).
- **Visual States:**
  - **Completed (`Final Test ≥ 80%`):** Circular **Cinnabar Red seal (`印章`)** showing best Final Test percentage.
  - **Final Test Ready (`20 / 20 ●`):** Cinnabar-tinted `Final Test Ready →` pill.
  - **In Progress:** Quiet Sage badge (`● X · ◐ Y / 20`).
  - **Unlocked (Untouched):** `Open →` cue; **Locked:** lock icon (`Pass Unit N`).

#### C2. Unit Word Sheet (`词表`)
- Landing screen for any unlocked unit featuring a **3-Tier Mastery Legend**:
  - **Clear (`○`) — Don't Know (`未学`)**
  - **Warm Ochre Yellow (`◐` `#C6923A`) — Kinda Know (`初识`)**
  - **Cinnabar Red (`●` `#B84A39`) — Mastered (`已掌握` — both Reading & Recall checks passed)**
- Includes a **`Sound On / Silent Mode`** toggle in the header for quiet public study, a **Pace Selector (`5` | `10` | `All`)**, `Study · 学词` and `Practice · 测验` buttons, a prominent **`Take Final 20-Word Test · 总测 →`** CTA once all 20 words reach `●` (plus a quiet **`Test Out Early →`** link), and an interactive 20-word list expanding inline to show `Reading 认字 ✓/○` and `Recall 识字 ✓/○` check chips, example sentences, and memory notes.

#### C3. Study (`学词`), Dual-Check Practice (`测验`) & Cold Final Test (`总测`)
- **Quizlet-Style Active Study (`学词`):** Front shows **Hanzi only** → tap to reveal Pinyin, Meaning, Example & Note (plus Audio when Sound is ON) → rate **`✕ Don't Know (○)`** (keeps Clear `○` for your next Study group and advances straight to the next word) or **`✓ Kinda Know (◐)`**.
- **Dual-Check Practice (`测验`):** Each word must pass **BOTH** checks to turn **Cinnabar Red (`●`)**:
  1. **Reading (`认字`):** Hanzi only → 4 English meaning options.
  2. **Character Recall (`识字`):** English meaning (+ Audio when Sound is ON; optional **`Ear Only`** toggle hides English for headphone ear-training) → 4 Hanzi options.
  - Includes an optional IME-safe **`听写 Type-in`** toggle.
- **Cold 20-Word Final Test (`总测`):** Runs 20 mixed questions across all 20 words in one sitting (10 Reading + 10 Recall, Silent-safe). Scoring **≥ 80% (16/20)** stamps the unit's Cinnabar Seal and unlocks Unit *N*+1 & Chapter *N* across all 4 Story Books. Any missed word drops back to **Warm Ochre Yellow (`◐`)** so weak spots stand out immediately on the Word Sheet.

---

### 5.5 View D: Feature 2 — Story Reader (`阅览`)

#### D1. Shelf / Genre Selection ("Currently Reading · 在读")
- Opening any chapter automatically promotes that book to a top **`Currently Reading · 在读`** section (sorted by most recently read), marked with a Cinnabar left accent, exact reading position (`Ch. 1 · Page 2 of 3` or `Ch. 1 · 65%`), and a one-tap **`Continue →`** button.
- Users can also manually pin/unpin any book via a quiet bookmark ribbon icon. Remaining books sit calmly below under **`Library · 书架`**.
- **4 Serialized Genre Books** per HSK level, each following recurring characters across chapters:
1. **Romance (`言情`)** — Heart emblem (`heart`)
2. **Manga Adventure (`冒险`)** — Adventure compass emblem (`compass`)
3. **Mystery (`悬疑`)** — Magnifying glass emblem (`magnifier`)
4. **School (`校园`)** — Academy cap emblem (`school`)

#### D2. Chapter Index
- Displays Chapters 1–15 for the selected book (`Chapter I · Words 1–20` … `Chapter XV · Words 1–300`).
- **Unlocked Chapter:** Shows Chinese & English chapter title; tapping opens **View D3 (Focus Reader)**.
- **Locked Chapter:** Displays a warm paper-embossed lock icon and the quiet message:
  - *"Complete Learn Unit N to unlock this chapter."*
  - Includes a small inline text link (`Go to Unit N →`) for effortless navigation back to Learn Mode.

#### D3. Reader Screen (Focus Mode)
- **Top Chrome Bar:** `← Chapters` | Chapter Title (truncated cleanly) | `Aa` (Settings Popover trigger).
- **Minimalist Settings Popover (`Aa`):** Quiet Xuan-paper dropdown card with strictly **3 controls** (all persisted in `localStorage`):
  1. **Reading Mode:** `[ Paginated (Default) | Scroll ]`
  2. **Font Size:** `[ S (18px) | M (22px) | L (26px) ]`
  3. **Pinyin Overlay:** `[ Off (Default) | On ]` — When `On`, renders `<ruby>你好<rt>nǐ hǎo</rt></ruby>` above pre-tokenized words using `--seal-cinnabar` for tone clarity.
- **Mode 1 — Kindle-Style Paginated Mode (Default):**
  - **Simplest Zero-Library Implementation:** Use CSS Multi-Column pagination inside a fixed-height viewport container (`overflow: hidden; column-width: 100%; column-gap: 32px; height: calc(100dvh - 110px)`).
  - Total pages = `Math.max(1, Math.round(content.scrollWidth / viewportWidth))`.
  - Turning pages simply translates `transform: translateX(-${pageIndex * (viewportWidth + 32)}px)` with a subtle `200ms` ease!
  - **Interactions:**
    - Tap left 25% of reader area → Previous page.
    - Tap right 25% of reader area → Next page.
    - Tap center 50% (on blank space, not on a word) → Toggle top header visibility for pure distraction-free focus.
    - Touch swipe left/right → Turn page.
    - Keyboard `←` / `→` arrows on desktop → Turn page.
  - **Footer:** Quiet, low-contrast center label: `Page 3 of 8`.
  - **Recalculation:** Recalculate total pages cleanly on window resize, font-size change, or Pinyin toggle, clamping `pageIndex` within bounds.
- **Mode 2 — Continuous Vertical Scroll Mode:**
  - Standard smooth vertical scroll with wide deckle margins and `line-height: 1.8`.
  - **Auto-Hide Header:** Scrolling down hides the top bar (`transform: translateY(-100%)`); scrolling up or tapping empty space reveals it.
  - **Footer:** Subtle fixed bottom reading indicator (e.g., `Ch. 3 · 45%`).
- **End-of-Chapter Footer:** Shows `[ Next Chapter → ]` if unlocked, or a calm embossed lock notice *"Complete Learn Unit N+1 to unlock Chapter N+1"* with a direct button to launch that unit.

#### D4. Tap-to-Gloss Floating Paper Sheet
- **Trigger:** Tapping any clickable `<span class="word">` token inside the story.
- **Visual Feedback:** Adds `.is-active` class (`background: var(--highlight-word)`) to the tapped word while the sheet is open.
- **Component:** Quiet floating bottom sheet (`background: var(--bg-xuan-paper)`, `border-top: 1px solid var(--border-line-art)`, max-width `480px` centered, flat elevation — no dark modal backdrop dimming the whole screen).
- **Content Layout:**
  - **Top Row:** Large ink-serif Hanzi (`32px`) on the left + `[ 🔊 ]` Sage Pine audio replay button on the right.
  - **Middle Row:** Tone-marked Pinyin in `--seal-cinnabar`.
  - **Bottom Row:** Concise English translation (`--ink-primary`) + optional tiny muted badge (e.g., `HSK 1 · Unit 2` or `Character Name`).
- **Dismissal:** Tapping anywhere outside the sheet (or pressing `Escape`) smoothly slides it down and removes `.is-active` **without resetting scroll position or current page**. Tapping a different word while the sheet is open seamlessly updates the sheet in place.

---

## 6. Audio Engine (Web Speech API) & Edge Cases

### 6.1 `js/audio.js` Specification
Use browser-native `window.speechSynthesis` with zero external MP3s:
1. **Voice Selection:** Wait for `speechSynthesis.getVoices()` (and listen to `onvoiceschanged` because Chrome/Safari load voices asynchronously). Prefer voices matching:
   - Exact `zh-CN` local voice first (`voice.lang === 'zh-CN' && voice.localService`), then any `zh-CN`, then any `zh` prefix (`zh-TW`, `zh-HK`).
2. **Speech Parameters:** `utterance.lang = 'zh-CN'`, `utterance.rate = 0.85` (slightly calmer pace ideal for HSK 1–3 learners), `utterance.pitch = 1.0`.
3. **Queue Cancellation:** Always call `window.speechSynthesis.cancel()` right before `speak()` so rapid taps never stack delayed audio.
4. **Mobile Autoplay Constraint:** iOS Safari and mobile Chrome block `speechSynthesis.speak()` unless triggered by a user gesture.
   - **Rule:** Trigger Card 1's audio directly inside the click handler of the Unit tile, and trigger Card $N+1$'s audio inside the click handler of `Got It` / `Need Practice` / `Next`. Never rely solely on an async `setTimeout` to initiate audio.
5. **Graceful Fallback:** If `'speechSynthesis' in window` is false or no Chinese voice exists, keep the UI 100% functional — softly dim the audio button and show a one-line tooltip/hint (`"Mandarin TTS voice unavailable on this device"`).

### 6.2 State & Storage Safety (`js/state.js`)
- Wrap all `localStorage.getItem` / `setItem` calls in `try/catch` (handles Private Browsing restrictions or corrupted JSON gracefully by falling back to in-memory default state).
- Validate imported JSON backups before overwriting `localStorage` (must contain `schemaVersion === 1` and `levels.hsk1/hsk2/hsk3`).

---

## 7. Step-by-Step Build Roadmap (For the Programmer)

Build in 6 clean, testable phases — verify each phase by opening `index.html` directly in a browser before moving to the next:

| Phase | Goal | Key Files | Done Criteria |
| :--- | :--- | :--- | :--- |
| **1. Shell & Tokens** | Build `index.html`, centered `480px` container, Literary Zen & Ink tokens, typography, and flat button/card primitives. | `index.html`, `css/tokens.css`, `css/layout.css` | Page renders warm Xuan Paper canvas with crisp offline serif/Hanzi typography and zero console errors via `file://`. |
| **2. Core Engines** | Implement `localStorage` state + progression rules, Web Speech `zh-CN` audio wrapper, dictionary indexer, and slide-fade router. | `js/state.js`, `js/audio.js`, `js/router.js`, `js/app.js` | State persists across reload; `HSKApp.audio.speak("你好")` speaks Mandarin cleanly; views transition smoothly. |
| **3. Hub & Dashboard** | Build View A (Level Hub + Settings/Backup/Reset modal) and View B (2-Tile Main Dashboard). | `js/views/hub.js`, `js/views/dashboard.js` | Selecting HSK 1–3 opens Dashboard; Export/Import/Reset progress work cleanly. |
| **4. Learn Mode** | Build Unit Index (Exercises I–XV + Cinnabar seals), Flashcard mode, Type-in mode (forgiving grader), and Summary unlock flow. | `css/learn.css`, `js/views/learn-units.js`, `js/views/learn-session.js` | Scoring ≥16/20 stamps seal, unlocks Unit $N+1$ & Chapter $N$, and offers Practice Missed Words. |
| **5. Story Reader** | Build 4 Genre Shelf (inline SVGs), Chapter Index (locked/unlocked), Focus Reader (Kindle paginated default + Scroll mode + `Aa` popover), and Tap-to-Gloss sheet. | `css/reader.css`, `js/views/reader-shelf.js`, `js/views/reader-view.js` | Paginated page turning works smoothly; tapping any Hanzi word opens gloss sheet with audio; Pinyin `<ruby>` toggle works. |
| **6. Content & QA** | Populate `data/hsk1–3` vocabulary (300 words/level) and pre-tokenized serialized stories (4 books × 15 chapters/level). Run cross-device QA. | `data/hsk*-vocab.js`, `data/hsk*-stories.js` | Verify cumulative word constraints, mobile touch/swipe, `file://` loading, and offline behavior. |

---

## 8. Programmer QA & Testing Checklist

- [ ] **Zero-Server Check:** Open `index.html` directly via `file://` in Chrome, Safari, and Firefox — confirm zero CORS errors and zero network requests in DevTools Network tab.
- [ ] **Mobile Viewport Check:** Test at `375px` width (iPhone SE) and `1440px` desktop (centered `480px` column).
- [ ] **Unlock Flow Check:** Pass HSK 1 Unit 1 with 15/20 (75% → remains locked) and 16/20 (80% → stamps seal, unlocks Unit 2 and Chapter 1 across all 4 books).
- [ ] **Type-in Grading Check:** Confirm `你好`, `nǐ hǎo`, `ni3hao3`, and `nihao` all pass for `你好`.
- [ ] **Pagination Edge Cases:** Change Font Size (`S` → `L`) and toggle Pinyin `On`/`Off` while on the last page of a chapter — verify page count recalculates and never strands the user on a blank page.
- [ ] **Tap-to-Gloss Check:** Tapping a word inside Paginated Mode does *not* accidentally trigger a page turn; tapping punctuation does nothing; tapping outside dismisses cleanly.
- [ ] **Dev Quick-Unlock Snippet (Console Only — Not in UI):**
  ```javascript
  // Paste in browser DevTools console during development to unlock all HSK 1 units & chapters:
  const s = JSON.parse(localStorage.getItem("hsk_reader_state_v1"));
  s.levels.hsk1.unlockedUnits = Array.from({ length: 15 }, (_, i) => i + 1);
  s.levels.hsk1.unlockedChapters = Array.from({ length: 15 }, (_, i) => i + 1);
  localStorage.setItem("hsk_reader_state_v1", JSON.stringify(s));
  location.reload();
  ```
