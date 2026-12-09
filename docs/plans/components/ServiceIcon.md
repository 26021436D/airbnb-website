---
kind: component
component: ServiceIcon
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=418-3128
facts_complete: true
open_questions: 0
---

# ServiceIcon Component Plan

## 1. Request
- Create new ServiceIcon component for Airbnb service category icons
- 5 variants: All, Homes, Hotels, Experiences, Services
- Size: 48×48
- Use SVG icons from my-assets/icons/

## 2. Figma Variants
| Type | Size | SVG File |
|---|---|---|
| All | 48×48 | my-assets/icons/All.svg |
| Homes | 48×48 | my-assets/icons/Homes.svg |
| Hotels | 48×48 | my-assets/icons/Hotels.svg |
| Experiences | 48×48 | my-assets/icons/Experiences.svg |
| Services | 48×48 | (need to create - not in my-assets) |

## 3. Design
- Stroke color: #D03560 (accent-02 / Figma primary)
- Stroke width: 3px
- ViewBox: 0 0 48 48

## 4. Files
- `src/components/ServiceIcon/ServiceIcon.tsx`
- `src/components/ServiceIcon/ServiceIcon.css`
- `src/components/ServiceIcon/ServiceIcon.stories.tsx`
- `src/components/ServiceIcon/index.ts`

## 5. Q&A
- Q: New component or Icon variant? → A: New component (different viewBox, purpose, color)
