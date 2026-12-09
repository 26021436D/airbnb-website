---
kind: page
site: Airbnb
revision: 7
status: approved
source_ref: my-docs/specs/plan.md; my-docs/inbox/page-2-detail.md; https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=389-2752&m=dev; https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=812-393&m=dev
facts_complete: true
open_questions: 0
---

# Airbnb Pages Plan

```page-spec
{"title":"Airbnb","locale":"en","catalog":{"NavBar":{"codeHash":"be3b78b2b4196936f8fc0c6f7d4504638bbcd701cc9c86ad20b21b41eb6f35ee","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"586958e330da0d89b3e5e61c4d5621c6b0460aec9166091a42980bb66dbc585a"}},"pages":[{"name":"Home","path":"/","evidence":"Figma node 389:2752, my-docs/specs/plan.md","responsive":"Desktop first, 4 cards per row","sections":[{"id":"header","items":[{"id":"navbar","component":"NavBar","props":{"variant":"main"},"states":["default"]}]},{"id":"stay-list","items":[{"id":"nearby-stays","component":"Card","props":{"cardType":"discount"},"states":["default"]}]}],"layout":{},"media":[]},{"name":"Detail","path":"/stay","evidence":"Figma node 812:393, my-docs/inbox/page-2-detail.md","responsive":"Desktop first","sections":[{"id":"header","items":[{"id":"navbar","component":"NavBar","props":{"variant":"main"},"states":["default"]}]},{"id":"hero","items":[{"id":"title","children":["Stay title from Page 1"]},{"id":"share-btn","component":"Button","props":{"variant":"tertiary"},"children":["Share"]},{"id":"save-btn","component":"Button","props":{"variant":"tertiary"},"children":["Save"]}]},{"id":"stay-info","items":[{"id":"subtitle","children":["Stay type, location, rooms, guests"]},{"id":"guest-favourite","component":"GuestFavourite"},{"id":"summaries","children":["Stay info summaries"]},{"id":"host-info","children":["Host provided info"]},{"id":"images","children":["Bedroom images carousel"]}]},{"id":"reservation","items":[{"id":"reservation-card","component":"Card","props":{"cardType":"reservation"},"states":["default"]}]},{"id":"footer","items":[{"id":"footer-content","children":["© 2026 Airbnb, Inc."]}]}],"layout":{},"media":[]}]}
```

## Pages

### Page 1: Home
- **Path:** /
- **Title:** Airbnb
- **Figma:** https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=389-2752&m=dev

### Page 2: Detail
- **Path:** /stay
- **Title:** Airbnb: About Stays
- **Figma:** https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=812-393&m=dev

## Page: Home
- **Path:** /
- **Title:** Airbnb
- **Figma:** https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=389-2752&m=dev

## Sections

### 1. Header
- **Component:** NavBar (Main variant)
- **Content:**
  - Logo: "Airbnb" (links to /)
  - "Become a Host" link (hover effect only)
  - Language, Menu, Profile buttons (dropdowns TBD)

### 2. Hero Section (3 columns, centered)
- **Column 1:** Title "Start Your Trip with Airbnb." (h1)
- **Column 2:** ServiceTab row (All, Homes, Hotels, Experiences, Services)
- **Column 3:** NavBar Expanded variant (Where, Check-in, Check-out, Who)

### 3. Stay List (2 columns)
- **Left Column:** Recent Booking Records
  - Component: Callouts (Cancelation variant for rejected, green variant for successful)
  - 4-8 cards, horizontally scrollable
  - Mock data: 4 booking records
  
- **Right Column:** Booking Stays Nearby
  - Filter: Chips (Hotel, Motel, Guesthouse, Resort)
  - Cards: 16 total (4×4 grid)
  - First column: Discount Cards (Superhost, discounted price, rating)
  - Rest: Default Cards

### 4. Footer
- **Content:** "© 2026 Airbnb, Inc."

## Mock Data

**Recent Bookings:**
1. Tiny House · Oct 23-28 · CANCELED
2. Beach House · Nov 5-10 · CONFIRMED
3. Mountain Cabin · Dec 12-15 · CANCELED
4. City Loft · Jan 3-7 · CONFIRMED

**Stay Cards (16 total):**
- Discount Card: Private room in San Francisco · Superhost · ~~$289~~ $200 · ★ 4.91
- Default Cards: Various stays with title, subtitle, price, rating

## Components Used
- NavBar (Main, Expanded)
- ServiceTab
- Chips
- Card (Discount, Default)
- Callouts
- Button

## Summary
- 1 page (Home at /)
- 4 sections (Header, Hero, Stay List, Footer)
- Uses existing Storybook components
- Mock data for demonstration
- 0 questions remaining
