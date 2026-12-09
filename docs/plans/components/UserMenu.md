---
kind: component
component: UserMenu
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=418-3086
facts_complete: true
open_questions: 0
---

# UserMenu Component Plan

## 1. Request and Rules

- Request: Implement Airbnb navigation bar section (UserMenu) with backdrop-blur effect
- Read rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file/node: ubPhAsweuHtOnu7f7snxEw / 418:3086
- Token baseline: src/tokens/tokens.css (20 primitives imported from Figma)

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma node 418:3086, 249×38, contains menu+avatar pill, globe icon, "Become a Host" text | Navigation bar user section with menu trigger, language selector, and host CTA | Confirmed: UserMenu |
| Clickable areas | Figma shows no interaction states | Visual only — no click handlers | Confirmed: Just visual |
| Click/select/open behavior | None in Figma | No behavior needed | Confirmed |
| Keyboard/focus scope | None in Figma | No keyboard handling needed | Confirmed |
| disabled behavior | None in Figma | N/A | Confirmed |

## 3. Existing Components and Scope

- No existing component matches this composite layout
- New component: `src/components/UserMenu/UserMenu.tsx`, `.css`, `.stories.tsx`
- No changes to existing components

## 4. Nested Parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Hamburger icon | — | — | 418:3086 | none — drawn inside this part from the Figma SVG | confirmed |
| Avatar circle | — | — | 418:3086 | none — drawn inside this part from the Figma SVG | confirmed |
| Globe icon | — | — | 418:3086 | none — drawn inside this part from the Figma SVG | confirmed |
| "Become a Host" text | — | — | 418:3086 | none — plain text element | confirmed |

- Confirmed absence of nested instances: All visual elements are drawn directly from Figma SVGs or text; no kit component instances.

## 5. Figma States and Sizes

| Figma Node ID / Combination | Read evidence | Event or persistent state | Applied area | Different from base | Icon presence | Code API/CSS link | Confirmed |
|---|---|---|---|---|---|---|---|
| 418:3086 Login · 249×38 | facts file read | base (only state) | entire component | — | hamburger, avatar, globe | ds-usermenu | confirmed |

- Focus ring scope: N/A (visual only)
- States not in Figma: hover, active, focus — not implemented (visual only per user choice)

## 6. Colors, Alpha, and Design Tokens

| Element / State | Figma original value / variable ID | primitive | semantic / role | CSS interpreted value | Value/role match | Reason for new mapping |
|---|---|---|---|---|---|---|
| Pill border | #EBEBEB (Neutral 02) | neutral-02 | border (proposed) | var(--color-neutral-02) | AI proposal | No semantic token exists yet |
| Text / icon color | #222222 (Shade 02) | shade-02 | text (proposed) | var(--color-shade-02) | AI proposal | No semantic token exists yet |
| Avatar circle fill | #717171 (Neutral 07) | neutral-07 | — (decorative) | var(--color-neutral-07) | direct use | Decorative avatar background |
| Notification dot | #FF385C (Primary 02) | primary-02 | — (decorative) | var(--color-primary-02) | direct use | Decorative notification indicator |
| Pill background | #FFFFFF (Shade 01) | shade-01 | bg (proposed) | var(--color-shade-01) | AI proposal | With backdrop-blur overlay |
| Component background | transparent + backdrop-blur | — | — | backdrop-filter: blur(12px) | user request | Frosted glass effect per user choice |

- Component fill vs Figma parent background: Component has white pill background; user requested backdrop-blur for the overall component background (frosted glass navbar effect)
- Token mapping: border→neutral-02, text→shade-02, bg→shade-01 (AI proposals, pending token plan approval)

## 7. Source Icons and Assets

| Asset / Figma node | Original file/vector path or hash | Size, color, stroke, rotation | States where it appears | States where it doesn't | Confirmed |
|---|---|---|---|---|---|
| imgFrame17 (hamburger) | localhost SVG, 3 horizontal lines | 14×9.5, stroke #222222, 1.5px | 418:3086 | — | confirmed |
| imgGroup3 (avatar bg circle) | localhost SVG, filled circle | 30×30, fill #717171 | 418:3086 | — | confirmed |
| imgEllipse8 (notification dot) | localhost SVG, circle with stroke | 12×12, fill #FF385C, stroke white | 418:3086 | — | confirmed |
| imgGroup5 (avatar mask) | localhost SVG, circle mask | 24.375×24.375 | 418:3086 | — | confirmed |
| imgGroup6 (avatar silhouette) | localhost SVG, head+body shapes | 22.5×33.75, fill white | 418:3086 | — | confirmed |
| imgEllipse11 (globe outer ring) | localhost SVG, circle stroke | 17.5×17.5, stroke #222222, 1.5px | 418:3086 | — | confirmed |
| imgEllipse12 (globe meridian) | localhost SVG, ellipse stroke | 7.5×17.5, stroke #222222, 1.5px | 418:3086 | — | confirmed |
| imgLine8 (globe equator) | localhost SVG, horizontal line | 16×1.5, stroke #222222, 1.5px | 418:3086 | — | confirmed |

## 8. Public API and Behavior

| prop / event | Evidence | Default / allowed values | Actual behavior / result | Keyboard / disabled handling | User confirmed |
|---|---|---|---|---|---|
| (none) | Visual only per user choice | — | No interactions | N/A | confirmed |

## 9. Q&A and User Decisions

| Question ID | Unconfirmed item and evidence | Choices / impact | User answer | Resolved |
|---|---|---|---|---|
| Q-01 | Component name | UserMenu / NavBarActions / HostMenu | UserMenu (chosen in chat) | resolved |
| Q-02 | Blur effect on background | Yes (backdrop-blur) / No (solid white) | Yes, add backdrop-blur (chosen in chat) | resolved |
| Q-03 | Click behavior | Visual only / Menu opens / Each clickable | Just visual (chosen in chat) | resolved |

## 10. Verification Plan

| Check target | Expected result from source | Check method | Completion evidence |
|---|---|---|---|
| Base state and canvas background | White pill with border, backdrop-blur background | Storybook render / computed style | Pending |
| All states/sizes | Only base state (249×38) | Visual comparison to Figma | Pending |
| Icons and visibility | 8 SVGs render correctly | DOM / screenshot comparison | Pending |
| Click/input/selection | No interactions (visual only) | N/A | Pending |
| disabled / Tab / Focus | N/A (visual only) | N/A | Pending |
| Common rules and existing usage | No regressions | typecheck / ds:guard | Pending |

Required commands: `pnpm ai:check UserMenu`, `pnpm ai:verify UserMenu`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- User decisions: Name=UserMenu, Blur=yes (backdrop-blur), Behavior=visual only
- Approved revision: pending
- Remaining conditions before implementation: Plan approval
