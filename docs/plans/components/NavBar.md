---
kind: component
component: NavBar
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=235-2441
facts_complete: true
open_questions: 0
---

# NavBar Component Plan — Revision 2

> Updates the existing NavBar to cover all 3 Figma variants from node 235:2441, fixing styling differences and adding missing CSS for stays and expanded variants.

## 1. Request and Rules

- Request: Update NavBar to match Figma node 235:2441 (3 variants: Main, Stays, Expanded Stays)
- Read rules: `docs/ai-component-workflow.md` v1.0
- Figma file/node: ubPhAsweuHtOnu7f7snxEw / 235:2441
- Token baseline: src/tokens/tokens.css

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma node 235:2441, 3 variants | Top navigation bar with logo, search bar, user menu; 3 display variants | Confirmed: NavBar |
| Clickable areas | Figma shows text fields, search button, user icons | All interactive: fields, search, host link, globe, menu, profile | Confirmed: all interactions |
| Background | Figma: two-layer frosted glass (main), white pill (stays), white rounded rect (expanded) | Variant-specific backgrounds | Confirmed by Figma |
| Logo | Figma SVG asset (102×32, #FF385C fill) | Inline SVG in the component | Confirmed: use Figma SVG |

## 3. Existing Components and Scope

- Existing: `src/components/NavBar/NavBar.tsx`, `.css`, `.stories.tsx` — update in place
- Imports: `UserMenu` (existing), `ButtonIcon` (existing)
- Logo: inline SVG from Figma asset (replaces PNG)
- Files to change: NavBar.tsx, NavBar.css, NavBar.stories.tsx

## 4. Nested Parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Airbnb-logo (2320:3055) | unknown | none | Main Navigation (8:297) | none — drawn inside this part from the Figma SVG | confirmed |
| UserMenu / Login (8:194) | UserMenu | — | Main Navigation (8:297) | UserMenu (import existing) | confirmed |
| ButtonIcon (menu) | ButtonIcon | menu | Main Navigation (8:297) | ButtonIcon { type="menu" } | confirmed |
| ButtonIcon (profile) | ButtonIcon | profile | Main Navigation (8:297) | ButtonIcon { type="profile" } | confirmed |

## 5. Figma States and Sizes

| Figma Node ID / Combination | Size | Applied area | Key structure | Code API/CSS link | Confirmed |
|---|---|---|---|---|---|
| 8:297 Main Navigation | 1441×80 | Full navbar | Logo (left) + centered search pill + user area (right), frosted glass bg | ds-navbar--main | confirmed |
| 235:2440 Stays Navigation | 352×48 | Collapsed search pill | Field texts + separators + search button, white bg, border, shadow, pill shape | ds-navbar--stays | confirmed |
| 234:4360 Expanded Stays Navigation | 744×136 | Expanded search | 4 field columns (180×70 each) + search button below (137×46), rounded-[20px], border | ds-navbar--expanded | confirmed |

## 6. Colors, Alpha, and Design Tokens

| Element / State | Figma value | primitive | semantic | CSS value | Confirmed |
|---|---|---|---|---|---|
| Main bg layer 1 | rgba(255,255,255,0.4) mix-blend-plus-lighter | shade-01 @ 40% | bg-overlay | rgba(255,255,255,0.4) + mix-blend-mode: plus-lighter | confirmed |
| Main bg layer 2 | rgba(255,255,255,0.7) backdrop-blur(25px) | shade-01 @ 70% | bg-blur | rgba(255,255,255,0.7) + backdrop-filter: blur(25px) | confirmed |
| Search pill bg (main/stays) | #FFFFFF | shade-01 | surface | var(--color-shade-01) | confirmed |
| Search pill border (main/stays) | #EBEBEB | neutral-02 | border | var(--color-neutral-02) | confirmed |
| Expanded border | #D3D3D3 | neutral-04 | border-strong | var(--color-neutral-04) | confirmed |
| Field text (active) | #222222 | shade-02 | text-primary | var(--color-shade-02) | confirmed |
| Field text (muted) | #5E5E5E | neutral-08 | text-secondary | var(--color-neutral-08) | confirmed |
| Expanded subtitle | #717171 | neutral-07 | text-tertiary | var(--color-neutral-07) | confirmed |
| Search button bg | #FF385C | primary-02 | primary | var(--color-primary-02) | confirmed |
| "Become a Host" text | #FF385C | primary-02 | primary-text | var(--color-primary-02) | confirmed |
| Expanded search text | #FFFFFF | shade-01 | text-on-primary | var(--color-shade-01) | confirmed |
| Shadow (search pill) | 0px 4px 2px rgba(0,0,0,0.04) | — | shadow | drop-shadow(0px 4px 2px rgba(0,0,0,0.04)) | confirmed |

## 7. Source Icons and Assets

| Asset | Source | Size | Appears in | Confirmed |
|---|---|---|---|---|
| Airbnb logo SVG | imgIcon (Figma SVG, #FF385C fill) | 102×32 | Main Navigation | confirmed |
| Separator lines | ChevronIcon (inline SVG, 24×1.5, rotated 90°) | 24×1.5 | All variants | confirmed |
| Search icon | NavSearchIcon (inline SVG, white stroke) | 16×16 | All variants | confirmed |
| Globe icon | GlobeIcon (inline SVG, stroke: shade-02) | 24×24 | Main Navigation | confirmed |

## 8. Public API and Behavior

| prop / event | Evidence | Default / allowed values | Actual behavior | Keyboard/disabled | Confirmed |
|---|---|---|---|---|---|
| variant | Figma variant property | "main" \| "stays" \| "expanded" | Switches layout/structure | — | confirmed |
| onSearch | Search button click | () => void | Fires on search button click | <button>, Enter/Space | confirmed |
| onFieldClick | Field section click | (field: string) => void | "where" \| "checkin" \| "checkout" \| "guests" | <button>, Enter/Space | confirmed |
| onHostClick | "Become a Host" click | () => void | Fires on host link click | <button>, Enter/Space | confirmed |
| onMenuClick | Menu icon click | () => void | Fires on menu ButtonIcon click | <button>, Enter/Space | confirmed |
| onProfileClick | Profile icon click | () => void | Fires on profile ButtonIcon click | <button>, Enter/Space | confirmed |

## 9. Q&A and User Decisions

| Question ID | Item | User answer | Resolved |
|---|---|---|---|
| Q-01 | Logo asset | Use Figma SVG (inline) | resolved |
| Q-02 | Behavior/callbacks | All interactions (onSearch, onFieldClick, onHostClick, onMenuClick, onProfileClick) | resolved |
| Q-03 | Expanded fields | Each field is a <button> calling onFieldClick | resolved |

## 10. Key Changes from Revision 1

### NavBar.tsx changes:
- Replace `<img src="/airbnb-logo.png">` with inline SVG logo from Figma
- Keep all callback props and variant structure
- Fix main variant: use two-layer background (not single color-mix)
- Fix main variant: logo uses SVG, positioned left
- Stays and expanded variants: structure already correct, ensure buttons have proper type="button"

### NavBar.css changes:
- **Main variant**: Root has no border-bottom; two-layer frosted glass bg (rgba(255,255,255,0.4) mix-blend-plus-lighter + rgba(255,255,255,0.7) backdrop-blur(25px))
- **Main variant**: Search pill border uses --color-neutral-02 (not neutral-03)
- **Stays variant**: Add all CSS — white bg, border neutral-02, shadow, pill shape (rounded-full), 48px height, gap-24px between fields and search button
- **Expanded variant**: Add all CSS — white bg, border neutral-04, rounded-[20px], 4 field columns (180×70, white bg, gap-4px between label/subtitle), search button below (137×46, primary-02 bg, rounded-full, white text)
- Fix text styles: 13pt semibold/regular for main/stays, 14pt semibold/regular for expanded

### NavBar.stories.tsx changes:
- Add Stays story (variant="stays")
- Add Expanded story (variant="expanded")
- Add play functions with fn() click assertions for all variants

## 11. Verification Plan

| Check target | Method | Evidence |
|---|---|---|
| All 3 variants render at correct sizes | Storybook + computed style | 1441×80, 352×48, 744×136 |
| Frosted glass bg (main) | Storybook with photo background | Two-layer blur visible |
| Search pill border color | computed style | #EBEBEB = neutral-02 |
| Expanded field columns | DOM layout | 4 × 180×70, white bg |
| All click callbacks fire | Storybook play with fn() | expect().toHaveBeenCalled() |
| No hard-coded colors | pnpm ds:guard G10 | All tokens |
| Typecheck | pnpm typecheck | Pass |

Required: `pnpm ai:check NavBar`, `pnpm ai:verify NavBar`, `pnpm typecheck`, `pnpm ds:guard`

## 12. User Review

- User decisions: SVG logo, all interactions, expanded fields as buttons
- Approved revision: 1 (previous, main variant only)
- This revision: 2 (all 3 variants, styling fixes)
