---
kind: typography
revision: 1
status: review-required
source_url: https://www.figma.com/design/IfdNFBDvIKiJYESpdBuJLk/Airbnb?node-id=245-3518
typography_hash: pending
base_hash: pending
content_hash: pending
open_questions: 0
font_check: confirmed
---

# Typography Plan: SF Pro

## Figma Source
- File: Airbnb--New- (ubPhAsweuHtOnu7f7snxEw)
- Font file: SF_Pro-Variable.ttf (weights 100–900) in my-assets/typo/
- 6 text styles imported from Figma

## Selected Font
- **SF Pro** (variable font) — matches all Figma text styles
- Fallback: system-ui, -apple-system, 'Segoe UI', sans-serif

<!-- typography-mappings:start -->
| Existing CSS Token | Figma Style Name | Field | Raw Value | Unit/Ref Confirmed | Reason |
|---|---|---|---|---|---|
| --font-sans | All styles | family | SF Pro | - | Change default font from system to SF Pro |
<!-- typography-mappings:end -->

## Line Height Question

All 6 Figma text styles have `lineHeight: 100` with no unit. This needs clarification.

| Question | Choices / Impact | User Answer | Status |
|---|---|---|---|
| Line height unit for all styles (value: 100) | **Percent** (100% = same as font size, tight) / **Pixels** (100px = very loose) / **Multiplier** (1.0x = same as font size) | Percent — 100% (chosen in chat) | resolved |

## Student Confirmation

- [ ] SF Pro shows as **Loaded** in Storybook → Foundation → Typography
- [ ] Font license allows web use
