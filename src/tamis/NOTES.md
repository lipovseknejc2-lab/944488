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
`shell.html` (all CSS and the page), `awake.js`, `art.js` (icons, embroidery, logo, patches, posed cook, posters),
`scenes.js` (step animations), `data.js` (recipes, lessons, techniques, trackers, sources, sample cooks),
`core.js` (state, router, timers, sheets, widgets, share links, loading screen), `home.js`, `learn.js`,
`recipes.js`, `cook.js` (play mode), `track.js`, `social.js`, `you.js` (account, settings, boot).

## Brand
Name: Tamis, the French drum sieve. Mark: a sieve that is also an embroidery hoop, a risen loaf inside it,
a running-stitch table, and one thread of steam that leaves through the clasp and ends in a French knot.
`M` and `WORD` in `art.js` are the only source for the mark and lettering. The loading screen sews them.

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
- The name has not had a trademark check.
