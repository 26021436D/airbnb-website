---
kind: tokens
revision: 7
status: review-required
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=2418-2856
palette_hash: 4ff4a57cd92e41b2cfc6aeacee683c2c07f0444770e481d5fcdfc413908efb0d
content_hash: e1fbd012850c703bae6c7997f23b4915ca3cbfe8ac85a53f6713acd2fb783d65
open_questions: 0
---
# Color role plan

Figma file: Airbnb–New (ubPhAsweuHtOnu7f7snxEw)
Imported at: 2026-12-02

All primitives come from the imported Figma Colors collection. Roles marked "AI proposal" are not declared as semantic variables in Figma but are needed for a complete palette.

<!-- token-mappings:start -->
| Role | Primitive | Imported Figma node | Value | Reason |
|---|---|---|---|---|
| bg | shade-01 | 238:2547 | #FFFFFF | Card background (white) — Figma card fill |
| surface | shade-01 | 238:2547 | #FFFFFF | Trip details area — same white fill |
| surface-raised | neutral-01 | 238:2547 | #F7F7F7 | Subtle raised surface — Figma Neutral 01 |
| surface-muted | shade-02-5 | 238:2383 | #222222 | Trip details cell bg — Figma Shade 02 at 5% alpha |
| overlay-40 | shade-01 | 418:3150 | #FFFFFF | NavBar overlay 40% white |
| overlay-70 | shade-01 | 418:3150 | #FFFFFF | NavBar overlay 70% white |
| shadow-subtle | shade-02-5 | 418:3150 | #222222 | NavBar search shadow 4% dark |
| border | neutral-03 | 238:2547 | #DDDDDD | Card border, divider — Figma Neutral 03 |
| border-strong | neutral-07 | 238:2547 | #717171 | Date picker border — Figma Neutral 07 |
| text | shade-02 | 238:2547 | #222222 | Primary text — Figma Shade 02 |
| text-secondary | neutral-08 | 238:2547 | #5E5E5E | Secondary text — Figma Neutral 08 |
| text-disabled | neutral-05 | 238:2547 | #C2C2C2 | Disabled text — AI proposal, no Figma decl |
| primary | primary-01 | 238:2547 | #F6475F | Brand primary — AI proposal from Figma Primary 01 |
| primary-hover | accent-02 | 238:2547 | #D03660 | Darker accent for hover — AI proposal from Figma Accent 02 |
| primary-active | error-02 | 238:2547 | #C13515 | Darkest for pressed — AI proposal from Figma Error 02 |
| on-primary | shade-01 | 238:2547 | #FFFFFF | Text on primary/gradient bg — Figma Shade 01 |
| danger | error-02 | 238:2547 | #C13515 | Error/danger — Figma Error 02 |
| success | discounts | 238:2547 | #008A05 | Discount/success — Figma Discounts |
| warning | neutral-07 | 238:2547 | #717171 | No Figma warning color — AI proposal |
| info | link | 238:2547 | #004CC4 | Informational — Figma Link |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 14.85:1 | pass |
| text-secondary | bg | 6.48:1 | pass |
| text-secondary | surface | 6.48:1 | pass |
| text-secondary | surface-raised | 6.05:1 | pass |
| text-disabled | bg | 1.78:1 | disabled (exempt) |
| text-disabled | surface | 1.78:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.66:1 | disabled (exempt) |
| on-primary | primary | 3.51:1 | warning |
| on-primary | primary-hover | 4.80:1 | pass |
| on-primary | primary-active | 5.54:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.54:1 | pass |
| warning | bg | 4.88:1 | pass |
| warning | surface | 4.88:1 | pass |
| success | bg | 4.53:1 | pass |
| success | surface | 4.53:1 | pass |
| info | bg | 7.42:1 | pass |
| info | surface | 7.42:1 | pass |
<!-- token-contrast:end -->

# Blur & Saturation tokens

New blur and saturation token categories for backdrop-filter effects (like NavBar frosted glass).

**Source:** Figma node 2418:2856 (Blur component)

## Blur Tokens

| Token | Value | Figma Label |
|---|---|---|
| `--blur-01` | 2px | Blur 01 |
| `--blur-02` | 4px | Blur 02 |
| `--blur-03` | 8px | Blur 03 |
| `--blur-04` | 16px | Blur 04 |
| `--blur-05` | 32px | Blur 05 |
| `--blur-06` | 64px | Blur 06 |

## Saturation Token

| Token | Value | Use case |
|---|---|---|
| `--saturate-160` | 160% | All blur levels use this saturation |

**Usage example:**
```css
.ds-navbar::after {
  backdrop-filter: blur(var(--blur-05)) saturate(var(--saturate-160));
}
```

**NavBar mapping:**
- Current NavBar uses ~25px blur → should use `--blur-05` (32px) to match Figma

## Student review

- Q: Use these role mappings? → A: Use these roles (chosen in chat)
- All roles accepted by student in chat on 2026-12-02.
- Blur tokens added on 2026-12-07 (revision 4).
