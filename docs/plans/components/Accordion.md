---
kind: component
component: Accordion
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=229-2428
facts_complete: true
open_questions: 0
---

# Accordion Component Update Plan

## 1. Request
- Update existing Accordion to use Figma primitive tokens
- Fix guard G13 errors (undefined semantic tokens)

## 2. Figma Colors
- Text: `--color-shade-02` (#222222)
- Secondary text/chevron: `--color-neutral-07` (#717171)
- Border: `--color-neutral-03` (#DDDDDD)
- Hover background: `--color-neutral-01` (#F7F7F7)
- Background: `--color-shade-01` (#FFFFFF)

## 3. Changes
- Replace undefined semantic tokens with Figma primitive tokens
- Keep existing structure and behavior (keyboard nav, ARIA, single/multi open)
- Font: SF Pro (already configured)

## 4. Q&A
- None (direct token replacement)
