---
kind: component
component: NavBar
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=235-2441
facts_complete: true
open_questions: 0
---

# Navigation (NavBar) — Implementation Plan

## 1. Request and Rules

- Requested work: Update the existing NavBar component to match Figma Navigation (235:2441) with 3 variants. Use ButtonIcon component icons and NavSearch SVG from my-assets.
- Figma file · node · read time: `ubPhAsweuHtOnu7f7snxEw` · 235:2441 · 2026-12-02 11:16
- Token baseline: `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma: Navigation bar with 3 variants — Main, Stays, Expanded Stays | Top navigation bar. Main = full page header with logo + search pill + user actions. Stays = compact search pill. Expanded = open search form with 4 fields + search button. | Confirmed |
| Clickable areas | Search button, nav links, user menu items | Search button triggers search. Nav fields are clickable to expand. User menu items trigger actions. | Confirmed |
| Keyboard/focus | Search button is `<button>`, nav fields are interactive | Tab order: logo → nav fields → search button → user actions | Confirmed |

## 3. Existing Component and Change Scope

- Existing: `src/components/NavBar/NavBar.tsx` — single variant (Main Navigation only)
- Reason for change: Missing Stays and Expanded Stays variants. Styling needs token alignment. Search icon should use NavSearch SVG from my-assets.
- Files to change: `NavBar.tsx`, `NavBar.css`, `NavBar.stories.tsx`

## 4. Nested Parts

| Figma instance | Original component / set | Figma variant | Found in | Kit component and props | Status |
|---|---|---|---|---|---|
| Airbnb-logo (2320:3055) | unknown | none confirmed | Main Navigation (8:297) | none — rendered as `<img src="/airbnb-logo.png">` (existing approach, logo image) | confirmed — student chose "Keep existing PNG" (chosen in chat) |

- ButtonIcon (Figma inner layer): The Figma has ButtonIcon instances for profile/menu/globe icons in the Login area. The kit's `ButtonIcon` component has matching types: `profile`, `menu`, `search`. These will be used for the login area icons.
- NavSearch: The search icon inside the pink search button. SVG saved to `my-assets/icons/NavSearch.svg` and inlined in JSX.

## 5. Figma Variants

| Node ID / variant | Size | Key content |
|---|---|---|
| 8:297 · Main Navigation | 1441×80 | Frosted glass bg, Airbnb logo left, centered search pill (Anywhere/Any week/Add guests + pink search btn), login area right (Become a Host, globe, menu, profile) |
| 235:2440 · Stays Navigation | 352×48 | Compact pill: Anywhere | Any week | Add guests + pink circular search btn. White bg, border, shadow. |
| 234:4360 · Expanded Stays Navigation | 744×136 | 4 white fields (Where/Check-in/Check-out/Who with subtitles) in rounded row + large pink "Search here" button below. Border #D3D3D3. |

## 6. Color Token Mapping

| Element | Figma value | Primitive token | CSS value |
|---|---|---|---|
| Frosted glass overlay | rgba(255,255,255,0.4) | — | rgba(255,255,255,0.4) (translucent overlay, no token) |
| Frosted glass bg | rgba(255,255,255,0.7) | — | rgba(255,255,255,0.7) with backdrop-filter: blur(25px) |
| Nav border | #EBEBEB | --color-neutral-02 | var(--color-neutral-02) |
| Expanded border | #D3D3D3 | --color-neutral-04 | var(--color-neutral-04) |
| Primary text | #222222 | --color-shade-02 | var(--color-shade-02) |
| Secondary text | #5E5E5E | --color-neutral-08 | var(--color-neutral-08) |
| Muted text (expanded subtitles) | #717171 | --color-neutral-07 | var(--color-neutral-07) |
| Search button bg | #FF385C | --color-primary-02 | var(--color-primary-02) |
| "Become a Host" text | #FF385C | --color-primary-02 | var(--color-primary-02) |
| Expanded field bg | #FFFFFF | --color-shade-01 | var(--color-shade-01) |
| Expanded search text | #FFFFFF | --color-shade-01 | var(--color-shade-01) |
| Shadow | drop-shadow 0px 4px 2px rgba(0,0,0,0.04) | — | inline value (no matching token) |

## 7. Icons

| Icon | Source | Used in |
|---|---|---|
| NavSearch | my-assets/icons/NavSearch.svg (inlined) | Search button (all variants) |
| Profile | ButtonIcon { type="profile" } | Login area (Main Nav) |
| Menu | ButtonIcon { type="menu" } | Login area (Main Nav) |
| Globe | Figma: imgTypeLangauge — inline SVG | Login area (Main Nav) |
| Separators | Inline SVG `<line>` | Between search fields |

## 8. Public API

| Prop | Default | Values | Behavior |
|---|---|---|---|
| variant | "main" | "main" \| "stays" \| "expanded" | Selects variant layout |
| onSearch | undefined | () => void | Search button callback |
| onFieldClick | undefined | (field: string) => void | Nav field click callback |

## 9. Q&A

| Q ID | Question | Choices | Answer | Status |
|---|---|---|---|---|
| Q-01 | The Airbnb-logo (2320:3055) in Figma is an SVG icon (102×32). The existing NavBar uses `<img src="/airbnb-logo.png">`. Should we keep the existing PNG approach or inline the Figma SVG? | (a) Keep existing PNG `<img>` approach (Recommended) — already works, no change needed. (b) Download and inline the Figma SVG. | Q: How should we handle the logo? → A: Keep existing PNG <img> approach (chosen in chat) | resolved |

## 10. Verification Plan

| Check | Method |
|---|---|
| All 3 variants render at source dimensions | Storybook stories |
| Colors match tokens | `pnpm ai:check NavBar` |
| Search button uses NavSearch SVG | DOM check |
| ButtonIcon renders for profile/menu | DOM check for `ds-button-icon` |
| Search click → onSearch | Storybook play with fn() |
| Typecheck | `pnpm typecheck` |
| Guard | `pnpm ds:guard` |

## 11. User Review

- Approved revision: none yet
- Conditions before implementation: Q-01 resolved
