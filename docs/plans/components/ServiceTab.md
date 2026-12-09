---
kind: component
component: ServiceTab
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=418-3150
facts_complete: true
open_questions: 0
---

# ServiceTab — new component

> Tab button with icon + label, 3 states: Default, Selected, Hover. Uses ServiceIcon for the icon.

## 1. Request and rules

- Task: Create new ServiceTab component
- Source: Figma Airbnb–New, node 418:3150, read 2026-12-05
- Scope: 3 states (Default, Selected, Hover) × 5 icons (All, Homes, Hotels, Experiences, Services)
- Token baseline: src/tokens/tokens.css
- Nested part: ServiceIcon (existing component)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|---|---|---|---|
| Component role | Tab button with icon + label | Clickable tab for service category filtering | Confirmed by Figma |
| Clickable | Yes | onClick callback | Confirmed |
| Keyboard/focus | Button element | Native button keyboard support | Confirmed |

## 3. Files to create

- `src/components/ServiceTab/ServiceTab.tsx`
- `src/components/ServiceTab/ServiceTab.css`
- `src/components/ServiceTab/ServiceTab.stories.tsx`

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Kit component and props | Status |
|---|---|---|---|---|
| Service Icon (48×48) | ServiceIcon | all/homes/hotels/experiences/services | `ServiceIcon { type }` | confirmed |

## 5. Figma states and sizes

| State | Size | Background | Label style | Confirmed |
|---|---|---|---|---|
| Default | 60×auto | white | 16pt regular, white text | yes |
| Selected | 60×auto | white + border | 16pt semibold, white text | yes |
| Hover | 60×auto | #FCEDED (accent-01 light) | 16pt regular, white text | yes |

- Icon container: 62×62, 12px border-radius, 6px padding
- Icon: 48×48 ServiceIcon
- Gap between icon and label: 12px

## 6. Color/alpha/token mapping

| Element | Figma value | semantic / role | CSS value |
|---|---|---|---|
| Default bg | #FFFFFF | bg | var(--color-bg) |
| Selected bg | #FFFFFF | bg | var(--color-bg) |
| Selected border | #D03561 | accent-02 | var(--color-accent-02) |
| Hover bg | #FCEDED | accent-01 | var(--color-accent-01) |
| Label text | #FFFFFF | on-primary | var(--color-on-primary) |
| Icon container radius | 12px | — | var(--radius-md) |

## 7. Icons

Uses existing ServiceIcon component with types: all, homes, hotels, experiences, services.

## 8. Public API

| prop | Type | Default | Description |
|---|---|---|---|
| type | ServiceIconType | "all" | Icon type |
| label | string | "All" | Tab label text |
| status | "default" \| "selected" \| "hover" | "default" | Visual state |
| onClick | () => void | undefined | Click handler |

## 9. Q&A

None.

## 10. Verification plan

| Check | Expected | Method |
|---|---|---|
| All 3 states render | Default, Selected, Hover visually distinct | ai:verify DOM |
| All 5 icon types render | ServiceIcon renders correctly | visual |
| Click fires onClick | fn() called once | Storybook play |
| Colors match Figma | Tokens trace to Figma values | source review |

Required commands: `pnpm ai:check ServiceTab`, `pnpm ai:verify ServiceTab`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- Pending approval
