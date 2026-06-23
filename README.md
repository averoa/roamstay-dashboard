# Roamstay Dashboard

A property-management dashboard for short-stay rentals (think Airbnb host admin). Built to exercise end-to-end product flows — auth, a stats dashboard, and full CRUD for properties and owners.

## Stack

- **Next.js 15** (App Router, Server Actions)
- **React 19**
- **Tailwind CSS v4**
- **shadcn/ui** component patterns (Radix primitives)
- **Recharts** for dashboard charts
- **Sonner** for toasts

## Features

- 🔐 **Login** with dummy credentials (cookie session + route middleware)
- 📊 **Home dashboard** — revenue trend, listings-by-type, KPI cards, recent listings
- 🏨 **Properties** — searchable table with create / edit / delete
- 👤 **Owners** — searchable table with create / edit / delete

Data lives in an in-memory store (`lib/data.ts`) seeded with realistic samples. It
persists for the lifetime of the dev server — no database required.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Demo credentials

| Field    | Value                 |
| -------- | --------------------- |
| Email    | `admin@roamstay.com`  |
| Password | `roamstay123`         |

## Project structure

```
app/
  login/                 # login page + auth server actions
  (dashboard)/
    layout.tsx           # authenticated shell (sidebar + topbar)
    page.tsx             # home dashboard
    properties/          # properties CRUD (page, table, dialog, actions)
    owners/              # owners CRUD (page, table, dialog, actions)
components/
  ui/                    # shadcn-style primitives
  ...                    # sidebar, charts, status badge, dialogs
lib/
  auth.ts                # session helpers + dummy credentials
  data.ts                # in-memory store + CRUD + stats
  types.ts               # domain types
middleware.ts            # redirects unauthenticated users to /login
```

## Notes

This app is intentionally self-contained for testing CI / agent build flows. Swap
`lib/data.ts` for a real database and `lib/auth.ts` for a real identity provider to
take it further.
