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
