# Parcel Tracker

A small, responsive parcel-tracking screen for a merchant.

- **Candidate:** Dona Fidèle HOUEKPOEHA
- **Role:** Frontend & Mobile Developer Associate

![Screenshot of the parcel tracker](docs/screenshot.png)

## Features

- Three fictitious parcels stored in a local file (`data/parcels.ts`)
- Status shown with a text label **and** an icon (not color alone)
- Search by tracking number, recipient or city (case-insensitive, extra spaces ignored)
- Status filter (All, Pending, In transit, Delivered) that works together with the search
- Empty state with a "Reset filters" button
- Mobile-first layout, readable from 320px to desktop
- Accessible: labelled inputs, keyboard navigation, visible focus, result count announced to screen readers

## Tech stack

Next.js (App Router), React, TypeScript, Tailwind CSS, Vitest. No backend, database, API or authentication.

## Setup

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Tests

```bash
npm test
```

Runs the Vitest unit tests for the filtering function.

## Project structure

```
app/
  layout.tsx            Root layout, fonts and metadata
  page.tsx              Page that renders the tracker
  globals.css           Tailwind setup and color tokens
components/
  parcel-tracker.tsx    Holds the search and filter state (useState)
  search-bar.tsx        SearchBar: labelled text input
  status-filter.tsx     StatusFilter: labelled select
  parcel-card.tsx       ParcelCard: one parcel with status label + icon
  empty-state.tsx       EmptyState: message + "Reset filters" button
data/
  parcels.ts            The three mock parcels
lib/
  parcel.ts             Parcel type, status type and status labels
  filter-parcels.ts     Pure filtering function
  filter-parcels.test.ts Vitest unit tests
docs/
  screenshot.png
```

## AI tool disclosure

- **v0** (by Vercel) generated the initial code for this project.
- **Claude** helped me plan the steps and write the prompt given to v0.

I reviewed the generated code and I can explain every line.

## What I checked myself

- [ ] _To fill in_
- [ ] _To fill in_
- [ ] _To fill in_
- [ ] _To fill in_
