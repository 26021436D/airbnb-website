---
kind: component
component: Card
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=238-2383
facts_complete: true
open_questions: 0
---

# Card — Reservation variant update (revision 3)

> Update the existing Card component's `cardType="reservation"` variant to match Figma node 238:2383. This replaces revision 2.

## 1. Request and rules

- Task: Update Card reservation variant — revision 3 changes
- Source: Figma Airbnb–New, node 238:2383, read 2026-12-05
- Scope: Only the reservation cardType. Other card types unchanged.
- Token baseline: src/tokens/tokens.css
- Button: existing `src/components/Button/Button.tsx` — variant="primary" size="s"

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|---|---|---|---|
| Component role | Reservation pricing summary card (373×576.5) | Display itemized pricing with action button | Confirmed by user request |
| Clickable area | Card is not clickable in Figma | No role="button" on root; only Button is interactive | Confirmed |
| Click/select/open | Button triggers reservation | onReserve callback | Confirmed |
| Keyboard/focus | Button is focusable | Tab to Button | Confirmed |
| disabled | No disabled state in Figma | Not implemented for this variant | Confirmed |
| Favorite button | User requested removal | No heart/favorite on reservation variant | Confirmed by user request |

## 3. Existing component and change scope

- Existing: `src/components/Card/Card.tsx`, `Card.css`, `Card.stories.tsx`
- Changes from revision 2:
  - **Removed** favorite (heart) button from reservation variant
  - **Trip details background**: `surface-muted` → `neutral-06` (#B0B0B0)
  - **Button**: full-width fill via `display: grid` on wrapper
- Files changed: Card.tsx, Card.css, Card.stories.tsx
- No API changes

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Primary Buttons (2320:2919) in Card (238:2383) | Button | primary / s | Card (238:2383) | `Button { variant="primary", size="s" }` | confirmed |

- The Reserve button uses the existing Button component. Figma shows it with gradient-card-type-reservation-card-1 and 40px radius. The Button component's own gradient (gradient-primary-buttons-6) is overridden via the card's CSS using `.ds-card__reserve-btn .ds-button` selector.
- Heart icon: drawn inside this part from the my-assets/icons/Heart.svg source. Star icon: drawn inside this part from my-assets/icons/Star.svg source.

## 5. Figma states and sizes

| Figma node / combo | Read basis | Event or persistent state | Apply area | Different from default | Icons | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:2383 Card (reservation) | facts file | persistent | root 373×576.5 | white bg + border + shadow | star, heart | cardType="reservation" | yes |

- Only one variant read (base/reservation). No hover/active/focus states for the card itself.
- Focus ring: on Button and favorite button only (handled by their own CSS).

## 6. Color/alpha/token mapping

| Element / state | Figma value / alpha | primitive | semantic / role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Card background | #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ | |
| Card border | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | 1px solid |
| Card shadow | elevation-03 | — | — | var(--shadow-elevation-03) | ✓ | 0 6px 16px rgba(0,0,0,0.12) |
| Price text (strikethrough) | #717171 | neutral-07 | neutral-07 (direct) | var(--color-neutral-07) | ✓ | |
| Current price | #222222 | shade-02 | text | var(--color-text) | ✓ | 22px semibold |
| "night" label | #222222 | shade-02 | text | var(--color-text) | ✓ | 16px regular |
| Rating value | #222222 | shade-02 | text | var(--color-text) | ✓ | 14px semibold |
| Reviews text | #5E5E5E | neutral-08 | text-secondary | var(--color-text-secondary) | ✓ | 14px semibold |
| "You won't be charged yet" | #5E5E5E | neutral-08 | text-secondary | var(--color-text-secondary) | ✓ | 14px regular |
| Line labels (underlined) | #222222 | shade-02 | text | var(--color-text) | ✓ | 16px regular underlined |
| Line amounts | #222222 | shade-02 | text | var(--color-text) | ✓ | 16px **semibold** (changed from regular) |
| Discount amount | #008A05 | discounts | success | var(--color-success) | ✓ | 16px semibold |
| Total label | #222222 | shade-02 | text | var(--color-text) | ✓ | 16px regular |
| Total amount | #222222 | shade-02 | text | var(--color-text) | ✓ | 16px semibold |
| Trip details bg | rgba(34,34,34,0.05) | shade-02-5 | **surface-muted (NEW)** | var(--color-surface-muted) with opacity 0.05 | **✗ new** | Needs new semantic token — see Q-01. Primitive stores solid #222222; alpha applied in CSS. |
| Trip detail labels | #222222 | shade-02 | text | var(--color-text) | ✓ | **12px** semibold (was 10px) |
| Trip detail values | #5E5E5E | neutral-08 | text-secondary | var(--color-text-secondary) | ✓ | **16px** regular (was 14px) |
| Divider line | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | 1px horizontal rule |
| Button text | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | ✓ | Handled by Button component |
| Button gradient | gradient token | — | — | var(--gradient-card-type-reservation-card-1) | ✓ | Card-specific gradient |

- Fill vs parent: Card sits on a white/transparent parent canvas. The card bg is white (#FFFFFF = shade-01 = bg).
- Trip details cells: background is on the grid container, not individual cells. The 4px column gap and 3px row gap reveal the card white background between cells.

## 7. Icons and assets

| Asset / Figma node | Source path | Size / color / stroke | Appears in | Confirmed |
|---|---|---|---|---|
| Star icon (imgStar1) | my-assets/icons/Star.svg | 16×16, fill currentColor | reservation header rating | yes |
| Heart icon (imgHeart) | my-assets/icons/Heart.svg | 24×24, fill #222 + white stroke | top-right favorite button | yes |
| Dot separator (imgEllipse16) | inline SVG | 2×2, fill currentColor | between rating and reviews | yes |
| Strikethrough line (imgLine16) | inline SVG | width=100%, 1px stroke | over original price | yes |
| Divider (imgLine17) | inline SVG / CSS border | 1px #DDDDDD | between line items and total | yes |

- Star.svg geometry: 32×31 viewBox, single path. Scaled to 16×16 in the card. fill="currentColor".
- Heart.svg geometry: 30×28 viewBox, single path. Used at 24×24. fill="#222222" fillOpacity="0.3" with white stroke.

## 8. Public API

| prop / event | Basis | Default / allowed | Real behavior | keyboard/disabled | User confirmed |
|---|---|---|---|---|---|
| cardType | existing API | "reservation" | Selects reservation layout | N/A | yes |
| originalPrice | existing API | "" | Strikethrough price text | N/A | yes |
| price | existing API | "" | Current price per night | N/A | yes |
| priceUnit | existing API | "night" | Unit label after price | N/A | yes |
| rating | existing API | 0 | Star rating value | N/A | yes |
| reviews | existing API | 0 | Review count text | N/A | yes |
| lineItems | existing API | [] | Array of {label, amount, discount?} | N/A | yes |
| totalLabel | existing API | "Total before taxes" | Total row label | N/A | yes |
| totalAmount | existing API | "" | Total row amount | N/A | yes |
| onReserve | existing API | undefined | Called when Reserve button clicked | Button handles keyboard | yes |
| onFavorite | existing API | undefined | Called when heart clicked | Button handles keyboard | yes |

- No API changes. All props already exist and are sufficient.

## 9. Q&A and user decisions

| Q ID | Item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Semantic token for trip details cell background rgba(34,34,34,0.05) | Recommended: create `surface-muted` → rgba(34,34,34,0.05), primitive ref shade-02-5. Alternative: reuse existing `surface-raised` (#F7F7F7, visually different) | Use surface-muted (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Reservation card renders at 373×576.5 | Matches Figma size | ai:verify DOM + computed style | |
| Card background white, border, shadow | #FFFFFF bg, 1px #DDDDDD border, 12px radius, elevation-03 shadow | computed style | |
| Trip details: 2×2 grid | CHECK-IN \| CHECKOUT top, GUESTS bottom spanning both columns | DOM + visual | |
| Trip details background | rgba(34,34,34,0.05) via surface-muted token | computed style | |
| Trip detail labels above values | 12px semibold labels, 16px regular values | computed style | |
| Trip details: no cell borders | Only gap between cells (white bg visible) | visual | |
| Reserve button gradient | gradient-card-type-reservation-card-1 background | computed style | |
| Reserve button border-radius | 40px | computed style | |
| Line item amounts semibold | font-weight 590 | computed style | |
| Discount amount green + semibold | var(--color-success) + font-weight 590 | computed style | |
| "You won't be charged yet" position | Between button and line items | visual | |
| Total section | "Total before taxes" regular + "$2,400" semibold | computed style | |
| Favorite button click calls onFavorite | fn() called once | Storybook play | |
| Reserve button click calls onReserve | fn() called once | Storybook play | |
| Tab order: favorite → Reserve button | Correct focus order | keyboard test | |
| Semantic tokens used in CSS | No primitive literals in reservation CSS | source review | |

Required commands: `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- Revision 2: updated from Figma node 238:2383 (was 238:2547)
- Key changes: trip details grid layout, button gradient, line item semibold amounts, new surface-muted token
- Pending: Q-01 (surface-muted token role), plan approval
