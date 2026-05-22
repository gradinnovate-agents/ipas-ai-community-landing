# iPAS AI Community Landing UI Design

## 1. Design Intent

This landing page introduces a community project that uses AI-assisted course generation plus human review to produce iPAS AI application learning materials. The page must make three things clear within the first viewport:

1. This is a community-driven iPAS AI application material project.
2. Generated materials are reviewed by people before being promoted as public learning resources.
3. LINE is the main entry point for requesting materials, joining review work, and following updates.

Primary conversion:

- Join the LINE community.

Secondary conversions:

- View generated or reviewed material examples.
- Apply to become a reviewer.
- Understand the generation and review workflow.

The page should feel credible, operational, and useful. Avoid a generic AI startup style. The product signal should come from the LINE interaction, material viewer, review workflow, and published artifact examples.

## 2. UX Principles

- Trust before hype: Explain the review pipeline, limitations, and status labels before making broad claims.
- Mobile-first: Many visitors will arrive from LINE on a phone. The first screen must work well at 360px width.
- Human accountability: Make review ownership, checklist status, and publication status visible.
- Source traceability: Materials should link to task metadata, references, artifacts, and review notes when available.
- Community contribution clarity: A visitor should immediately understand how to help without reading a long manifesto.
- No official endorsement confusion: The site must clearly say it is not an official iPAS site.
- Low-friction action: Every major section should have a relevant CTA, but the primary CTA remains LINE join.

## 3. Page Structure

### 3.1 Navigation

Desktop:

- Left: wordmark `iPAS AI 共學`
- Right links: `教材`, `生成流程`, `審查標準`, `FAQ`
- Primary button: `加入 LINE 社群`

Mobile:

- Compact header with wordmark and LINE CTA.
- Menu button may reveal secondary links.
- Optional sticky bottom CTA: `加入 LINE 社群`

Behavior:

- Sticky header with solid surface after scroll.
- Do not overlap content.
- Active section state when scrolling.

### 3.2 Hero

Goal: explain the project and convert to LINE.

Layout:

- Two-column desktop layout.
- Left: headline, supporting copy, CTAs, status strip.
- Right: product preview, not decorative illustration.
- Mobile: copy first, then preview.

Hero headline:

> iPAS AI 應用教材共創社群

Supporting copy:

> 用 AI 產生教材初稿，由社群認領審查題目、解析、排版與引用，再公開給需要準備 iPAS AI 應用能力認證的人使用。

Primary CTA:

- `加入 LINE 社群`

Secondary CTA:

- `查看教材範例`

Hero preview:

- LINE chat mockup showing a material request.
- Material viewer card showing generated PPTX/PDF/viewer links.
- Review status badges: `AI 初稿`, `待審查`, `已認領`, `已公開`.

Avoid:

- Gradient-only hero.
- Abstract AI orbs.
- Large marketing claims like guaranteed exam passing.

### 3.3 Trust Pipeline Strip

Compact visual pipeline:

`LINE 需求` -> `AI 產生教材` -> `社群審查` -> `修正` -> `公開教材`

Each step should have an icon and one short line. Use lucide-style icons if implemented later:

- `MessageCircle`
- `Bot`
- `ClipboardCheck`
- `RefreshCw`
- `ExternalLink`

### 3.4 Why This Exists

Explain the user problem in concrete terms:

- iPAS AI application exam preparation needs structured Traditional Chinese materials.
- Generated content is useful but must be checked for correctness, exam alignment, wording, and layout.
- Community review can turn generated drafts into reusable public resources.

Recommended layout:

- Three concise text blocks.
- No nested cards inside cards.
- Use clear section heading and body text.

### 3.5 How It Works

Show the operating model as a stepper.

Steps:

1. 在 LINE 送出教材需求
2. 系統整理主題、用途、受眾與頁數
3. Docker agent 產生教材與檢查輸出
4. 內容進入公開審查佇列
5. 社群成員認領並填寫審查結果
6. 修正後公開到教材索引

Desktop:

- Horizontal process with readable labels.

Mobile:

- Vertical timeline.

### 3.6 Material Preview

Show 3 to 6 material cards.

Card content:

- Title
- Audience
- Material type: PPTX, PDF, viewer
- Review status badge
- Last updated date
- Primary action: `開啟教材`
- Secondary action: `查看審查紀錄`

Status badges:

- `AI 初稿`
- `公開審查中`
- `已認領`
- `需修正`
- `已修正`
- `人工審查完成`
- `已公開`
- `已下架`

Empty state:

> 目前尚無已公開教材。可以先加入 LINE 社群，追蹤第一批教材審查進度。

### 3.7 Reviewer Recruitment

Goal: make contribution approachable and specific.

Reviewer roles:

- 考點審查: 檢查是否對齊 iPAS AI 應用能力認證常見考點。
- 解析審查: 檢查題目解析是否正確、完整、沒有誤導。
- 排版審查: 檢查 PPTX/PDF 是否可讀、沒有溢位、字體正常。
- 引用審查: 檢查外部資料是否有 URL、日期與脈絡。

CTA:

- `我想認領審查任務`

Microcopy:

> 不需要一次審完整份教材。可以從一個章節、一組題目或一頁投影片開始。

### 3.8 LINE Interaction Demo

Use a chat-style preview inspired by the expected LINE entry flow.

Example conversation:

- User: `製作 iPAS AI 應用能力認證題庫解析，繁體中文，20 頁，備考用`
- Bot: `我整理好了，可以送出產生：主題、用途、受眾、頁數。`
- User: `送出`
- Bot: `教材生成中。完成後會通知你。`
- Bot: `教材完成了：開啟 viewer / 下載 PPTX / 查看審查狀態`

Design notes:

- Use LINE green only for user bubbles and primary LINE CTA.
- Keep bot bubbles neutral.
- Do not make the entire site LINE green.

### 3.9 Quality System

Show that publication is not just generation.

Use a concise checklist:

- 題目與解析正確
- 沒有缺漏必要背景
- 有引用來源與 URL
- PPTX 字體正常
- 圖表可讀
- 沒有內容溢位
- 狀態與審查紀錄完整

Optional metadata preview:

- Task ID
- Generated date
- Reviewer
- Review status
- Artifact links
- Source references

### 3.10 FAQ And Disclaimer

FAQ items:

- 這是官方 iPAS 教材嗎？
- 加入社群需要付費嗎？
- 產生的內容可以直接拿來準備考試嗎？
- 我不是專家也能幫忙嗎？
- 教材會怎麼公開？

Required disclaimer:

> 本專案不是 iPAS 官方網站，也不代表官方教材。內容由 AI 產生初稿並經社群審查，仍建議搭配官方公告、考試簡章與可信資料來源使用。

### 3.11 Final CTA

Short closing section:

Headline:

> 一起把 AI 生成內容變成可用的備考教材

Buttons:

- `加入 LINE 社群`
- `查看教材範例`

## 4. Visual Direction

Design theme:

- Academic credibility plus community operations.
- Clear, calm, review-oriented.
- Avoid one-note green, purple-blue AI gradients, and decorative blobs.

Color palette:

| Token | Hex | Usage |
| --- | --- | --- |
| `--color-ink` | `#0F172A` | Primary text, headings |
| `--color-muted` | `#475569` | Secondary text |
| `--color-border` | `#CBD5E1` | Dividers, card borders |
| `--color-surface` | `#F8FAFC` | Page background |
| `--color-panel` | `#FFFFFF` | Cards and panels |
| `--color-brand` | `#0369A1` | Brand actions, links, nav accents |
| `--color-brand-soft` | `#E0F2FE` | Soft brand backgrounds |
| `--color-line` | `#06C755` | LINE CTA and user chat bubbles only |
| `--color-gold` | `#CA8A04` | Badges, review emphasis |
| `--color-success` | `#16A34A` | Passed review states |
| `--color-warning` | `#D97706` | Needs attention |
| `--color-danger` | `#DC2626` | Blocked or deprecated |

Palette rules:

- LINE green is an accent, not the dominant theme.
- Use blue for institutional trust and navigation.
- Use gold sparingly for credential or review emphasis.
- Status colors must always include text labels, not color alone.

## 5. Typography

Recommended font pairing:

- Headings: `Noto Serif TC`, fallback `Noto Sans TC`, `PingFang TC`, `Microsoft JhengHei`, serif.
- Body/UI: `Noto Sans TC`, fallback `PingFang TC`, `Microsoft JhengHei`, system-ui, sans-serif.
- Code or task IDs: `ui-monospace`, `SFMono-Regular`, `Menlo`, monospace.

CSS font stacks:

```css
:root {
  --font-heading: "Noto Serif TC", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", serif;
  --font-body: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}
```

Type scale:

| Token | Size | Line height | Usage |
| --- | ---: | ---: | --- |
| `text-xs` | 12px | 18px | metadata, badges |
| `text-sm` | 14px | 22px | secondary UI |
| `text-base` | 16px | 26px | body |
| `text-lg` | 18px | 30px | lead copy |
| `text-xl` | 20px | 32px | card heading |
| `text-2xl` | 24px | 34px | section subheading |
| `text-4xl` | 40px | 52px | desktop hero |
| `text-5xl` | 56px | 68px | wide desktop hero |

Rules:

- Do not scale type directly with viewport width.
- Keep letter spacing at `0`.
- For mobile hero, use 32px to 40px depending on available width.

## 6. Layout Tokens

Grid:

- Desktop content max width: `1120px`.
- Wide preview max width: `1200px`.
- Use 12-column grid on desktop.
- Use single column on mobile.

Spacing:

- Base grid: `8px`.
- Section spacing desktop: `80px` to `96px`.
- Section spacing mobile: `48px` to `64px`.
- Component gap: `16px`, `24px`, `32px`.

Shape:

- Cards: `8px` radius.
- Buttons and badges: `999px` radius.
- Chat bubbles: `16px` radius with one corner adjusted for direction.

Borders and shadows:

- Prefer borders over heavy shadows.
- Use subtle shadow only for floating header or hero preview.

## 7. Component Specs

### 7.1 Button

Variants:

- Primary LINE: green background, dark readable text or white if contrast passes.
- Primary brand: blue background, white text.
- Secondary: white background, blue border, blue text.
- Tertiary: text link with arrow icon.

Rules:

- Minimum height: `44px`.
- Include icon for external links or LINE actions.
- Focus ring must be visible.

### 7.2 Status Badge

Status labels and suggested colors:

| Status | Label | Color |
| --- | --- | --- |
| `generated` | `AI 初稿` | brand blue |
| `public_review` | `公開審查中` | gold |
| `claimed` | `已認領` | slate |
| `needs_fix` | `需修正` | warning |
| `fixed` | `已修正` | brand blue |
| `human_reviewed` | `人工審查完成` | success |
| `published` | `已公開` | success |
| `deprecated` | `已下架` | danger |

### 7.3 Material Card

Fields:

- Title
- Short description
- Audience tag
- Status badge
- Artifact chips: `Viewer`, `PPTX`, `PDF`
- Review metadata
- CTA row

Behavior:

- Entire card may be clickable, but explicit buttons must remain keyboard accessible.
- On mobile, artifact chips wrap cleanly.

### 7.4 Review Task Card

Fields:

- Task title
- Section or artifact scope
- Needed review type
- Estimated effort
- Current assignee
- Status
- CTA: `認領審查`

### 7.5 Pipeline Stepper

Use icon, title, one-sentence description.

Desktop:

- Horizontal layout.

Mobile:

- Vertical list with left border or numbered markers.

### 7.6 Chat Preview

Elements:

- Header: LINE-like contact name `iPAS AI 共學`
- User bubbles: LINE green
- Bot bubbles: neutral gray
- Link preview card for viewer URL

Rules:

- The preview is illustrative and should not impersonate LINE branding beyond familiar chat structure.
- Use accessible text, not image-only chat content.

### 7.7 FAQ Accordion

Requirements:

- Keyboard accessible.
- Clear expanded/collapsed state.
- Default open item may be the official-disclaimer question.

## 8. Responsive Behavior

Breakpoints:

- `sm`: 480px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

Mobile requirements:

- No horizontal scroll at 360px.
- Primary CTA visible in hero without excessive scrolling.
- Hero preview should not exceed viewport width.
- Cards stack vertically.
- Tables convert to cards or scroll containers with visible affordance.
- Touch targets at least 44px.

Desktop requirements:

- Hero should show both value proposition and product preview.
- Material cards can use a 3-column grid.
- Review roles can use a 4-column grid only if copy remains readable.

## 9. Accessibility

Required:

- WCAG AA contrast for all text.
- Semantic headings in order.
- Buttons and links must have clear accessible names.
- Form fields must have labels.
- Focus states visible on keyboard navigation.
- Reduced motion support.
- Images and previews must have alt text.
- Status cannot rely on color alone.

Motion:

- Small transitions under 200ms.
- Disable decorative animation when `prefers-reduced-motion: reduce`.

## 10. States And Feedback

Loading:

- Skeleton cards for material index.
- Button spinner only after click.

Empty:

- Show a useful next action, usually `加入 LINE 社群`.

Error:

- Explain the failed action and provide retry.
- Do not expose internal stack traces.

Success:

- For join actions, open LINE link.
- For reviewer signup, show confirmation and next step.

## 11. Content Guidelines

Voice:

- Practical, transparent, community-oriented.
- Traditional Chinese by default.
- Avoid overclaiming.

Avoid:

- `保證通過`
- `官方教材`
- `完全正確`
- Generic slogans like `AI 賦能未來`.

Preferred phrases:

- `AI 產生初稿`
- `社群審查`
- `公開教材`
- `可追溯的審查紀錄`
- `搭配官方資料使用`

## 12. Suggested Implementation

Recommended MVP stack:

- Static site first.
- Cloudflare Pages deployment.
- Plain HTML/CSS/TypeScript or Astro if content collections are needed.

Suggested file structure:

```text
src/
  components/
    Button.tsx
    StatusBadge.tsx
    MaterialCard.tsx
    PipelineStepper.tsx
    ChatPreview.tsx
    FAQAccordion.tsx
  data/
    materials.json
    faq.json
  styles/
    tokens.css
    global.css
```

Data model for future material cards:

```json
{
  "id": "gen_01KRMMT5ZSYC507Z9R80JT91H6",
  "title": "iPAS AI 應用能力認證題庫解析",
  "audience": "備考者",
  "status": "public_review",
  "updatedAt": "2026-05-21",
  "artifacts": {
    "viewer": "https://pages.projectai.tw/tasks/gen_01KRMMT5ZSYC507Z9R80JT91H6/viewer.html",
    "pptx": null,
    "pdf": null
  }
}
```

## 13. Acceptance Criteria

- First viewport clearly communicates project, LINE entry, and human review workflow.
- Primary CTA is visible on desktop and mobile.
- Page works at 360px without horizontal overflow.
- LINE green is used intentionally and does not dominate the full visual system.
- Material cards expose status and artifact links.
- Reviewer section explains concrete contribution roles.
- Disclaimer is visible before or near FAQ.
- All interactive controls have hover, active, focus, loading, and disabled states.
- Text contrast passes WCAG AA.
- No decorative gradient blobs or abstract AI-only hero.

## 14. Open Questions

- What is the final LINE join URL?
- Should reviewer signup happen inside LINE only, or through a web form first?
- What is the first public material sample to feature?
- Will the material index read from static JSON, R2 metadata, or an API?
- Is there a project logo, or should the MVP use a wordmark only?
