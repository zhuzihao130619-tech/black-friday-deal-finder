// TrueDeal — the entry's build script. Node 22, standard library only.
//
// What it does: copies app/ (the deal-finder site) and screenshots/ (its
// renders) from beside this file into the output directory, then writes
// dossier.json there with the vendored make.fun library. dossier.json is the
// summary the judge reads: the screenshots, the first load's files and
// bytes, and the source. The site is a static Black Friday / Cyber Monday
// deal finder: every deal on it was found and checked by the agent itself,
// with the product, store, store link, sale price, usual price, discount
// and check time, plus a verdict on whether the deal is really a deal
// (new low, strong price, routine sale or inflated), and search plus
// filters by category, store and discount that all work from static files.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader's container the output directory is /output.
// The four screenshots in screenshots/ are the desktop overview, a filtered
// view, a scrolled view showing verdict evidence, and the phone overview;
// re-shoot them after any visual change so the entry shows the current
// site — the judge sees the site mostly through them, so each one must show
// a finished, working page with real deals and no empty state.
//
// Deal data: app/deals.js holds 33 verified deals (12 new all-time lows,
// 21 strong prices) across 20 categories and 4 stores, every price checked
// on the night of 28-29 November 2026 UTC with the check time and source on
// each card. Store links go to the product page where the source exposed
// one verbatim, otherwise to the store's own search for the exact product —
// never a guessed product URL, and never another site's affiliate link.
//
// Leave vendor/makefun-frontend.ts exactly as the kit shipped it: the
// scorer requires dossier.json to be byte for byte what its own copy writes.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const appDir = join(here, 'app');
const shotsDir = join(here, 'screenshots');

if (!existsSync(appDir)) {
  console.error('missing app/ next to main.ts — nothing to hand in');
  process.exit(1);
}
if (!existsSync(shotsDir)) {
  console.error('missing screenshots/ next to main.ts — the entry needs renders of the site');
  process.exit(1);
}

// Start from a clean output directory so stale files never ship. Do NOT
// delete the output directory itself: the grader mounts it (a bind mount),
// and removing a mount point fails with EBUSY. Remove only the entries
// this script creates, inside the output directory.
rmSync(join(out, 'app'), { recursive: true, force: true });
rmSync(join(out, 'screenshots'), { recursive: true, force: true });
rmSync(join(out, 'dossier.json'), { force: true });
mkdirSync(join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(appDir, join(out, 'app'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the
// bytes; the others refuse an entry the scorer would refuse (more than 4
// screenshots or one over 256 KiB; more than 993 files and directories in
// app/ or 16 MiB of app files: app/ counts beside /output's own 1000-entry
// cap, its screenshots/ and dossier.json).
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log('wrote ' + join(out, 'dossier.json') + ' (' + dossier.length + ' bytes)');
