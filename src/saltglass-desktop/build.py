#!/usr/bin/env python3
"""Builds Saltglass for desktop from the phone game.

Reads saltglass/index.html (the island spirits game) and adds, in order:
  design.js  bottle engine upgrades and the gift box studio
  wine.js    the wine and champagne house
  world.js   competitions, magazines, the bar, the archive, production plans, new tabs
  desk.js    the desktop shell: rail, columns, keyboard
plus desk.css after the game's styles. The game itself is never changed: every
feature of the phone version stays, and both share the same save on one computer.
Writes saltglass/saltglass.html (and a small desktop.html that forwards to it).   Run: python3 src/saltglass-desktop/build.py
"""
import pathlib
here = pathlib.Path(__file__).parent
root = here.parent.parent
src = (root / 'saltglass' / 'index.html').read_text(encoding='utf-8')
css = (here / 'desk.css').read_text(encoding='utf-8')
js = '\n'.join((here / f).read_text(encoding='utf-8') for f in ['design.js', 'wine.js', 'world.js', 'deep.js', 'vintners.js', 'harvest.js', 'marks.js', 'lab.js', 'desk.js'])

def once(s, a, b):
    assert s.count(a) >= 1, a[:70]
    return s.replace(a, b, 1)

out = src
out = once(out, '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no">',
           '<meta name="viewport" content="width=device-width,initial-scale=1">')
out = once(out, '<title>Saltglass</title>', '<title>Saltglass</title>')
out = once(out, '<link rel="manifest" href="manifest.webmanifest">', '<link rel="manifest" href="desktop.webmanifest">')
out = once(out, "var pg=new URL('index.html',location.href).href", "var pg=new URL('saltglass.html',location.href).href")
out = once(out, '<button data-go="lab" aria-label="Lab"></button>',
           '<button data-go="lab" aria-label="Lab"></button>\n    <button data-go="winery" aria-label="Winery"></button>')
i = out.index('</style>')
out = out[:i] + '\n' + css + '\n' + out[i:]
# our code runs right after the game's own script, before it boots
i = out.index('</script>', out.index('</style>'))
out = out[:i] + '\n;/* ===== Saltglass for desktop ===== */\n' + js + '\n' + out[i:]
out = out.replace('New version ready · Tap to update', 'New version ready · Click to update')
# the desktop game keeps its own save: it knows wine, the phone game doesn't. On first run it copies the phone save across.
out = once(out, "const SAVE_KEY='saltglass-save-v1'", "const SAVE_KEY='saltglass-desktop-save-v1',PHONE_KEY='saltglass-save-v1';(function(){try{if(!localStorage.getItem('saltglass-desktop-save-v1')){const a=localStorage.getItem(PHONE_KEY),b=localStorage.getItem(PHONE_KEY+'-b');if(a){localStorage.setItem('saltglass-desktop-save-v1',a);localStorage.setItem('saltglass-desktop-from-phone','1')}if(b)localStorage.setItem('saltglass-desktop-save-v1-b',b)}}catch(e){}})()")
(root / 'saltglass' / 'saltglass.html').write_text(out, encoding='utf-8')
# the old address keeps working: it forwards to the game's own name
(root / 'saltglass' / 'desktop.html').write_text('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Saltglass</title><meta http-equiv="refresh" content="0;url=saltglass.html"><script>location.replace("saltglass.html"+location.hash)</script></head><body style="background:#0b1716;color:#f6f0e4;font-family:sans-serif"><p><a href="saltglass.html" style="color:#c9a35f">Saltglass has moved to saltglass.html</a></p></body></html>\n', encoding='utf-8')
print('saltglass/saltglass.html', len(out) // 1024, 'KB')
