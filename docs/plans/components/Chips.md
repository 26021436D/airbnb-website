---
kind: component
component: Chips
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=234-2568
facts_complete: true
open_questions: 0
---

# Chips — new component

> Interactive chip/button component with 5 states: Default, Hover, Pressed, Focus, Select

## 1. Request and rules

- Task: Create new Chips component based on Figma node 234:2568
- Source: Figma Airbnb–New, node 234:2568, read 2026-12-07
- Scope: All 5 states (Default, Hover, Pressed, Focus, Select)
- Token baseline: src/tokens/tokens.css
- Interactive: Like Button component - hover, click to select, focus ring

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|---|---|---|---|
| Component role | Filter/selection chip button | Toggle selection state | Confirmed by Figma |
| Clickable | Yes | onClick callback, toggles select state | Confirmed |
| Keyboard/focus | Button element | Native focus support + visible focus ring | Confirmed |
| Pressed vs Select | Pressed = momentary click, Select = persistent | Pressed on mousedown, Select after click completes | Confirmed by user |

## 3. Files to create

- `src/components/Chips/Chips.tsx`
- `src/components/Chips/Chips.css`
- `src/components/Chips/Chips.stories.tsx`

## 4. Figma states and sizes

| State | Size | Background | Border | Text | Shadow | Confirmed |
|---|---|---|---|---|---|---|
| Default | 59×40px | #FFFFFF | 1px #DDDDDD | 16pt regular #222222 | elevation-03 | yes |
| Hover | 59×40px | #EBEBEB | 1px #DDDDDD | 16pt regular #222222 | none | yes |
| Pressed | 53×36px | #FFFFFF | 2px #222222 | 16pt regular #222222 | none | yes |
| Focus | 65×46px | #FFFFFF + focus ring | 2px #222222 outer + 1px #DDDDDD inner | 16pt regular #222222 | none | yes |
| Select | 59×40px | #222222 | 1px #222222 | 16pt semibold #FFFFFF | none | yes |

- All states: border-radius 50px (pill shape)
- Padding: 20px horizontal, 10px vertical (except Pressed: 18px/9px)

## 5. Color/alpha/token mapping

| Element | Figma value | semantic / role | CSS value |
|---|---|---|---|
| Default bg | #FFFFFF | bg | var(--color-bg) |
| Default border | #DDDDDD | border | var(--color-border) |
| Hover bg | #EBEBEB | **needs new token** | ❓ See Q-01 |
| Pressed/Select border | #222222 | text | var(--color-text) |
| Select bg | #222222 | text | var(--color-text) |
| Default text | #222222 | text | var(--color-text) |
| Select text | #FFFFFF | bg | var(--color-bg) |
| Drop shadow | elevation-03 | — | var(--shadow-elevation-03) |

## 6. Public API

| prop | Type | Default | Description |
|---|---|---|---|
| state | "default" \| "hover" \| "pressed" \| "focus" \| "select" | undefined | Force specific state (controlled mode) |
| children | ReactNode | — | Chip label content |

**Interactive behavior (uncontrolled mode):**
- Hover → hover state
- Mouse down → pressed state
- Mouse up + click → select state (toggles)
- Focus → focus ring visible
- Blur → focus ring hidden

## 7. Q&A

| Q ID | Item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Hover background #EBEBEB token mapping | Recommended: create new semantic token `surface-hover` → #EBEBEB (primitive neutral-02). Alternative: reuse existing `neutral-02` directly | Use existing token `neutral-02` (chosen in chat) | resolved |

## 8. Verification plan

| Check | Expected | Method |
|---|---|---|
| All 5 states render | Visual match to Figma | ai:verify DOM + visual |
| Click toggles select | Select state persists after click | Storybook play |
| Hover shows hover state | Background changes to #EBEBEB | Storybook play |
| Focus shows ring | Double border visible | Storybook play |
| Pressed on mousedown | Smaller size, thicker border | Storybook play |

Required commands: `pnpm ai:check Chips`, `pnpm ai:verify Chips`, `pnpm typecheck`, `pnpm ds:guard`

## 9. User review

- Pending approval
