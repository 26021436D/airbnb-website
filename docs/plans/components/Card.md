---
kind: component
component: Card
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=238-2378
facts_complete: true
open_questions: 0
---

# Card — Full Implementation Plan (Revision 2)

> Implements all 6 Card variants from Figma component set 238:2378. Supersedes revision 1 (token fix only).

## 1. Request and Rules

- Requested work: Implement the Card component from Figma with 6 variants (Default, Sleep, Reservation, Reservation Confirmation, Discount, Map), matching the design at node 238:2378. Also incorporate icons from node 2327-4047.
- Rules read: `docs/ai-component-workflow.md` v1.0, R01–R09
- Figma file · node · read time: `ubPhAsweuHtOnu7f7snxEw` · 238:2378 · 2026-12-02 11:16
- Token baseline: `src/tokens/tokens.css`, `--gradient-card-1` confirmed present

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | 6 card variants displaying property info in different booking-flow contexts | Surface grouping property content (image, title, price, rating, actions) | Confirmed |
| Clickable areas | Heart icon in all variants; card body is a container | Heart = favorite toggle button; Card body = clickable (navigates to detail) | Q-01 |
| Keyboard/focus | Heart is `<button>`, card body is `<div>` | Heart tabbable (native button); card tabbable if onClick provided | Confirmed |
| Disabled behavior | No disabled state in Figma | Not implemented | Confirmed |

## 3. Existing Component and Change Scope

- Existing: `src/components/Card/Card.tsx` with variants: default, sleep, reservation, confirmation, discount, map
- Reason for change: Dimensions, layout, typography, colors, and content differ from Figma source. Figma has richer content (location/subtitle/dates, superhost badge, strikethrough prices, booking protection, image in confirmation).
- Files to change: `Card.tsx`, `Card.css`, `Card.stories.tsx`

## 4. Nested Parts

| Figma instance | Original component / set | Figma variant | Found in | Kit component and props | Status |
|---|---|---|---|---|---|
| Primary Buttons (2320:2919) | unknown | none confirmed | Reservation Card (238:2383) | Button { variant="primary", size="s" } — "Reserve" text, full-width within card | confirmed — student chose "Yes, use existing Button" (chosen in chat) |

- No other nested kit instances. Heart, star, dots, lines are inline SVGs or student icon files.

## 5. Figma Variants

| Node ID / variant | Size | Key content | Icons |
|---|---|---|---|
| 238:2494 · Default Card | 303×387 | Image (287px), location, subtitle, dates, price/night, rating, carousel dots | Heart, Star, Dots |
| 238:2379 · Sleep Card | 319×268 | Image (212px), room name (16pt semibold), bed count (14pt regular) | Heart, Star, Dots |
| 238:2383 · Reservation Card | 373×532 | Gradient bg, price header ($500 struck/$440), trip details, line items, total, Reserve button | Strikethrough line, Star, Dot sep, Heart |
| 238:2420 · Confirmation Card | 477×509 | White bg + shadow, image left (124×106), details right, price breakdown, booking protection | Line dividers, Star, Dot sep, Heart, Superhost icon |
| 238:2461 · Discount Card | 324×429 | Image (308px), Superhost badge, strikethrough $289, discounted $289/night, $120 total | Heart, Strikethrough line, Dot sep, Star, Dots |
| 238:2517 · Map Card | 327×289 | Full image, bottom white panel (78px), location, price/night, dates, rating, map pin, clear btn | Heart, Star, Dots, Dot sep, Map pin (Group 12) |

## 6. Color Token Mapping

| Element | Figma value | Primitive token | CSS value |
|---|---|---|---|
| Image placeholder bg | #B0B0B0 | --color-neutral-06 | var(--color-neutral-06) |
| Primary text | #222222 | --color-shade-02 | var(--color-shade-02) |
| Secondary text | #5E5E5E | --color-neutral-08 | var(--color-neutral-08) |
| Card bg (reservation, confirmation) | #FFFFFF | --color-shade-01 | var(--color-shade-01) |
| Card border | #DDDDDD | --color-neutral-03 | var(--color-neutral-03) |
| Discount amount | #008A05 | --color-discounts | var(--color-discounts) |
| Muted text (reviews) | #717171 | --color-neutral-07 | var(--color-neutral-07) |
| Heart on image | #FFFFFF | --color-shade-01 | var(--color-shade-01) |
| Shadow | DROP_SHADOW #0000001F (0,6,16) | --shadow-elevation-03 | var(--shadow-elevation-03) |
| Reservation gradient | Gradient fill | --gradient-card-1 | var(--gradient-card-1) |

No new tokens needed — all map to existing primitives.

## 7. Icons

| Icon | Source | Used in | Notes |
|---|---|---|---|
| Heart | my-assets/icons/Heart.svg | All variants | Favorite button, 24×24, white on image |
| Star | my-assets/icons/Star.svg | All variants | Rating, 16×16 |
| Carousel dots | Figma imgGroup1 (49×6) | All variants | Q-02: need SVG source |
| Strikethrough line | Inline SVG `<line>` | Reservation, Discount | 1px stroke |
| Dot separator (·) | Inline SVG `<circle>` 2×2 | Reservation, Confirmation, Discount, Map | Fill #222222 |
| Map pin (Group 12) | Figma imgGroup12 (24×24) | Map only | Q-02: need SVG source |
| Clear button | Figma "clear" instance (12×12) | Map only | Q-02: purpose unclear |
| Booking protection logo | PNG 67×14 | Confirmation only | Decorative, use alt="" |

## 8. Public API

| Prop | Default | Values | Behavior |
|---|---|---|---|
| cardType | "default" | "default" \| "sleep" \| "reservation" \| "confirmation" \| "discount" \| "map" | Variant selector |
| title | "" | string | Main title (location) |
| subtitle | "" | string | Secondary text |
| dates | "" | string | Date range |
| price | "" | string | Price per night |
| priceUnit | "night" | string | Unit label |
| originalPrice | "" | string | Strikethrough price |
| rating | 0 | number | Star rating |
| reviews | 0 | number | Review count |
| isSuperhost | false | boolean | Superhost badge |
| lineItems | [] | {label, amount, discount?}[] | Price breakdown |
| totalLabel | "Total before taxes" | string | Total label |
| totalAmount | "" | string | Total amount |
| onFavorite | undefined | () => void | Favorite toggle |
| onReserve | undefined | () => void | Reserve action |
| onClick | undefined | () => void | Card click (Q-01) |
| children | undefined | ReactNode | Content override |

## 9. Q&A

| Q ID | Question | Choices | Answer | Status |
|---|---|---|---|---|
| Q-01 | Is the card body clickable (navigates to property detail)? | (a) Clickable card with onClick — focusable, Enter triggers navigation (Recommended). (b) Display only — only heart/button are interactive. | Q: Is the card body clickable? → A: Clickable card with onClick, focusable, Enter triggers navigation (chosen in chat) | resolved |
| Q-02 | Icons from node 2327-4047: carousel dots, map pin, and clear button are needed. Student has Heart.svg and Star.svg. How to get the remaining icons? | (a) Run `pnpm ds:figma` on the icons node to read them (Recommended). (b) Use inline SVG for simple shapes, skip clear icon. | Q: How to get remaining icons? → A: Downloaded CarouselDots.svg and ClearButton.svg from Figma assets to my-assets/icons/. Map pin marker uses inline SVG. (chosen in chat) | resolved |

## 10. Verification Plan

| Check | Method |
|---|---|
| All 6 variants at source dimensions | Storybook stories, computed style |
| Colors match tokens | `pnpm ai:check Card` |
| Reservation gradient = var(--gradient-card-1) | Computed style |
| Shadow = var(--shadow-elevation-03) | Computed style |
| Button nested in reservation | DOM check in `pnpm ai:verify Card` |
| Heart click → onFavorite | Storybook play with fn() |
| Tab order | Storybook play keyboard |
| Typecheck | `pnpm typecheck` |
| Guard | `pnpm ds:guard` |

## 11. User Review

- Previous approved revision: 1 (token fix only)
- This revision: 2 (full implementation from component set 238:2378)
- Conditions before implementation: Q-01, Q-02 resolved
