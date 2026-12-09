---
kind: component
component: Callouts
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=235-2642
facts_complete: true
open_questions: 0
---

# Callouts — new component

> New component from Figma node 235:2642. Two variants: Property Highlight and Cancelation.

## 1. Request and rules

- Task: Create new Callouts component with 2 variants
- Source: Figma Airbnb–New, node 235:2642, read 2026-12-05
- Scope: Both variants (Property Highlight + Cancelation)
- Token baseline: src/tokens/tokens.css
- No nested kit parts — icons drawn inline

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|---|---|---|---|
| Component role | Callout card — highlights info or shows reservation status | Two visual variants | Confirmed by Figma |
| Clickable | Not clickable in Figma | No role="button" | Confirmed |
| Keyboard/focus | No interactive elements | N/A | Confirmed |

## 3. Files to create

- `src/components/Callouts/Callouts.tsx`
- `src/components/Callouts/Callouts.css`
- `src/components/Callouts/Callouts.stories.tsx`

## 4. Nested parts

No nested kit parts. Icons drawn inline as SVG.

| Figma instance | Original component / set | Figma variant | Kit component and props | Status |
|---|---|---|---|---|
| Callout Icons (238:3067) | Diamond icon | — | none — drawn inline | confirmed |
| Callout Icons (238:3068) | Tags icon | — | none — drawn inline | confirmed |
| Callout Icons (238:3069) | Clock icon | — | none — drawn inline | confirmed |

## 5. Figma states and sizes

| Figma node | Size | Variant | Apply area | Confirmed |
|---|---|---|---|---|
| 238:3070 | 349×70 | Property Highlight | Horizontal card | yes |
| 238:3071 | 361×149 | Cancelation | Vertical card | yes |

## 6. Color/alpha/token mapping

| Element | Figma value | semantic / role | CSS value |
|---|---|---|---|
| Card background | #FFFFFF | bg | var(--color-bg) |
| Card border | #DDDDDD | border | var(--color-border) |
| Card border-radius | 12px | — | var(--radius-lg) |
| Card padding | 16px | — | calc(var(--spacing) * 4) |
| Cancel title | #222222, 18pt semibold | text | var(--color-text) |
| Cancel status | #C13515, 12pt semibold | danger | var(--color-danger) |
| Cancel name | #222222, 16pt semibold | text | var(--color-text) |
| Cancel code | #222222, 12pt regular | text | var(--color-text) |
| Cancel image bg | #DDDDDD | neutral-03 | var(--color-neutral-03) |
| Highlight text | #222222, 16pt | text | var(--color-text) |
| Diamond fill | #F6D7DF | accent-01 | var(--color-accent-01) |
| Diamond stroke | #D03660 | accent-02 | var(--color-accent-02) |

## 7. Icons and assets

| Asset | Source | Size | Color |
|---|---|---|---|
| Diamond | inline SVG | 32×32 | fill: accent-01, stroke: accent-02 |
| Tags | inline SVG (future) | 32×32 | fill: accent-01, stroke: accent-02 |
| Clock | inline SVG (future) | 32×32 | fill: accent-01, stroke: accent-02 |

## 8. Public API

| prop | Type | Default | Description |
|---|---|---|---|
| calloutType | "propertyHighlight" \| "cancelation" | "propertyHighlight" | Variant selector |
| title | string | "" | Cancelation title |
| message | string | "" | Highlight message text |
| status | string | "" | Cancelation status label (e.g. "CANCELED") |
| statusLabel | string | "" | Property name in cancelation |
| reservationCode | string | "" | Reservation code text |
| icon | ReactNode | DiamondIcon | Custom icon override |

## 9. Q&A

None — all facts from Figma.

## 10. Verification plan

| Check | Expected | Method |
|---|---|---|
| Property Highlight renders | Text + Diamond icon, 349×70 | ai:verify DOM |
| Cancelation renders | Title + image + status + name + code, 361×149 | ai:verify DOM |
| Colors match Figma | All tokens trace to Figma values | source review |
| No primitive literals | All CSS uses tokens | source review |

Required commands: `pnpm ai:check Callouts`, `pnpm ai:verify Callouts`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- Pending approval
