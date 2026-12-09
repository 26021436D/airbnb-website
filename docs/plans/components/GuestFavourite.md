---
kind: component
component: GuestFavourite
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=2428-3393
facts_complete: true
open_questions: 0
---

# GuestFavourite — new component

> Property highlight badge showing "Guest favourite" status with rating and reviews

## 1. Request and rules

- Task: Create new GuestFavourite component based on Figma node 2428:3393
- Source: Figma Airbnb–New, node 2428:3393, read 2026-12-07
- Scope: Single variant (Default)
- Token baseline: src/tokens/tokens.css
- Icons: Need to be added to my-assets/icons/GuestFavourite/

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|---|---|---|---|
| Component role | Property highlight badge | Shows guest favourite status + rating | Confirmed by Figma |
| Clickable | Not clickable in Figma | No role="button", informational only | Confirmed |
| Keyboard/focus | No interactive elements | N/A | Confirmed |

## 3. Files to create

- `src/components/GuestFavourite/GuestFavourite.tsx`
- `src/components/GuestFavourite/GuestFavourite.css`
- `src/components/GuestFavourite/GuestFavourite.stories.tsx`

## 4. Figma structure

**Size:** 653×88px

**Layout (left to right):**
1. **Guest favourite badge** — Two laurel icons flanking "Guest favourite" text (18pt Medium)
2. **Description** — "One of the most loved homes on Airbnb, according to guests" (16pt Regular, 265px wide)
3. **Rating** — "4.98" (22pt Semibold) + 5 star icons (10×10px each)
4. **Divider** — Vertical line (0.688px wide, 40px tall, #DDDDDD)
5. **Reviews** — "487" (22pt Semibold) + "Reviews" (12pt Regular)

**Spacing:**
- Padding: 26px horizontal, 22px vertical
- Gap between sections: 24px
- Border radius: 12px
- Border: 1px #DDDDDD

## 5. Color/alpha/token mapping

| Element | Figma value | semantic / role | CSS value |
|---|---|---|---|
| Border | #DDDDDD | border | var(--color-border) |
| Text (all) | #222222 | text | var(--color-text) |
| Divider | #DDDDDD | border | var(--color-border) |
| Laurel icons | #222222 | text | var(--color-text) |
| Star icons | #222222 | text | var(--color-text) |

## 6. Icons needed

**Required assets (not in my-assets yet):**
- `Laurel.svg` — Laurel/wreath icon (19.77×37.17px, stroke #222222)
- `Star.svg` — Star icon for rating (10×10px, fill #222222) — may already exist

**Question:** Should I use the SVG paths directly from Figma, or would you like to provide cleaned-up icon files in my-assets?

## 7. Public API

| prop | Type | Default | Description |
|---|---|---|---|
| rating | number | 4.98 | Rating value |
| reviews | number | 487 | Review count |
| description | string | "One of the most loved homes on Airbnb, according to guests" | Description text |

## 8. Q&A

| Q ID | Item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Icon source | Use Figma SVG paths directly OR provide cleaned icons in my-assets | Use Star.svg from my-assets (resize as needed). Laurel icon: user will upload later. | resolved |

## 9. Verification plan

| Check | Expected | Method |
|---|---|---|
| Renders correctly | Visual match to Figma | ai:verify DOM |
| Colors match | All use token values | source review |
| Layout correct | Proper spacing and alignment | visual |

Required commands: `pnpm ai:check GuestFavourite`, `pnpm ai:verify GuestFavourite`, `pnpm typecheck`, `pnpm ds:guard`

## 10. User review

- Pending approval
