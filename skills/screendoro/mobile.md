# screendoro: mobile

Read for any screen that can be narrower than 640px. These rules apply below 640px; `SKILL.md` still applies.

## Rules
- Touch size: every button, icon-only button, input and select is 44px high (icon-only 44 square), dense ones too. Tappable rows and menu items are at least 48px high.
- Top bar: 56px high, page or product title centered. Left: the menu button (if any). Right: one action or an empty slot of the same width, so the title stays centered.
- Menu with 5 or more items: a 44px menu button (icon plus `aria-label`) at the left of the top bar opens a full-width panel under the bar; links one per row, 48px high. Close it on link click, Escape and the button.
- Menu with 4 items or fewer: a bottom bar floating over the content instead, icon above a 12px label, current item in `--primary`. It is translucent (`--surface` at 92% opacity, no blur, so it costs no GPU) so content stays visible behind it, has a 1px `--border`, radius 12 and `--shadow-float`, sits above the safe area, and the page gets bottom padding equal to its height so nothing ends up under it.
- Never hide menu items off-screen behind a sideways scroll.
- Form and dialog actions: full width, stacked, primary on top.
- Other button groups stay on one line and scroll sideways; each button keeps its text on one line.
- Filters above a list take one row at most, even with several groups: put every group in the same sideways-scrolling row with an 8px gap and a 1px `--border` divider between groups. With more than 8 options in all, show one "Filter" button (with the active count, "Filter 2") that opens a full-height sheet instead. The list must start in the top third of the screen.
- Image beside text: if the text column would be narrower than 20 characters, put the image above the text.
- Side-by-side blocks (two columns, previous/next) stack into one column. Label and value pairs use a narrower label column.
- No sideways page scroll.

## Web
Add this after the CSS in `web.md` (it uses the same tokens and `.icon-btn`):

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
body:has(.tabbar) { padding-bottom: calc(80px + env(safe-area-inset-bottom)); }
@media (max-width: 639px) {
  .actions { flex-direction: column-reverse; align-items: stretch; }
  .btn, .btn-sm, input:not([type=checkbox], [type=radio]), select { height: 44px; }
  .icon-btn, .icon-btn.btn-sm { width: 44px; height: 44px; }
}
```

- Menu: `.topbar` with `.icon-btn` (Lucide `menu` / `x`, `aria-expanded`, `aria-controls`) opening `.menu-panel`; or `.tabbar` for 4 items or fewer. Show these only under 640px; desktop keeps its own menu.
- Button groups: `display: flex; overflow-x: auto; max-width: 100%`, children `flex: none; white-space: nowrap`.

## Flutter
- `AppBar(centerTitle: true)`.
- 5 or more menu items: `leading` menu `IconButton` opening a `NavigationDrawer` with `selectedIndex` set to the current page; its selected look comes from `navigationDrawerTheme` in `flutter.md`. No bar or border on one side.
- 4 or fewer: `NavigationBar` with `Scaffold(extendBody: true)` and `backgroundColor: colorScheme.surface.withValues(alpha: .92)`, and list bottom padding `MediaQuery.paddingOf(context).bottom + 80`.
- Touch size: buttons, icon buttons and fields are 44 high (`minimumSize: Size(0, 44)`, `IconButton` `fixedSize: Size(44, 44)`, field `contentPadding` vertical 12); do not set `tapTargetSize: shrinkWrap`, so phones keep the default 48 tap area.
- Form and dialog actions: a `Column` of full-width buttons (`minimumSize: Size.fromHeight(44)`), primary first.
- Filter chips in a horizontal `SingleChildScrollView`.

## Check
At 375px wide (Flutter: a phone emulator or `MediaQuery` override), every menu item is reachable and nothing is hidden under the bottom bar. Web: `document.documentElement.scrollWidth === innerWidth` is true and the wrap check in `web.md` returns nothing. Flutter: no overflow warnings.
