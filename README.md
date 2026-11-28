# Hearth & Ledger — Household Budget Site

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Hoshine-yosa/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Hoshine-yosa/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

**Hearth & Ledger** is a household budget site for one family — the Alvarez
household, November 2026 — that runs entirely from static files, with no
network requests and no build step. Open `app/index.html` in a browser, on a
desktop or a phone, and it works.

## What it does

- **Dashboard** — spent so far, money left, bills still to pay, a donut chart
  of where the money went, the budgets to watch, and the latest spending.
- **Transactions** — every entry, newest first; add a transaction, filter by
  category, search by name, delete an entry. Totals update at once.
- **Budgets** — one card per category with a progress bar that turns amber at
  85% and red over budget; change any monthly limit and it saves.
- **Goals** — three savings goals with progress bars; add money to a goal and
  a matching transaction is recorded.
- **Bills** — what is due, paid, or overdue, with one tap to mark a bill paid.

Entries are kept in `localStorage`, so they stay on the device that entered
them. All figures are the family's own seed data for November 2026
(take-home pay $6,400/month), in `app/data.js`.

## Files

- `app/index.html` — the shell: header, navigation, footer
- `app/style.css` — the whole look, including the phone layout
- `app/data.js` — seed figures: income, budgets, transactions, goals, bills
- `app/app.js` — routing, rendering, and every control
- `main.ts` — the entry program: copies `app/` and `screenshots/` to
  `/output` and writes `dossier.json` (run with `MAKEFUN_OUTPUT_DIR=out`)

## Run it

Serve `app/` with any static server and open `index.html`, or just open the
file in a browser. To hand it in:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Competition: **best-household-budget-site-20261126-1457** — "Make the best
household budget site". License: MIT.
