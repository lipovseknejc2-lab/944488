# Tamis

A phone-first cooking app: recipes with a play mode, techniques, trackers for slow food, and a small social table.
One self-contained offline HTML file. Live: https://lipovseknejc2-lab.github.io/944488/tamis/

## Build and test
- `python3 src/tamis/build.py` writes `tamis/index.html`. Never edit that file by hand.
- Raise `CACHE` in `tamis/sw.js` on every publish (`tamis-v1`, `tamis-v2`, ...). It only clears `tamis-` caches.
- `bash src/tamis/tests/run.sh` runs the journeys, offline, and the every-button pass (light, dark, desktop).
- `node src/tamis/icons.js` redraws the home screen icons from the mark.
- Fonts are read from `src/atelier/` (the same files). Nothing there is changed.

## Files
Joined in this order by `build.py`: `awake.js`, `art.js` (icons, mark, patches, posed cook, posters), `scenes.js` (step
animations, food-aware), `data.js` and `data2.js` (recipes, countries, flavours, occasions, lessons, techniques),
`core.js` (state, router, in-place morphing, sheets, links), `ui.js` (slide to start, the movable side knob, key words),
`home.js`, `learn.js`, `recipes.js`, `dynamic.js` (writing a recipe: timers from words, photos, five-second clips,
covers, letters, recipe files), `rate.js` (ratings, Tamis Knots, filters, search), `cook.js` (play and Spotlight),
`track.js` (trackers and the starter you already have), `social.js`, `you.js`. `shell.html` holds all CSS.
All files share one scope: never reuse a top-level name.

## Brand
Name: Tamis, the French drum sieve. Mark: a simple embroidery hoop with a risen loaf, one stitch line and a French knot.
Lettering is monoline. `M` and `WORD` in `art.js` are the only source; `icons.js` draws the icons from them.

## Behaviour to keep
- An action never leaves the page. Same-page renders and sheets are morphed in place, so nothing blinks.
- Recipe media: IndexedDB keys `rm...`, photos cropped square, clips at most 5 s, silent. `dropUnused()` frees them.
- Ratings: `S.ratings[rk or id]`, one per person; a writer's own rating never counts for their dish.
  Knots: 3 ratings avg 4, 7 avg 4.3, 15 avg 4.6. Only real ratings; they travel as `#s=` links.
- Outside data (links, recipe files, backups) is rebuilt field by field (`cleanRecipe`).

## Rules
- Design follows the Atelier design language (glass, line icons, gesture figures, handwritten Today); only the colours differ. No emojis.
- Saved data: localStorage `tamis-v1` and `tamis-v1-backup`, IndexedDB `tamis`. Never rename; migrate if the shape changes.
- Buttons use `data-a` with a handler in `ACT`. Targets are at least 44 px.
- Food safety numbers come from the sources in `data.js`. Recipes are written for Tamis, not copied from books.

## Honest limits
- There is no server. The account, posts, chats and groups live on one phone. Sample cooks are labelled and their replies are pre-written.
  Cards travel between phones as links (`#s=`) or the share sheet. Real shared feeds and chats need a backend.
- The kitchen check is a few automatic safety rules, not an expert review.
- A web app cannot ring while closed. Trackers offer a calendar file instead.
- Knot ratings only count what reaches this phone. A shared public score needs a server.
- Where a phone cannot re-record video, a small original is kept and only five seconds are played, muted.
- The name has not had a trademark check.
