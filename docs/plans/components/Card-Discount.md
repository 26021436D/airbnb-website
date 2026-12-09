---
kind: component
component: Card
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=2436-3820
facts_complete: true
open_questions: 0
---

# Card — Discount variant (match Default)

> Make Discount Card look completely the same as Default Card

## 1. Request and rules

- Task: Update Discount Card to match Default Card design exactly
- Source: Figma Airbnb–New, node 2436:3820, read 2026-12-07
- Scope: Only discount variant structure; keep all other variants unchanged
- Token baseline: src/tokens/tokens.css

## 2. What changes

**Current Discount Card:** Different structure with price group and rating in same row

**New Discount Card (match Default):**
1. Image with favorite button + superhost badge
2. Dots + Rating row (separate row)
3. Content:
   - Price row (original price strikethrough + discounted price + unit)
   - Info section (title, subtitle, dates)

**Structure matches Default Card exactly:**
```tsx
<div className="ds-card__image">
  {isSuperhost && <SuperhostBadge />}
  {renderFavorite()}
</div>
<div className="ds-card__dots-rating">
  <CarouselDots />
  {renderRating()}
</div>
<div className="ds-card__content">
  <div className="ds-card__price-row">
    {originalPrice && <StrikethroughPrice />}
    <span className="ds-card__price-value">{price}</span>
    <span className="ds-card__price-unit">{priceUnit}</span>
  </div>
  <div className="ds-card__info">
    <p className="ds-card__title">{title}</p>
    <p className="ds-card__subtitle">{subtitle}</p>
    {dates && <p className="ds-card__dates">{dates}</p>}
  </div>
</div>
```

## 3. Files to modify

- `src/components/Card/Card.tsx` — Update discount variant structure
- No CSS changes needed (reuses Default Card styles)
- No story changes needed (existing Discount story works)

## 4. Q&A

None — user confirmed: "make Discount looks completely the same as Default"

## 5. Verification plan

| Check | Expected | Method |
|---|---|---|
| Discount variant structure | Matches Default Card | visual |
| Superhost badge shows | On image, top-left | visual |
| Original price strikethrough | Shows when provided | visual |
| Rating in separate row | Below image, with dots | visual |

Required commands: `pnpm typecheck`

## 6. User review

- Pending approval
