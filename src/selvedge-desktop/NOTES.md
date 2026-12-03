# Selvedge for desktop

The same game as `selvedge/index.html` (the phone version), dressed for a big screen.
`python3 src/selvedge-desktop/build.py` reads the phone game, adds `desktop.css` after its styles and
`desktop.js` after its code, and writes `selvedge/desktop.html`. The game itself is never changed, so:
- every feature of the phone version is in the desktop version, and a change to the phone game reaches
  the desktop one with a rebuild;
- both share the save (`selvedge-save-v1`) on the same computer and browser.

What the desktop layer does:
- the dock becomes a side rail with the house mark and name, shortcut hints and a link to the phone version;
- the top bar runs across the page; pages are centred up to 1320 px;
- each section heading and what follows it becomes a block, and blocks flow in two (or three) columns;
  three or more cards in a row sit side by side; lists and tiles open into grids;
- the studio puts the stage on the left and the tools on the right; sheets slide in from the right;
- the creator keeps the logo in view on the left; magazines put the cover beside the story;
- keyboard: 1 to 6 for sections, left and right arrows for tabs, N for next month, Esc to close, Cmd or Ctrl + S to save a design;
- hover states everywhere, thin scrollbars, and a compact rail on small laptops.

`selvedge/sw.js` (v2) keeps both pages offline and serves each one for its own address.
