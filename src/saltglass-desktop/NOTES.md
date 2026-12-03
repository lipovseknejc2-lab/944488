# Saltglass for desktop

A bigger game built on top of `saltglass/index.html` (the phone game). It keeps every spirit, screen and
feature of the phone game and adds a full winery, a deeper design studio, gift boxes, competitions, more
press, a deeper bar and an archive.

`python3 src/saltglass-desktop/build.py` reads the phone game, adds `desk.css` after its styles and
`design.js`, `wine.js`, `world.js`, `deep.js` and `desk.js` after its code (same script, shared scope), and writes
`saltglass/desktop.html`. The phone game itself is never changed. Names added here must not clash with
the game's globals (`BR` exists, so the wine code uses `BRX`).

Save: `saltglass-desktop-save-v1` (plus `-b`). On the first desktop run it copies the phone save
(`saltglass-save-v1`) across once, so a house started on the phone carries over; the phone save is never
touched. New data (`S.wine`, `S.boxes`, `S.comps`, `S.plans`, `S.archive`, `S.ckArchive`) is added by
migrations, so old saves keep working.

- `wine.js`: 34 grapes, 28 regions with their own harvest months, your own vines and parcels, pressing,
  skin contact, yeasts, vessels, lees, malolactic, botrytis, carbonic, blending, cuvées, sparkling by six
  methods (tank to long tirage prestige), dosage, riddling, ageing, formats, licences, cellar gear.
  `wineProfile()` builds flavour from process alone (thiols and aromatic yeast give tropical notes).
- `design.js`: new bottle shapes, glass, wine and champagne closures, emboss, label shapes, logo marks,
  wine templates, and the gift box designer (`boxSVG`, forms, materials, finishing, a designed front).
- `world.js`: competitions (`COMPS`), magazines (`MAGS`), the bar (bases, methods, glasses, ice, garnish,
  a 12-drink menu and the archive), production plans, product archive and anniversary re-releases.
- `deep.js`: the deep layer. No ocean ambience (`ambient` is empty). Every aroma in `ARO` has a family,
  a layer (1 fresh, 2 making, 3 time) and a kind (`x` exceptional, `w` wild, `f` fault); `SIG` gives each
  grape its notes, `TNOTE`/`TERRNOTE` the place, `vintWx` the weather of each year. `deepen()` runs after
  the base `wineProfile`: notes live and fade with `aroLife`, faults come from pushing too far, `p.exp`
  (classic to wild) and `p.coh` (do the notes belong together) feed `wineJudge`. `wineHue`/`hueName` give
  the colour from the grape mix, skins and age; `wineDef` names what the wine is (Cviček-style cuvée,
  blanc de noirs, orange wine...). Bottled wine keeps ageing (`wineNow`, `bottlesMonth`). Also: why a
  product sells or not (`sellWhy`), annual awards and badges (`awardsYear`, `S.badges`), the aroma atlas
  (`S.atlas`), the back label (`P.back`, `backSVG`, `openBack`), designs made for a drink (`D.for`) and
  neck collars (`D.collar`), the creator's starting drinks (`CR.picks`), the magazine *Feral*, the
  full-screen reader, and inset floor machines.
- `desk.js`/`desk.css`: side rail, columns, wide studio, sheets from the right, keyboard (1 to 7, arrows,
  N, Esc, Ctrl or Cmd + S).

`saltglass/sw.js` (v2) keeps both pages offline and serves each one for its own address.
