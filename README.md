# The Wild Oasis

A hotel management dashboard for a boutique cabin hotel — bookings, cabins, guests, check-ins and sales analytics in one internal tool.

## Live Demos

- **Management dashboard** — the internal app for hotel staff: bookings, cabins, guests and analytics. Demo login is shown on the sign-in page, feel free to explore.
  https://the-wild-oasis-blond-eight.vercel.app
- **Guest website** — the public site where visitors browse cabins and make reservations.
  https://the-wild-oasis-website-chi-lovat.vercel.app

## Features
- Dashboard with recent bookings, sales charts and stay-duration stats
- Full bookings management: filter, sort, check in/out, delete
- Cabins CRUD with photo upload
- Guest profiles, settings management, dark mode
- Authentication with protected routes

## Tech Stack
React · React Router · React Query · Supabase (Postgres, Auth, Storage) · styled-components · Recharts · React Hook Form · date-fns

## Run Locally
```bash
npm install
npm run dev
```
Requires a Supabase project — add your keys to `src/services/supabase.js`.

---

Built by [Gerges Nashaat](https://github.com/G3RGES) · [Portfolio](https://gergesnashaat.vercel.app) · [LinkedIn](https://www.linkedin.com/in/gergesnashaat)
