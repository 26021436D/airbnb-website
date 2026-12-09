---
kind: component
component: Link
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=232-1522
facts_complete: true
open_questions: 0
---

# Link Component Plan

## 1. Request
- Create new Link component to replace Button "outline" variant
- Matches Figma Links section (node 232:1522)

## 2. Design
- Color: `--color-link` (#004CC4)
- Font: `--font-type-body-copy-12pt-semibold-underlined` (SF Pro, 12px, weight 590, underlined)
- States: Default, Hover (#FF385C), Active (#D03660), Focus, Disabled

## 3. Files
- `src/components/Link/Link.tsx`
- `src/components/Link/Link.css`
- `src/components/Link/Link.stories.tsx`
- `src/components/Link/index.ts`

## 4. Q&A
- Q: Replace outline with Link? → A: Yes (chosen in chat for Button plan)
