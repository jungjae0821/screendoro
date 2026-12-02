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
| `--hover` | `#EFEDE8` | `#262A2F` | hover, selected bg |
| `--text` | `#1C1D1F` | `#ECEBE8` | body |
| `--text-muted` | `#6B6A66` | `#9C9A95` | labels |
| `--primary` | `#1F6F50` | `#4FB58A` | buttons, links, focus |
| `--primary-hover` | `#1A5E44` | `#6BC49E` | primary hover |
| `--on-primary` | `#FFFFFF` | `#15171A` | text on primary |
| `--accent` | `#B04E1C` | `#F08A50` | max one per screen |
| `--on-accent` | `#FFFFFF` | `#15171A` | text on accent |

- Spacing: `4 8 12 16 24 32 48`
- Type: `12 14 16 20 24 32` px. Body 16 (tables 14), h1 32, h2 24. Line height 1.5 body, 1.25 headings.
- Radius: 4 small, 8 buttons/inputs/cards, 12 dialogs. No pills.
- Shadow only on floating layers: `0 4px 16px rgb(0 0 0 / .12)` (dark `.4`).
- States: hover `--hover` (primary: `--primary-hover`); focus 2px `--primary` outline, offset 2; disabled opacity .4; selected `--primary` text on `--hover`.
- Icons: one outline set, 20px (16 in dense rows), current text color.

## 3. Rules
- Title font only for headings ≥20px, weight normal, no synthesis. Everything else: system sans; small headings 600.
- No subtitle under a title.
- No double borders.
- No one-sided colored border or inset shadow.
- No gradients, centered hero with tag, identical icon-card rows, emoji icons.
- Contrast ≥4.5:1. Accent as text only ≥20px.
- Glass: max one per screen, only for controls floating over images or scrolling content. Text on glass uses `--text`.

## 4. Tables (if any)
- Header 12–14px, 600, `--text-muted`, sticky.
- Rows 40px (dense 32), 1px `--border` between rows only. No zebra, no vertical lines.
- Numbers right-aligned, tabular figures. Text left-aligned.
- No extra bordered wrapper.

## 5. Check before finishing
Re-check sections 2–4 with the check in `web.md` or `flutter.md`.
