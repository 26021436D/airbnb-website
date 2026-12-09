---
kind: component
component: AboutIcon
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=2425-3297
facts_complete: true
open_questions: 0
---

# AboutIcon — new component

> Icon component with 4 variants: Medal, Location, Kitchen, Comments

## 1. Request and rules

- Task: Create new AboutIcon component based on Figma node 2425:3297
- Source: Figma Airbnb–New, node 2425:3297, read 2026-12-07
- Scope: 4 variants (Medal, Location, Kitchen, Comments)
- Token baseline: src/tokens/tokens.css
- Icons from: my-assets/icons/AboutIcon/

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|---|---|---|---|
| Component role | Icon display component | Shows property feature icons | Confirmed by Figma |
| Clickable | Not clickable in Figma | No role="button", decorative only | Confirmed |
| Keyboard/focus | No interactive elements | N/A | Confirmed |

## 3. Files to create

- `src/components/AboutIcon/AboutIcon.tsx`
- `src/components/AboutIcon/AboutIcon.css`
- `src/components/AboutIcon/AboutIcon.stories.tsx`

## 4. Figma variants and sizes

| Variant | Size | Icon Color | Confirmed |
|---|---|---|---|
| Medal | 45×45px | #D03561 | yes |
| Location | 45×45px | #D03561 | yes |
| Kitchen | 45×45px | #D03561 | yes |
| Comments | 45×45px | #D03561 | yes |

## 5. Color/alpha/token mapping

| Element | Figma value | semantic / role | CSS value |
|---|---|---|---|
| Icon fill/stroke | #D03561 | accent-02 | var(--color-accent-02) |

## 6. Icons

All icons from `my-assets/icons/AboutIcon/`:
- `Medal.svg` — Medal/award icon
- `Location.svg` — Location pin icon
- `Kitchen.svg` — Kitchen/utensils icon
- `Comments.svg` — Chat/comments icon

All icons are 45×45px with #D03561 fill/stroke.

## 7. Public API

| prop | Type | Default | Description |
|---|---|---|---|
| type | "medal" \| "location" \| "kitchen" \| "comments" | "medal" | Icon variant |
| size | number | 45 | Icon size in pixels |

## 8. Q&A

None — all facts from Figma and user clarification.

## 9. Verification plan

| Check | Expected | Method |
|---|---|---|
| All 4 variants render | Visual match to Figma | ai:verify DOM |
| Icons use correct color | #D03561 (accent-02) | source review |
| Size prop works | Icon scales correctly | visual |

Required commands: `pnpm ai:check AboutIcon`, `pnpm ai:verify AboutIcon`, `pnpm typecheck`, `pnpm ds:guard`

## 10. User review

- Pending approval
