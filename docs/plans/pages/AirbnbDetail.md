---
kind: page
site: Airbnb
revision: 1
status: approved
source_ref: my-docs/inbox/page-2-detail.md; https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=812-393&m=dev
facts_complete: true
open_questions: 0
---

# Airbnb Detail Page Plan

```page-spec
{"title":"Airbnb","locale":"en","catalog":{"NavBar":{"codeHash":"be3b78b2b4196936f8fc0c6f7d4504638bbcd701cc9c86ad20b21b41eb6f35ee","cssHash":"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"586958e330da0d89b3e5e61c4d5621c6b0460aec9166091a42980bb66dbc585a"}},"pages":[{"name":"Detail","path":"/stay","evidence":"Figma node 812:393, my-docs/inbox/page-2-detail.md","responsive":"Desktop first","sections":[{"id":"header","items":[{"id":"navbar","component":"NavBar","props":{"variant":"main"},"states":["default"]}]},{"id":"hero","items":[{"id":"title","children":["Stay title from Page 1"]},{"id":"share-btn","component":"Button","props":{"variant":"tertiary"},"children":["Share"]},{"id":"save-btn","component":"Button","props":{"variant":"tertiary"},"children":["Save"]}]},{"id":"stay-info","items":[{"id":"subtitle","children":["Stay type, location, rooms, guests"]},{"id":"guest-favourite","component":"GuestFavourite"},{"id":"summaries","children":["Stay info summaries"]},{"id":"host-info","children":["Host provided info"]},{"id":"images","children":["Bedroom images carousel"]}]},{"id":"reservation","items":[{"id":"reservation-card","component":"Card","props":{"cardType":"reservation"},"states":["default"]}]},{"id":"footer","items":[{"id":"footer-content","children":["© 2026 Airbnb, Inc."]}]}],"layout":{},"media":[]}]}
```

## Page: Detail
- **Path:** /stay
- **Title:** Airbnb: About Stays
- **Figma:** https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=812-393&m=dev

## Data Flow
- Data passed from Page 1 (Home) when clicking a stay card
- URL params or state to identify which stay to display

## Sections

### 1. Header
- **Component:** NavBar (Main variant) - same as Page 1
- **Content:** Logo, Become a Host, Language, Menu, Profile

### 2. Hero Section
- **Layout:** Title on left, Share and Save buttons on right
- **Content:**
  - h1: Stay title (from selected card on Page 1)
  - Share button: Shows demo message "Share link copied!"
  - Save button: Shows demo message "Saved to wishlist!"

### 3. Stay Info Section (Row 1 - 5 columns)
- **Column 1 - Subtitle:** Stay type, location, country, number of rooms/room types, guests
- **Column 2 - GuestFavourite Card:** Info overview component
- **Column 3 - Summaries:** Key info about the stay (amenities, features)
- **Column 4 - Host Info:** Host's provided information
- **Column 5 - Images:** Bedroom images carousel
  - Layout: 1 large square image (left) + 4 small square images (right)
  - Click any image → full-screen preview mode (not browser fullscreen, but overlay with image preview)
  - Close button to exit preview

### 4. Reservation Section (Row 2 - 1 column)
- **Component:** Card (Reservation variant)
- **Content:**
  - Price display
  - Date picker (check-in, check-out)
  - Guest selector
  - Reserve button: Shows demo message "Thanks! This is a demo — no booking was made."

### 5. Footer
- **Content:** Same as Page 1 - "© 2026 Airbnb, Inc." with links

## Components Used
- NavBar (Main variant)
- Button (tertiary for Share/Save)
- GuestFavourite
- Card (Reservation variant)
- Custom image carousel with full-screen preview

## Interactions
- Share button: Demo toast/alert
- Save button: Demo toast/alert
- Image carousel: Click to open full-screen preview, close button to exit
- Reserve button: Demo toast/alert

## Summary
- 1 page (Detail at /stay)
- 5 sections (Header, Hero, Stay Info, Reservation, Footer)
- Uses existing Storybook components + custom carousel
- Data passed from Page 1 via navigation
- Demo messages for all interactive buttons
- 0 questions remaining
