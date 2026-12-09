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

# Card Component - All 6 Variants Plan

## 1. Request
- Update Card component with all 6 Figma variants
- Add `cardType` prop to switch between variants

## 2. Card Variants

| Variant | Size | Background | Special Features |
|---|---|---|---|
| Default | 303×387 | White + shadow | Heart icon, star rating, image placeholder |
| Sleep | 319×268 | White + shadow | "2 single beds" text, heart icon |
| Reservation | 373×532 | `--gradient-card-1` | Pricing breakdown, discount (green), total |
| Reservation Confirmation | 477×509 | White + shadow | Confirmation details, rating, booking info |
| Discount | 324×429 | White + shadow | Strikethrough price, discount amount |
| Map | 327×289 | White + shadow | Date range, location pin, clear button |

## 3. Common Elements
- Heart icon (favorite button) - all variants
- Star rating - most variants
- Border: `--color-neutral-03` (#DDDDDD)
- Shadow: `--shadow-elevation-03`

## 4. Colors
- Text primary: `--color-shade-02` (#222222)
- Text secondary: `--color-neutral-08` (#5E5E5E)
- Discount: `--color-discounts` (#008A05)
- Strikethrough: `--color-neutral-07` (#717171)
- Image placeholder: `--color-neutral-06` (#B0B0B0)

## 5. Changes to Card.tsx
- Add `cardType` prop: "default" | "sleep" | "reservation" | "confirmation" | "discount" | "map"
- Render different content based on cardType
- Keep existing children prop for custom content

## 6. Changes to Card.css
- Add variant-specific styles
- Reservation uses gradient background
- Size variants for each card type

## 7. Q&A
- None (direct Figma implementation)
