---
kind: component
component: Button
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=232-1522
facts_complete: true
open_questions: 0
---

# Button Component Update Plan

## 1. Request
- Update existing Button component to match Figma design (node 232:1522)
- Replace "outline" variant with separate Link component
- Use Figma colors directly (primitive tokens)

## 2. Changes

### Button.tsx
- Remove "outline" from ButtonVariant type
- Keep: "primary" | "secondary" | "tertiary"
- Add "full" size option for full-width buttons

### Button.css
- Update to use Figma primitive tokens:
  - Primary: `--color-primary-02` (#FF385C) bg, white text
  - Secondary: white bg, `--color-neutral-02` border
  - Tertiary: transparent bg, text only
- Hover/Active states using Figma colors
- Font: `--font-type-body-copy-14pt-semibold` (SF Pro, 14px, weight 590)
- Add `.ds-button--full` for full-width

### Link Component (new)
- Create `src/components/Link/Link.tsx` and `.css`
- Style: `--color-link` (#004CC4), underlined, 12pt Semibold
- States: Default, Hover, Pressed, Focus, Disabled

## 3. Figma States
- Default, Hover, Pressed, Focus, Loading, Disabled
- Sizes: Full-width, Small (and default Medium)

## 4. Q&A
- Q: Replace outline with Link? → A: Yes (chosen in chat)
