# デジタル庁 Design System

## Overview

**デジタル庁 (Digital Agency of Japan)** was established on September 1, 2021. Its mission is:
> 「誰一人取り残されない、人に優しいデジタル化」  
> "Human-friendly digitalization where no one is left behind"

The agency leads data-driven policy decision-making and visualization across the Japanese government. This design system covers:

- **デジタル庁 Design System** — the main government-wide design system used across all agency websites and services (published on Figma, publicly available)
- **ダッシュボードデザインの実践ガイドブック** — Dashboard Design Practitioner Guide (Power BI templates + 7 color palettes + grid system)

### Sources
- Uploaded PDF: `uploads/20260331_resources_dashboard-guidebook_guidebook_02.pdf` (Dashboard Guidebook v2, March 2026)
- Official site: https://www.digital.go.jp/en/resources/dashboard-guidebook
- Color codes: https://www.digital.go.jp/en/resources/dashboard-guidebook/color-palette/color-code
- Design system: https://www.digital.go.jp/en/policies/servicedesign/designsystem
- **Figma (v2.13.0)**: https://www.figma.com/design/4UlcIIRbQIDRi0VPNbfSaK/デジタル庁デザインシステム-デザインデータ-v2.13.0--Community-?node-id=4-293
  - Node 4-293 = Color overview / Style guide page
  - Community file — open in Figma to inspect all components

---

## CONTENT FUNDAMENTALS

### Tone & Voice
- **Formal but approachable** — government communication that prioritizes clarity over jargon
- **User-first framing** — copy is always written from the user's perspective (何ができるか / what you can do), not the system's
- **Concise** — no marketing fluff; every sentence must earn its place
- **Polite but not overly bureaucratic** — avoids 役所言葉 (bureaucratic language); prefers plain Japanese
- **「です・ます」調** — polite form throughout; never casual

### Writing rules
- **No emoji** in government UI contexts
- **Kanji restraint** — uses hiragana where possible for accessibility (e.g., 行う → おこなう in body text)
- **Katakana for loanwords** — e.g., ダッシュボード, フィルター, グリッド
- **Numbers** — use half-width Arabic numerals (1, 2, 3) not kanji numbers in data contexts
- **Units** — always specify: px, %, kg, etc.
- **Accessibility labels** — external links labeled with (外部リンク); PDFs include file type and size

### Examples (from Dashboard Guidebook)
- ✅ 「データをわかりやすく可視化することで、関係者間で正しい共通認識を持つ」
- ✅ 「知りたいことを知れる」「誤解を生まない」 — simple, direct principles
- ✅ 「シンプルにする：不要な要素を排除し、重要な情報を際立たせます」
- ❌ Avoid: vague promises, corporate buzzwords, overly technical jargon without explanation

---

## VISUAL FOUNDATIONS

### Color Usage Discipline (重要)
Color is used **sparingly** — it carries meaning, never decoration. Over-coloring (especially red) weakens the message.

- **赤は「真のエラー」専用** — Reserve red strictly for genuine errors and destructive actions (削除, 入力エラー, システム障害). Do **not** use red for:
  - Negative or downward metrics → use neutral gray `--color-delta-down` (#626264)
  - Warnings → use yellow/orange (`--color-warning-y` / `--color-warning-o`)
  - Emphasis or attention → use the brand green or weight/size instead
- **One accent per view** — within a single slide or card group, limit colored fills to the brand green plus at most one status color. Let neutrals (gray scale + white) do most of the work.
- **Trend indicators** — up = green only when the direction is genuinely good; down = neutral gray, never red by default.
- **Banners/callouts** — prefer neutral gray containers; reserve a colored (green/red) container for the single most important message on the view.
- **Status pills** — default to neutral; color only the exceptions that need attention.

### Color System
Two interrelated color systems coexist:

**1. Web Design System Colors** (brand: グリーンクロス green)
- **Brand / Logo green**: `#10A840` (株式会社グリーンクロス corporate green)
- **Primary** (interactive, WCAG AA): `#0B7A34` — buttons, links, focus
- **Primary hover**: `#10A840`
- Body text: `#000000`
- Label/secondary text: `#626264`
- Background standard: `#F8F8FB` (off-white)
- Background control: `#F1F1F4`
- Success: `#197A4B`
- Error: `#CE0000`

> Note: the brand/primary color was changed from デジタル庁's deep blue (`#0017C1`) to the グリーンクロス corporate green per brand requirement. Token name: `--color-brand-*` / `--color-primary`. All interactive blues across components were repointed to the green scale; the 10-hue primitive palette still documents true Blue as a reference primitive.

**2. Primitive Color System** — 10 color families × 13 grades each:
Blue · Light Blue · Cyan · Green · Lime · Yellow · Orange · Red · Magenta · Purple

**3. Dashboard Palette System** — 7 interchangeable palettes (subset of above):
Solid Gray · Blue · Light Blue · Cyan · Green · Orange · Red

**Neutral Gray** — 14 grades (White → Black), with named contrast thresholds:
- `Gray-536` (#767676) = 4.5:1 contrast on both white and black (text requirement)
- `Gray-420` = 3:1 contrast on white (non-text requirement)

### Typography
- **Primary font**: `Noto Sans JP` — covers hiragana, katakana, kanji + Latin (OFL 1.1, Google Fonts)
- **Monospace font**: `Noto Sans Mono` — for code, data, numeric values
- **No serif** — accessibility and screen readability
- **Font weights**: N=400 (Normal), B=700 (Bold) only
- **Minimum size**: 16px for body/UI; 14px only in constrained areas (footer); nothing below 14px permitted

### Text Style Categories (official token naming: `{Style}-{Size}{Weight}-{LineHeight}`)
| Category | Token prefix | Use | Line height | Letter spacing |
|----------|-------------|-----|-------------|----------------|
| Display  | `Dsp-`      | ヘッドコピー・視覚的インパクト (48–64px) | 140% | 0 |
| Standard | `Std-`      | 見出し・本文 (16–45px) | 140–175% | 0/1%/2% by size |
| Dense    | `Dns-`      | 管理画面・業務システム (14–17px) | 120–130% | 0 |
| Oneline  | `Oln-`      | UIパーツ・ボタン (14–17px) | 100% | 2% |
| Mono     | `Mono-`     | コード・等幅数値 (14–17px) | 150% | 0 |

**Examples**: `Std-16N-170` = Standard / 16px / Normal / 170% line-height  
**Body default**: `Std-16N-170` or `Std-17N-170`  
**Button label**: `Oln-16B-100`

### Spacing
- Base unit: **8px grid**
- Common values: 4, 8, 12, 16, 24, 32, 48, 64px
- Dashboard cards: 16px inner padding standard

### Corner Radii
- **R4** — small components (≤40px short side): chips, tags, badges
- **R8** — medium components (41–119px): cards, inputs, buttons
- **R12** — large containers (≥120px): modal panels, large cards

### Backgrounds & Surfaces
- Near-white backgrounds (`#F8F8FB`) — default; light but not harsh white
- Neutral card surface — white `#FFFFFF` on `#F8F8FB` page background
- **No gradients** — flat, clean surfaces; accessibility-first
- **No textures or decorative patterns** — data clarity is paramount

### Elevation / Shadows
- Minimal shadow use; prefer borders for separation
- Thin 1px borders in `#E8E8EB` range for card separation
- No dramatic drop shadows; data dashboards use background color differentiation

### Animation & Motion
- **Minimal / functional** — transitions serve information, not decoration
- Subtle fades and opacity transitions (no bounces, springs, or dramatic motion)
- Easing: ease-in-out; duration: 150–200ms for state changes
- Hover states: slight background color shift (e.g., Control → slightly darker)

### Hover & Press States
- Hover: background lightens or darkens subtly; no color hue shift
- Active/Press: slightly darker background
- Focus: visible outline (keyboard accessibility is critical)
- No opacity-based hover states — use color tokens

### Links
- Default: `#0B7A34` (brand green) with underline
- Visited: purple `#7B30D0` (hue distance from green for color-vision accessibility)
- Hover: `#10A840` (logo green)
- External: icon appended; opens in new tab
- No bare URLs in body copy

### Layout
- **Grid-based** — 12-column for web; 2–6 column for dashboards (16:9)
- Dashboard grid: powers of 2 divisions of the canvas
- Fixed header navigation; scrolling content area
- Max content width: typically 960–1200px centered

### Imagery
- **No decorative imagery** on dashboards — data only
- Charts are the primary visual: bar, line, pie, map
- Icons used sparingly; functional only
- Color of charts: palette-driven (7 palettes), never random

### Iconography
See ICONOGRAPHY section below.

---

## ICONOGRAPHY

### Approach
- **Functional icons only** — no decorative illustration
- External link icon (→ or ↗) appended to external links
- PDF/download icons for file links
- Navigation icons for bottom nav on mobile
- No custom illustration; no mascots; no emoji

### Icon System
- デジタル庁 uses a minimal set of SVG icons matching the clean, geometric aesthetic
- Icons are thin-stroke or filled depending on context; consistent 24px base size
- The design system references icons that pair with Noto Sans aesthetics (clean, neutral)

### Logos
- デジタル庁 logo: horizontal lockup (Japanese text + English)
- Available as SVG from the official site
- See `assets/` for copies

---

## FILE INDEX

```
README.md               ← You are here
SKILL.md                ← Agent skill definition
colors_and_type.css     ← CSS custom properties for all tokens
assets/
  logo-en.svg           ← Digital Agency logo (English)
  logo-ja.svg           ← Digital Agency logo (Japanese)
preview/
  colors-neutral.html   ← Neutral / gray color swatches
  colors-semantic.html  ← Semantic colors (success, error, link)
  colors-palettes.html  ← 7 dashboard color palettes
  type-scale.html       ← Typography scale specimen
  type-japanese.html    ← Japanese type specimen
  spacing-tokens.html   ← Spacing + radii + shadow tokens
  components-buttons.html   ← Button states
  components-inputs.html    ← Form inputs
  components-cards.html     ← Card variants
  components-badges.html    ← Badges, chips, labels
  components-navigation.html ← Navigation patterns
ui_kits/
  dashboard/
    README.md           ← Dashboard UI kit notes
    index.html          ← Interactive dashboard prototype
    Header.jsx          ← Dashboard header
    Sidebar.jsx         ← Navigation sidebar
    KPICard.jsx         ← Metric/KPI card
    Chart.jsx           ← Chart components (bar, line)
    FilterBar.jsx       ← Filter/control bar
```
