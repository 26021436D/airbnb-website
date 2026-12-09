---
kind: component
component: Dropdown
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=233-1944
facts_complete: true
open_questions: 0
---

# Dropdown — Add Open Story

> Add "Drop down / Open" story to show dropdown in open state

## 1. Request and rules

- Task: Add Open story to existing Dropdown component
- Source: Figma node 238:3340 (Drop down / Open)
- Scope: Only add new story, keep all existing stories unchanged
- Keep original variants: Default, Inline, Disabled, Invalid, Matrix

## 2. What to add

**New Story: Open**
- Shows dropdown with list visible (open state)
- Uses play function to click trigger and open the dropdown
- Same args as Default story

## 3. Files to modify

- `src/components/Dropdown/Dropdown.stories.tsx` — Add Open story

## 4. Q&A

None.

## 5. Verification plan

| Check | Expected | Method |
|---|---|---|
| Open story renders | Dropdown list visible | Storybook |
| Existing stories unchanged | All work as before | Storybook |

Required commands: `pnpm typecheck`

## 6. User review

- Pending approval
