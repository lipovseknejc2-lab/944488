#!/usr/bin/env python3
"""Builds Selvedge for desktop from the phone game.

It reads selvedge/index.html (the game), adds desktop.css after the game's styles and
desktop.js after the game's code, and writes selvedge/desktop.html. The game itself is not
changed, so both versions share every feature and the same save on one computer.
Run: python3 src/selvedge-desktop/build.py
"""
import pathlib
here = pathlib.Path(__file__).parent
root = here.parent.parent
src = (root / 'selvedge' / 'index.html').read_text(encoding='utf-8')
css = (here / 'desktop.css').read_text(encoding='utf-8')
js = (here / 'desktop.js').read_text(encoding='utf-8')

def once(s, a, b):
    assert s.count(a) >= 1, a[:60]
    return s.replace(a, b, 1)

out = src
out = once(out, '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no">',
           '<meta name="viewport" content="width=device-width,initial-scale=1">')
out = once(out, '<title>Selvedge</title>', '<title>Selvedge · Desktop</title>')
out = once(out, '<link rel="manifest" href="manifest.webmanifest">', '<link rel="manifest" href="desktop.webmanifest">')
i = out.index('</style>')
out = out[:i] + '\n' + css + '\n' + out[i:]
i = out.rindex('</body>')
out = out[:i] + '<script>\n' + js + '\n</script>\n' + out[i:]
out = once(out, "var pg=new URL('index.html',location.href).href", "var pg=new URL('desktop.html',location.href).href")
# the "new version" button on the phone says "Tap"; on a computer you click
out = out.replace('New version ready · Tap to update', 'New version ready · Click to update')
(root / 'selvedge' / 'desktop.html').write_text(out, encoding='utf-8')
print('selvedge/desktop.html', len(out) // 1024, 'KB')
