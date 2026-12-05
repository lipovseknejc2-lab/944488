# Vendange

A wine-only game set in France, built on the Saltglass engine. Every wine, press, award, design and
marketing system of `saltglass/saltglass.html` carries over; Vendange changes the setting, the look, the
difficulty and adds its own depth.

`python3 src/vendange/build.py` first rebuilds Saltglass (`src/saltglass-desktop/build.py`), then takes
`saltglass/saltglass.html` and:
- renames it, points it at `manifest.webmanifest`, gives it its own save (`vendange-save-v1`, no phone copy);
- maps the palette from sea teal to oxblood and vine green (styles and drawings) and swaps island words;
- adds `vd.css` after the styles and `vd.js` at the end of the script (after the desktop shell, which
  exposes its sections as `window.DESKUI`);
- writes `vendange/index.html`. `vendange/sw.js` only touches `vendange-` caches.

`vd.js`:
- wine only: no Floor or Lab, no spirit magazines or spirit awards, wine onboarding (`GOALS`), French
  ranks (`TIERS`, higher thresholds), a vineyard photograph on the home page, trends for wine.
- the creator: domaine, village, region (`HOME`: Bordeaux, Bourgogne, Champagne, Loire, Rhône, Alsace),
  mark. `S.vd` holds the domaine. `REG.island` becomes your domaine in that region (`vdApplyHome`), with
  French soils (`TERR`: limestone, clay, gravel, chalk, tuffeau, silex, granite, galets), one harvest a
  year (`vineMonth`) and the region's vintages.
- the vineyard calendar (`VTASK`, `S.vd.care[y]`): pruning, frost watch, treatments, leaf removal, green
  harvest, ploughing; the crew; frost and mildew; care scores estate wines.
- harder: 100 rival houses, mostly French (`vHouses`), the world's best capped at 98 (a rare 99), press
  thresholds raised (`NEED`, `SNEED`), slower standing, a crowded market (`segUtil` ×0.8).
- flavour compounds (`CMP`, `compounds`, called through `deepHook` inside the flavour engine): esters,
  thiols, terpenes, rotundone, pyrazines, norisoprenoids, oak lactones and phenols, diacetyl, sotolon,
  acetaldehyde, sulphur compounds, brett, volatile acidity. Above threshold they become notes.
- the barrel programme (forest, toast, new oak %, barrel size, priced), special methods (`METH`:
  appassimento, vin de paille, cryoextraction, saignée, extended maceration, micro-oxygenation, sous voile,
  mutage) with their own wine definitions.
- cellar work: topping up barrels monthly (or a cellar hand), missed months let air in.
- cellars (`CELLARS`): bottle capacity for wines held back, an ageing bonus; the tasting room.
- en primeur: sell part of a lot in barrel, delivered at bottling.
Test with the scripts in the session (creator, playthrough, three-year stress, offline).

## Vendange II (vd2.js to vd5.js, joined after vd.js by build.py)
- **The clock** (`vd2.js`): `S.vd.day` 1-30, `S.vd.speed` 0/1/2/5. 1x is three days a second (`DAY_MS`). `#vclock` replaces the Month button; skip runs the rest of the month's days (`DAYHOOK`) then `nextMonth()` quietly, the month goes to `S.vd.ledger` (click the date). The clock pauses while a modal, studio or event is open. Space pauses.
- **Vignoble**: plots carry `ha`, `dens`, `vines`, `name`, `mix` (field blend up to 3), `hd` (harvest day of year) and `auto` (cuvée pressed on the day). `brixAt`/`acidAt` curves per grape (`ripeDay`, home shift, vintage heat). Harvest pays pickers, workers (`S.vd.workers`) pick 2,500 vines each free. Brix goes into the wine through a `deepHook` wrapper (`c._brix` snapshot at `startLot`). Land offers per year (`landOffers`), planting sheet (`VP`). Grapes wait a month before going to the co-op; the press retries leftovers daily.
- **Growers and must**: `FARMS` (f_*) and `MUST` (j_low/j_mid/j_high) are `REG` entries with `pseudo:1`; build.py keeps them out of parcels, vintage charts, rival homes and auto sourcing.
- **Sommeliers** (`vd3.js`): `SOMM`, hire 3, `sommTaste` gives points plus sub-scores (`SUBS`), panels in lot and product sheets.
- **Recognition**: `S.vd.vis` 0-100, built by tastings (`TASTINGS`, booked by date), ambassadors (`AMB`, clubs for bubbles), samples (`S.vd.samp`), press, medals; decays. Gates `myWines` per magazine (`VD_MAG`), sales and the year's awards. Unknown houses (<40) keep Wine of the Year only 2% of the time, same for L'Étoile.
- **Press** (`vd4.js`): `MAGCFG` rewrites every magazine: kind (wines, makers, design, awards, annual), `sch` months, own awards (`own`). Le Grand Cru's January issue is the Best of the Year. Palmarès only covers ceremonies; Le Guide is the December top list.
- **Award houses**: `SHOWS` with dates, entries (`S.vd.shows`), blind medals, trophies, ceremonies (`showCeremony`, uses the house room). Les Étoiles du Vin gives L'Étoile de l'Année (`S.vd.woty2`, `P.etoile`, second sticker).
- **The trade**: `tradeMonth` feed, rival special editions (`S.vd.specials`, added into `vWines`), the house tree.
- **Maison** (`vd5.js`): identity (`S.vd.id`, `roomSVG` used in magazines and ceremonies), glass designer (`GSHAPE`, `glassHarmony`), cases and capsules (`CASES`, `CAPS`), library and fresh releases (market Library tab), Le chai (`chaiSVG`) and Champagne (dosage table, prestige cuvée). The Vignoble tab replaces the old Vineyards tab.
- Back labels (Saltglass deep.js): up to 14 badges that shrink and overlap to fit.
- The grid of squares over the app is gone.
