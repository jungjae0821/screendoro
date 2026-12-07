# screendoro: mobile

Applies below 640px, on top of `SKILL.md`.

## Rules
- Touch: buttons, icon buttons, inputs and selects are 44px high (icon-only 44 square), dense ones too. Tappable rows and menu items ≥48px.
- Top bar: 56px, title centered. Left: the menu button, if any. Right: one action or an empty slot of the same width.
- 5+ menu items: a 44px menu button at the left of the top bar opens a full-width panel under it, one 48px link per row. It closes on link click, Escape and the button.
- 4 items or fewer: a floating bottom bar instead. Icon above a 12px label, current item `--primary`, `--surface` at 92% (no blur), 1px `--border`, radius 12, `--shadow-float`, above the safe area. The page gets bottom padding of its height.
- Never hide menu items behind a sideways scroll.
- Form and dialog actions: full width, stacked, primary on top. Other button groups stay on one line and scroll sideways.
- Filters above a list: one sideways-scrolling row, groups split by an 8px gap and a 1px `--border` divider. Over 8 options: one "Filter" button with the active count ("Filter 2") opening a full-height sheet. The list starts in the top third of the screen.
- Image beside text: if the text column would be under 20 characters, put the image above.
- Side-by-side blocks stack into one column; label columns get narrower.
- No sideways page scroll.

## Web
Add after the CSS in `web.md`:

```css
.topbar { display: grid; grid-template-columns: 44px 1fr 44px; align-items: center; height: 56px; padding: 0 8px; background: var(--surface); border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 10; }
.topbar-title { text-align: center; font-size: 20px; }
.menu-panel { position: fixed; top: 56px; left: 0; right: 0; background: var(--surface); border-bottom: 1px solid var(--border); box-shadow: var(--shadow-float); padding: 8px 0; z-index: 9; }
.menu-panel a { display: flex; align-items: center; height: 48px; padding: 0 16px; color: var(--text); text-decoration: none; }
.menu-panel a:hover { background: var(--hover); }
.menu-panel a[aria-current="page"] { color: var(--primary); background: var(--hover); font-weight: 600; }
:root { --bar-bg: color-mix(in srgb, var(--surface) 92%, transparent); }
@media (prefers-reduced-transparency: reduce) { :root { --bar-bg: var(--surface); } }
.tabbar { position: fixed; left: 8px; right: 8px; bottom: calc(8px + env(safe-area-inset-bottom)); display: flex; justify-content: space-around; height: 64px; z-index: 10; background: var(--bar-bg); border: 1px solid var(--border); border-radius: 12px; box-shadow: var(--shadow-float); }
.tabbar a { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; flex: 1; font-size: 12px; color: var(--text); text-decoration: none; }
.tabbar a[aria-current="page"] { color: var(--primary); font-weight: 600; }
@media (min-width: 640px) { .topbar, .menu-panel, .tabbar { display: none; } }
@media (max-width: 639px) {
  body:has(.tabbar) { padding-bottom: calc(80px + env(safe-area-inset-bottom)); }
  .actions { flex-direction: column-reverse; align-items: stretch; }
  .btn, .btn-sm, input:not([type=checkbox], [type=radio]), select { height: 44px; }
  .icon-btn, .icon-btn.btn-sm { width: 44px; height: 44px; }
}
```

- Menu: `.topbar` with an `.icon-btn` (Lucide `menu` / `x`, `aria-expanded`, `aria-controls`) opening `.menu-panel` (starts `hidden`), or `.tabbar`. The CSS hides them from 640px; desktop keeps its own menu, hidden under 640px.
- Sideways rows: `display: flex; overflow-x: auto; max-width: 100%`, children `flex: none; white-space: nowrap`.

## Flutter
- `AppBar(centerTitle: true)`.
- 5+ items: a `leading` menu `IconButton` opening a `NavigationDrawer` with `selectedIndex` (look from `navigationDrawerTheme`).
- 4 or fewer: `NavigationBar`, `Scaffold(extendBody: true)`, `backgroundColor: colorScheme.surface.withValues(alpha: .92)`, list bottom padding `MediaQuery.paddingOf(context).bottom + 80`.
- Touch: `minimumSize: Size(0, 44)`, `IconButton` `fixedSize: Size(44, 44)`, field `contentPadding` vertical 12. Keep the default `tapTargetSize`.
- Form and dialog actions: a `Column` of buttons with `minimumSize: Size.fromHeight(44)`, primary first.
- Filter chips in a horizontal `SingleChildScrollView`.

## Check
At 375px (Flutter: phone emulator or `MediaQuery` override): every menu item is reachable and nothing hides under the bottom bar. Web: `document.documentElement.scrollWidth === innerWidth` and the wrap check in `web.md` returns nothing. Flutter: no overflow warnings.
