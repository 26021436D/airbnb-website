---
kind: component
component: Button
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=238-2153
facts_complete: true
open_questions: 0
---

# Button Primary Variant - Complete States Plan

## 1. Request
- Update Button `variant="primary"` with all Figma states and sizes
- Use gradient tokens for backgrounds

## 2. Figma States & Gradients

| State | Size | Gradient Token | Background Color | Border |
|---|---|---|---|---|
| Default | Full Width | `--gradient-primary-buttons-5` | gradient | — |
| Default | Small | `--gradient-primary-buttons-6` | gradient | — |
| Hover | Full Width | `--gradient-primary-buttons-1` | gradient | — |
| Hover | Small | `--gradient-primary-buttons-2` | gradient | — |
| Pressed | Full Width | `--gradient-primary-buttons-3` | gradient | — |
| Pressed | Small | `--gradient-primary-buttons-4` | gradient | — |
| Focus | Full Width | `--gradient-primary-buttons-5` | gradient | #D3D3D3 |
| Focus | Small | `--gradient-primary-buttons-6` | gradient | #D3D3D3 |
| Disabled | Full Width | — | #DDDDDD | — |
| Disabled | Small | — | #DDDDDD | — |
| Loading | Full Width | — | #DDDDDD | — (with ellipses animation) |
| Loading | Small | — | #DDDDDD | — (with ellipses animation) |

## 3. Text Color
- Default/Hover/Pressed/Focus: #FFFFFF (white)
- Disabled/Loading: #FFFFFF (white, with opacity)

## 4. Sizes
- Full Width: 520×47 (default), 528×55 (focus)
- Small: 91×48 (default), 99×56 (focus)

## 5. Loading State
- Shows ellipses animation (3 dots)
- Background: #DDDDDD

## 6. Changes to Button.css
- Add gradient backgrounds for each state using `:hover`, `:active`, `:focus-visible`, `:disabled`
- Add `.ds-button--loading` class with ellipses animation
- Add size variants (full-width, small)

## 7. Q&A
- None (direct Figma implementation)
