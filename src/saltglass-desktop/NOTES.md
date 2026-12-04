# Saltglass (the big-screen game)

A bigger game built on top of `saltglass/index.html` (the phone game). It keeps every spirit, screen and
feature of the phone game and adds a full winery, a deeper design studio, gift boxes, competitions, more
press, a deeper bar and an archive.

`python3 src/saltglass-desktop/build.py` reads the phone game, adds `desk.css` after its styles and
`design.js`, `wine.js`, `world.js`, `deep.js`, `vintners.js`, `harvest.js`, `marks.js`, `lab.js` and `desk.js` after its code (same script, shared scope), and writes
`saltglass/saltglass.html` (the game takes the app's name; `desktop.html` is a tiny page that forwards to it,
and the offline worker serves the game for both addresses). The phone game itself is never changed. Names added here must not clash with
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
- `vintners.js`: the world of wine. 56 rival wineries (`vHouses`, tiers 1 also-ran to 5 icon, a philosophy
  each) release wines every year (`vWines(y)`), made with the same engine as yours, scored by tier and vintage.
  `processStory()` writes how any wine was made and why; `photoSVG()` draws photographs (vineyard, cellar,
  harvest, portrait, bottle). Magazines have tiers (`NEED`, `SNEED`, `TMUL`): local papers first, Le Grand Cru
  last; `S.press.stand` is your standing. Each magazine has its own design and score format (`sty`,
  `articlePage`, `scoreFmt`). Your wines get `P.buzz` (sales boost that fades) and `P.press`. The annual
  awards are judged against the world's field; Wine of the Year (`S.woty`, `P.woty`, a ceremony) and five
  great trophies (`TROPHY`, `S.trophies`). The winery's World of wine tab ranks every wine of the year.
  Products carry a story (`P.story`) that magazines print.
- `harvest.js`: harvest windows per kind of harvest (`HWIN` in wine.js: early, ripe, late, noble, ice; the
  south six months off; the island all year), the harvest calendar, and the harvest queue
  (`S.wine.queue`, `harvestQueue`, `queueMonth`): each grape is bought and pressed when its own window
  opens and the cuvée blends itself when the last part is in. Plans that follow the harvest queue a full
  harvest each year. Ageing earns points at the peak (`J.ageB`, `J.pot`); bottles can be held back to
  age (`P.hold`); the studio lists what each change would do (`suggestHTML`).
- `marks.js`: menus keep their place (wrappers on `render` for the same page, `refresh`, `openSheet` for the
  same sheet, the creator and the studios). 22 more kinds of mark (`markKind`, `MARK_KINDS`) with 20 new
  shapes; per element: bold, mirror (`fl`), effects (`fx`: shadow, glow, pressed), an edge (`sw`, `sc`,
  drawn as a dilated copy behind), alignment to the canvas, keyboard nudging, Delete, Ctrl/Cmd + D and Z;
  whole-design recolouring; and the mark previewed where it lives (cork, label, website, glass, tiny, wax).
- `lab.js`: craft over name (`craftOf`: choices that differ from the style's defaults; under 4 the wine is a
  house wine, capped near 80 and kept out of the press and charts). House greatness (`houseRep`): average,
  weakest release, range, consistency, anonymous wines; it scales press standing. Category prizes are
  trophies (`giveBadge` routes them to `S.trophies`, `trophyName`, readable `trophySVG`, `trophyCard`);
  Wine of the Year is the gold sticker (`wotySticker`, `withSticker`, `stickerIn`) and leads most magazines
  for five months. Real lots and trials get a seed (`realSeed`): surprise notes and a little luck; notes
  never tasted show as "?" in the studio until a lot or trial reveals them (`c.known`, `learn`). Bottles have
  bottle shock, closed years, and closures (screw cap ages slower, natural cork can be corked). The lab
  (`S.wine.trials`): 30 L trial batches any month, aged 3 months per month, tasted monthly, scaled up into a
  press. Deleting recipes, archive entries and unused designs (two clicks). Product automation: release at
  the peak, follow the market price, keep in stock (queues a harvest and bottles the lot by itself).
  The table: dishes, pairing scores, a tasting menu and monthly pairing dinners. Blending finished lots.
- `desk.js`/`desk.css`: side rail, columns, wide studio, sheets from the right, keyboard (1 to 7, arrows,
  N, Esc, Ctrl or Cmd + S).

`saltglass/sw.js` (v2) keeps both pages offline and serves each one for its own address.
