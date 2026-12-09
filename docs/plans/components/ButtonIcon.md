---
kind: component
component: ButtonIcon
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=420-8330
facts_complete: true
open_questions: 0
---

# ButtonIcon Component Plan

## 1. Request
- Create new ButtonIcon component for button icons (24×24)
- 6 variants: Profile, Menu, Search, Redirect, Previous, Next
- Use SVG icons from my-assets/icons/

## 2. Figma Variants
| Type | Size | SVG File |
|---|---|---|
| Profile | 24×24 | my-assets/icons/Profile.svg |
| Menu | 24×24 | my-assets/icons/Menu.svg |
| Search | 24×24 | my-assets/icons/Search.svg |
| Redirect | 24×24 | my-assets/icons/Redirect.svg |
| Previous | 24×24 | my-assets/icons/Previous.svg |
| Next | 24×24 | my-assets/icons/Next.svg |

## 3. Design
- Size: 24×24
- Stroke: #222222 (shade-02), width 1.5px
- All icons use stroke (no fill)

## 4. Files
- `src/components/ButtonIcon/ButtonIcon.tsx`
- `src/components/ButtonIcon/ButtonIcon.css`
- `src/components/ButtonIcon/ButtonIcon.stories.tsx`
- `src/components/ButtonIcon/index.ts`

## 5. Q&A
- Q: New component or Icon variant? → A: New component (different viewBox 24×24, specific button icons)
