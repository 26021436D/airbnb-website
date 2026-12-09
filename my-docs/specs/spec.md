# Website Specification

## Page 1: Home Page

### Route
- **Address:** /
- **Tab title:** Airbnb

### Purpose
Showing stays you can book nearby

### Figma Reference
https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=389-2752&m=dev

### Sections (top to bottom)

#### 1. Header
- **Logo:** "Airbnb" text (links to /)
- **Navigation:**
  - "Become a Host" link (hover effect only - darker color, no navigation)
  - "Language" button (dropdown - TBD)
  - "Menu" button (dropdown - TBD)
  - "Profile" button (dropdown - TBD)

#### 2. Hero Section (3 columns, centered)
- **Column 1:** Big title "Start Your Trip with Airbnb."
- **Column 2:** ServiceTab row (All, Homes, Hotels, Experiences, Services) - clicking goes to /Discover with related suggestions
- **Column 3:** NavBar Expanded variant with 4 fields:
  - Where - Destination
  - Check-in Date
  - Check-out Date
  - Who - Number of guests

#### 3. Stay List (2 columns)

**Left Column: Recent Booking Records**
- 4-8 cards (horizontally scrollable if more than 4)
- Use Callouts component:
  - Rejected bookings: Callouts Cancelation variant (red status)
  - Successful bookings: Callouts with green status color
- Info shown: rejected reason, dates, status

**Right Column: Booking Stays Nearby**
- **Filter:** Chips component (Hotel, Motel, Guesthouse, Resort)
- **Cards:** 16 cards total (4×4 grid)
  - First column: Discount Cards with:
    - Superhost badge (optional)
    - Discounted price + original price strikethrough
    - Rating ★ 4.91
    - Smaller title: "SuperHost Reason/Most Special Feature"
    - Grey text: further info
  - Rest 3 columns: Default Cards

#### 4. Footer
- "© 2026 Airbnb, Inc."

### Interactions
- Header "Airbnb" logo: goes to /
- Header "Become a Host": hover effect only (slightly darker color)
- Hero ServiceTab: goes to /Discover (TBD)
- Hero NavBar Expanded: search functionality (demo only)
- Stay List Chips: filter cards by type (all show same 16 cards)
- Stay List cards: clickable (detail page TBD)

### Content Data

**Recent Booking Records (example):**
- Tiny House · Oct 23-28 · CANCELED · Reservation code: XMPQKAPZ6D
- Beach House · Nov 5-10 · CONFIRMED
- Mountain Cabin · Dec 12-15 · CANCELED · Host unavailable
- City Loft · Jan 3-7 · CONFIRMED

**Booking Stays Nearby (16 cards):**
- Discount Card: Private room in San Francisco · Superhost · ~~$289~~ $200 night · ★ 4.91 (484 reviews) · "Guest favourite" · "One of the most loved homes"
- Default Cards: Various stays with title, subtitle, dates, price, rating
