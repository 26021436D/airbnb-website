---
kind: component
component: Blur
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=2418-2856
facts_complete: true
open_questions: 0
---

# Blur Foundation & Component Updates

> Create Blur Foundation page and update NavBar + Card Favorite button to use blur tokens

## 1. Request and rules

- Task: Create Blur Foundation story + update components to use blur levels
- Source: Figma node 2418:2856 (Blur component)
- Scope: Foundation story + NavBar + Card favorite button
- Blur values from Figma: 2px, 4px, 8px, 16px, 32px, 64px (all with 160% saturation)

## 2. Files to create/modify

**Create:**
- `src/components/Foundation/Blur.stories.tsx` — Foundation page showing all blur levels

**Modify:**
- `src/components/NavBar/NavBar.css` — Replace hardcoded blur with Blur-05 (32px)
- `src/components/Card/Card.css` — Replace favorite button blur with Blur-03 (8px)

## 3. Blur Levels (from Figma)

| Level | Value | Saturation | Use Case |
|---|---|---|---|
| Blur-01 | 2px | 160% | Subtle |
| Blur-02 | 4px | 160% | Light |
| Blur-03 | 8px | 160% | **Card Favorite button** |
| Blur-04 | 16px | 160% | Medium |
| Blur-05 | 32px | 160% | **NavBar** |
| Blur-06 | 64px | 160% | Heavy |

## 4. Component Updates

### NavBar (currently uses ~25px blur)
**Before:**
```css
backdrop-filter: blur(calc(var(--spacing) * 6.25));  /* 25px */
```

**After:**
```css
backdrop-filter: blur(32px) saturate(160%);  /* Blur-05 */
```

### Card Favorite Button (currently uses 8px blur)
**Before:**
```css
backdrop-filter: blur(calc(var(--spacing) * 2));  /* 8px */
```

**After:**
```css
backdrop-filter: blur(8px) saturate(160%);  /* Blur-03 */
```

## 5. Q&A

None — all values from Figma.

## 6. Verification plan

| Check | Expected | Method |
|---|---|---|
| Blur Foundation renders | 6 blur levels visible | Storybook |
| NavBar uses Blur-05 | 32px blur + 160% saturation | Visual |
| Favorite uses Blur-03 | 8px blur + 160% saturation | Visual |

Required commands: `pnpm typecheck`, `pnpm ds:guard`

## 7. User review

- Pending approval
