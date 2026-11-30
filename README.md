# Ger Devlin Haulage - App & Office Wireframes

Interactive click-through wireframes prepared by DMC Consultancy Ltd for
Ger Devlin Haulage & Plant Hire Ltd.

| Page | What it covers |
| --- | --- |
| `index.html` | Portal picker |
| `app.html` | Driver mobile app: clock in / out, vehicle checklist, Agg Loads (site / quarry collection, work dockets, docket PDFs) |
| `admin.html` | Office backend: dashboard, loads, summary report with rates, source / destination addresses, templates, category types, rates, registrations, vehicle checks, drivers, timesheets |

Sign in on the phone with any user, PIN **1111**. The phone and office share
the same browser storage, so a load submitted on the phone shows in the office
when both are open in the same browser. Profile -> **Reset demo data** on the
phone restores the seeded data.

## Running it

```bash
npm start          # http://localhost:3000
```

No dependencies - `server.js` is a plain Node static host serving `public/`.

## Deploying to Railway

Railway detects Node from `package.json` and runs `npm start`; the server binds
to `process.env.PORT`.

1. New Project -> Deploy from GitHub repo -> `kila-cpu/GerDevlinHaulageApp`
2. Settings -> Networking -> Generate Domain
