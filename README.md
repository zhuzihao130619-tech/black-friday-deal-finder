# TrueDeal — Real Black Friday Deals, Checked Tonight
[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/zhuzihao130619-tech/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/zhuzihao130619-tech/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

TrueDeal is a static Black Friday / Cyber Monday deal finder that runs entirely from static files — no account, no uploads, no tracking. Every deal on it is real: an agent found the price on the store's own page (or in a deals source that names the store) on the night of 28–29 November 2026, and each card shows the product, store, store link, sale price, usual price, discount, when the price was checked, and whether the deal is actually a deal.

## What it does

- **33 verified deals** across 20 categories (TVs, laptops, headphones, consoles, watches, SSDs, drones, LEGO and more) from Amazon, Best Buy, Meta and Dell — **12 new all-time lows**, $6,686 of total savings if you bought one of each.
- **Search, filter, sort** — search by product or brand; filter by category, store, minimum discount and verdict; sort by biggest discount, biggest saving, lowest price or name. Filtered views are shareable via URL parameters (e.g. `?verdict=new-low`).
- **Verdict on every deal** — NEW LOW (lowest price ever seen, with the evidence), STRONG (genuinely good price, at or near the historic low), ROUTINE (a real discount that comes around most sales), INFLATED (the "usual" price is padded). The card's evidence line says why the verdict holds — including the cases where a crossed-out price is inflated and the honest discount is smaller than the store claims.
- **Checked, not scraped** — every card shows when the price was checked and where it was read. Prices move during Black Friday week: a deal that was live at check time may sell out or change, so verify at checkout.

## Run it

Serve the `app/` folder with any static server and open it in a browser:

```sh
python3 -m http.server --directory app 8080
# then open http://localhost:8080
```

It also works by opening `app/index.html` directly. There is no build step and nothing loads over the network.

## Layout

- `app/` — the site: `index.html`, `style.css`, `app.js` (search, filters, sort, shareable URL params), `deals.js` (the 33 verified deals with prices, check times and verdict evidence).
- `screenshots/` — renders of the site running, desktop overview, new-low filtered view, verdict evidence view, and phone overview.
- `main.ts` — the entry's build script (Node 22): copies `app/` and `screenshots/` into the output directory and writes `dossier.json` with the vendored make.fun library.
- `vendor/makefun-frontend.ts` — the kit's frontend library, unchanged.

## How a deal was verified

Each deal was read on the store's own page or in a deals source that names the store (CNN Underscored, 9to5Toys, PCWorld, Polygon, ComicBook, and others) on 28 November 2026. Store links go to the product page where the source exposed one, otherwise to the store's own search for the exact product — never a guessed product URL. Deals that did not check out were dropped: no console discount this year (PS5/Xbox), no VR2 at the advertised price (not sold new in the US), GPUs all far above launch MSRP, and two SSD deals with conflicting list prices.
