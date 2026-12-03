---
name: screendoro
description: >-
  Design rules for user-facing UI on the web (HTML/CSS pages, components, mockups)
  and in Flutter apps. Use whenever you create or restyle a screen.
  Gives concrete color, spacing, type, radius and state values, uses the Gyeonggi Cheonnyeon
  title font for headings only, and keeps the result free of generic AI-template looks.
---

# screendoro

Web: also read `web.md`. Flutter: also read `flutter.md`.

## 1. Product first
Write one line on what the product and screen are for. Give the most space and contrast to that. No hero.

## 2. Values (do not invent others)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#F7F6F3` | `#15171A` | page |
| `--surface` | `#FFFFFF` | `#1E2125` | cards, panels, dialogs |
| `--border` | `#E2E0DA` | `#2E3238` | 1px lines |
| `--border-strong` | `#8F8D88` | `#6A6F77` | input borders |
| `--hover` | `#EFEDE8` | `#262A2F` | hover, selected bg |
| `--text` | `#000000` | `#FFFFFF` | body, headings, values |
| `--text-muted` | `#6B6A66` | `#9C9A95` | labels |
| `--primary` | `#1F6F50` | `#4FB58A` | buttons, links, focus |
| `--primary-hover` | `#1A5E44` | `#6BC49E` | primary hover |
| `--on-primary` | `#FFFFFF` | `#15171A` | text on primary |
| `--accent` | `#B04E1C` | `#F08A50` | max one per screen |
| `--on-accent` | `#FFFFFF` | `#15171A` | text on accent |
| `--danger` | `#B3261E` | `#F28B82` | errors, destructive |
| `--on-danger` | `#FFFFFF` | `#15171A` | text on danger |
| `--warning` | `#8A5A00` | `#E0B04A` | warnings (text, icons) |

Success uses `--primary`.

- Spacing: `4 8 12 16 24 32 48`
- Type: `12 14 16 20 24 32` px. Body 16 (tables 14), h1 32, h2 24, h3 20, h4 16. Line height 1.5 body, 1.25 headings.
- Radius: 4 small, 8 buttons/inputs/cards, 12 dialogs. No pills.
- Shadow only on floating layers: `0 4px 16px rgb(0 0 0 / .12)` (dark `.4`).
- States: hover `--hover` (primary: `--primary-hover`); disabled opacity .4; selected `--primary` text on `--hover`.
- Focus: buttons, links and other controls get a 2px `--primary` outline, offset 2. Text inputs, selects and textareas get no outline or ring; only their own 1px border turns `--primary`.
- Icons: one outline set, 20px (16 in dense rows), current text color.
- Motion: 150ms ease-out, opacity/transform only. None under reduced motion.
- Layout: content max 1200px, text blocks max 72ch. Breakpoints 640 / 1024.

## 3. Rules
- Title font only for headings ≥20px, weight normal, no synthesis. Everything else: system sans; small headings 600.
- No subtitle under a title, and no extra note under a title, table, list, card or section (captions, footnotes, "click to…" hints). Put needed context in a column header tooltip or in the content itself. Form help and error text are the only exception.
- No double borders.
- No one-sided colored border or inset shadow.
- No gradients, centered hero with tag, identical icon-card rows, emoji icons.
- Contrast ≥4.5:1; input borders ≥3:1. Accent as text only ≥20px.
- Status: never by color alone; add an icon or words. Accent never marks status.
- Glass: max one per screen, only for controls floating over images or scrolling content. Text on glass uses `--text`. A bottom menu bar (section 5) counts as that one; other floating controls on the screen then use `--surface`.

## 4. Alignment and text flow
- One grid per page. Page title, toolbars, tables, cards and footer share the same left and right edges. Nothing sticks out or is indented without a reason.
- Items on one row (icon, text, button, input) are centered on the same line. A section heading and its action (link or button) share the text baseline.
- Repeated items (cards, list rows, fields) use the same width, padding and gap. Cards in a row are the same height; their last line or action sits at the bottom.
- Short text stays on one line: names, labels, dates, numbers, buttons, menu items, table headers, tags. If it does not fit, cut it with an ellipsis and keep the full text in a tooltip. Titles in lists and cards: max 2 lines, then ellipsis.
- No text column narrower than 20 characters. A side column on desktop is at least 320px; if its text still breaks into a tall strip, widen it or move the content below.
- Label and value pairs: one fixed-width label column, values start on the same left line.
- Desktop: check at 1280px wide.

## 5. Mobile (narrower than 640px)
- Top bar: 56px high, page or product title centered. Left: the menu button (if any). Right: one action or an empty slot of the same width, so the title stays centered.
- Menu with 5 or more items: a 40px menu button (icon plus `aria-label`) at the left of the top bar opens a full-width panel under the bar; links one per row, 48px high. Close it on link click, Escape and the button.
- Menu with 4 items or fewer: a bottom bar floating over the content instead, icon above a 12px label, current item in `--primary`. It is translucent (glass, section 3) so content stays visible behind it, sits above the safe area, and the page gets bottom padding equal to its height so nothing ends up under it.
- Never hide menu items off-screen behind a sideways scroll.
- Button groups and filter chips stay on one line and scroll sideways; each button keeps its text on one line.
- Image beside text: if the text column would be narrower than 20 characters, put the image above the text.
- Side-by-side blocks (two columns, previous/next) stack into one column. Label and value pairs use a narrower label column.
- No sideways page scroll. Check at 375px wide.

## 6. Tables (if any)
- Header 12–14px, 600, `--text-muted`, sticky.
- Rows 40px (dense 32), 1px `--border` between rows only. No zebra, no vertical lines.
- Numbers right-aligned, tabular figures. Text left-aligned.
- No extra bordered wrapper.
- Narrow screens: scroll horizontally. Do not turn rows into cards.

## 7. Forms (if any)
- Input: height 40 (dense 32), padding 0 12, 1px `--border-strong`, radius 8, bg `--surface`. Focused: border `--primary`, no outline or ring.
- Label above, 14px 600 `--text`. Never use the placeholder as the label.
- Help or error text below, 14px. Error: `--danger` text and border, plus an icon.
- Validate on blur or submit, not on every keystroke.
- Mark optional fields "(optional)"; do not star required ones.
- One primary button per form, at the end.

## 8. Empty and loading
- Empty: one sentence and one action. No illustrations or emoji.
- Loading: skeleton in the content's shape; spinner only inside a button.

## 9. Check before finishing
Re-check sections 2–8 with the check in `web.md` or `flutter.md`.
