# Website Plan

## Pages

### Page 1: Home
- **Route:** /
- **Title:** Airbnb
- **Figma:** https://www.figma.com/design/ubPhAsweuHtOnu7f7snxEw/Airbnb--New-?node-id=389-2752&m=dev

## Structure

```
┌─────────────────────────────────────────────────────────────┐
│ Header: Logo | Become a Host | Language | Menu | Profile    │
├─────────────────────────────────────────────────────────────┤
│ Hero Section (3 columns, centered)                          │
│ ┌─────────────┬─────────────────────┬──────────────────┐   │
│ │ Start Your  │ ServiceTab Row      │ NavBar Expanded  │   │
│ │ Trip with   │ [All][Homes]...     │ [Where][Date]... │   │
│ │ Airbnb.     │                     │                  │   │
│ └─────────────┴─────────────────────┴──────────────────┘   │
├─────────────────────────────────────────────────────────────┤
│ Stay List (2 columns)                                       │
│ ┌─────────────────────┬──────────────────────────────────┐ │
│ │ Recent Bookings     │ Booking Stays Nearby             │ │
│ │ (Callouts cards)    │ [Chips: Hotel|Motel|...]         │ │
│ │ - Canceled (red)    │ ┌────┬────┬────┬────┐            │ │
│ │ - Confirmed (green) │ │ D  │ Def│ Def│ Def│            │ │
│ │                     │ │ D  │ Def│ Def│ Def│            │ │
│ │ [Scrollable]        │ │ D  │ Def│ Def│ Def│            │ │
│ │                     │ │ D  │ Def│ Def│ Def│            │ │
│ │                     │ └────┴────┴────┴────┘            │ │
│ └─────────────────────┴──────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│ Footer: © 2026 Airbnb, Inc.                                 │
└─────────────────────────────────────────────────────────────┘
```

## Components Needed
- NavBar (Main variant for Header, Expanded variant for Hero)
- ServiceTab (Hero section)
- Chips (Stay List filter)
- Card (Discount variant for first column, Default variant for rest)
- Callouts (Recent booking records)
- Button (various actions)

## Data
- Mock data for booking records (4-8 items)
- Mock data for stay cards (16 items)

## Next Steps
1. Create Home page layout
2. Add mock data
3. Implement interactions
4. Preview and adjust spacing
