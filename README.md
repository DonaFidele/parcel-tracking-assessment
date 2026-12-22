# Parcel Tracker — YES! Yobante Express

A small, responsive parcel-tracking dashboard for a merchant, styled with the YES! / Yobante Express brand (logo and color palette taken from the assessment brief).

- **Candidate:** Dona Fidèle HOUEKPOEHA
- **Role:** Frontend & Mobile Developer Associate

## Screenshots

### Web (desktop, 1280px)

![Desktop view: sidebar, summary cards, filters, search and parcel table](docs/screenshot-web.png)

### Mobile (390px)

<img src="docs/screenshot-mobile.png" alt="Mobile view: no sidebar, summary cards in two columns, wrapped filters, full-width search and a compact table" width="320" />

### Empty state (search with no result)

![Empty state after searching "Lagos": "No parcels found" message with a Reset filters button](docs/screenshot-empty.png)

The short note on React Native, Flutter and testing is in [NOTES.md](NOTES.md).

## Features

- Three fictitious parcels stored in a local file (`data/parcels.ts`). No backend.
- Summary cards with the number of parcels per status
- Parcel table: tracking number, status, 3-step progress bar, recipient, destination, last update
- Status shown with a text label **and** an icon (not color alone)
- Search by tracking number, recipient or city (case-insensitive, extra spaces and accents ignored)
- Status filter (All, Pending, In transit, Delivered) that works together with the search
- Empty state with a "Reset filters" button
- Responsive: sidebar on desktop; on phones the sidebar is hidden and less important table columns are dropped (checked from 320px to desktop)
- Light CSS animations (cards and rows fade in, progress bars fill), turned off when the user has "reduce motion" enabled
- Accessible: labelled inputs, keyboard navigation, visible focus, result count announced to screen readers (`role="status"`)

## Tech stack

Next.js (App Router), React, TypeScript, Tailwind CSS, Vitest.
State is kept simple on purpose: `useState` and props only. No context, reducer or state library.

## Setup

Requires Node.js 20 or newer. The project uses pnpm (lockfile included), but npm works too.

```bash
pnpm install   # or: npm install
pnpm dev       # or: npm run dev
```

Then open http://localhost:3000.

## Tests

```bash
pnpm test      # or: npm test
```

Runs the 9 Vitest unit tests for the filtering function (`lib/filter-parcels.test.ts`):
empty search, search by tracking number and by city, case and extra spaces, accents,
status only, status + search combined, no match, and no change to the input list.

## Mock data

| Tracking no.  | Recipient          | Destination | Status     | Last update |
| ------------- | ------------------ | ----------- | ---------- | ----------- |
| PK-2026-0412  | KLEKLE Dona        | Cotonou     | Pending    | 19 Dec 2026 |
| PK-2026-0387  | GNANCADJA Précieux | Porto-Novo  | In transit | 18 Dec 2026 |
| PK-2026-0351  | HOUENOU Romaric    | Parakou     | Delivered  | 15 Dec 2026 |

Names are written "SURNAME First name", as is common in Benin.

## Design decisions

- **Filtering is a pure function** (`lib/filter-parcels.ts`): it takes the list, the search text and the status, and returns a new list. This keeps the logic out of the UI and makes it easy to unit test.
- **Derived state, not duplicated state:** only the search text and the selected status are stored with `useState`. The filtered list, the counts and the stats are computed from them on each render.
- **One `normalizeText` helper** is used for both the search text and the parcel fields, so the comparison rules (case, spaces, accents) are the same on both sides.
- **Status filter as a radio group:** only one status can be selected, so it uses radio semantics (arrow keys work, screen readers say "1 of 4").
- **Status never relies on color alone:** each status has a text label and its own icon.
- **Dark dashboard layout** to stand out from a plain list, with the YES! colors (navy, teal, yellow, maroon) for the brand: logo, labels, focus ring.
- **Traffic-light status colors:** red = pending, amber = in transit, green = delivered. The status is understood at a glance, before reading the label. These three colors are reserved for statuses (badge, progress bar, summary cards) so they never mean anything else in the UI.

## Differences from the brief

- The brief mentions a `ParcelCard` component. I replaced the cards with a `ParcelTable` (one row per parcel), which is easier to scan when a merchant has many parcels. On phones, less important columns are hidden so the table still fits at 320px.
- The brief asks for a recipient **first name**. The field is `recipientName` and holds the full name, as requested for this demo.
- Added a few small extras: summary cards, a progress bar per parcel, accent-insensitive search, and light animations.

## Limitations and next steps

- Data is static. With a real API I would fetch the parcels on the server and keep the same `filterParcels` function.
- The sidebar links other than "Parcels" are placeholders ("Coming soon").
- No sorting or pagination; with many parcels I would add sorting by date and pagination or virtualization.
- The UI is in English only; a French version would be useful for merchants in Benin.
- Next tests to add: component tests with React Testing Library (typing in the search, choosing a filter, reset button) and an automated accessibility check (axe).

## Project structure

```
app/
  layout.tsx             Root layout, fonts and metadata
  page.tsx               Dashboard shell: sidebar + header + tracker
  globals.css            Tailwind setup, YES! color tokens, CSS animations
components/
  app-sidebar.tsx        Sidebar navigation (hidden on phones)
  logo-tile.tsx          YES! logo on a light tile
  yes-logo.tsx           SVG recreation of the YES! logo
  parcel-tracker.tsx     Holds the search and filter state (useState)
  stat-cards.tsx         Summary cards: count per status
  status-filter.tsx      Tab-style radio group with counts
  search-bar.tsx         Labelled text input
  parcel-table.tsx       One row per parcel
  status-badge.tsx       Status text + icon
  status-progress.tsx    3-step progress bar
  empty-state.tsx        Message + "Reset filters" button
  ui/                    shadcn/ui base components (Button, ...)
data/
  parcels.ts             The three mock parcels
lib/
  parcel.ts              Parcel type, status type and status labels
  filter-parcels.ts      Pure filtering function
  filter-parcels.test.ts Vitest unit tests
  utils.ts               cn() helper to merge Tailwind classes
docs/
  screenshot-web.png     desktop view
  screenshot-mobile.png  mobile view (390px)
  screenshot-empty.png   empty state (search with no result)
NOTES.md                 React Native / Flutter note and test plan
```

## AI tool disclosure

- **v0** (by Vercel) generated the initial code, the YES! branding, the animations and the dashboard layout from my prompts.
- **Claude** helped me plan the steps and write the prompts given to v0.
- The YES! logo is an SVG recreation made from the logo in the assessment PDF; no official asset was used.

I reviewed the generated code and I can explain every line.

## What I checked myself

- [ ] _To fill in_
- [ ] _To fill in_
- [ ] _To fill in_
- [ ] _To fill in_
