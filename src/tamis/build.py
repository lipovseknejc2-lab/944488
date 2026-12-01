#!/usr/bin/env python3
"""Joins Tamis into one offline HTML file."""
import base64, glob, pathlib
here = pathlib.Path(__file__).parent
def font(family, weight, pattern, subset):
    hit = glob.glob(str(here.parent / 'atelier' / pattern.format(sub=subset)))  # the same font files Atelier ships with (only read)
    assert hit, f'missing font {family} {weight} {subset}'
    data = base64.b64encode(pathlib.Path(hit[0]).read_bytes()).decode()
    ranges = {'latin': 'U+0000-00FF,U+0131,U+0152-0153,U+2000-206F,U+20AC,U+2122,U+2212',
              'latin-ext': 'U+0100-024F,U+1E00-1EFF,U+2020,U+20A0-20AB,U+2C60-2C7F,U+A720-A7FF'}[subset]
    return f"@font-face{{font-family:'{family}';font-style:normal;font-weight:{weight};font-display:swap;src:url(data:font/woff2;base64,{data}) format('woff2');unicode-range:{ranges}}}"
fonts = []
for sub in ('latin', 'latin-ext'):
    fonts.append(font('Newsreader', 400, 'fonts/fontsource-newsreader-*/package/files/newsreader-{sub}-400-normal.woff2', sub))
    for w in (400, 500, 600, 700):
        fonts.append(font('Instrument Sans', w, f'fonts/fontsource-instrument-sans-*/package/files/instrument-sans-{{sub}}-{w}-normal.woff2', sub))
    fonts.append(font('Caveat', 600, 'f/package/files/caveat-{sub}-600-normal.woff2', sub))
modules = ['awake.js', 'art.js', 'scenes.js', 'data.js','data2.js', 'core.js','ui.js', 'home.js', 'learn.js', 'recipes.js','dynamic.js','rate.js', 'cook.js', 'track.js', 'social.js', 'you.js']
shell = (here / 'shell.html').read_text().replace('/*FONTS*/', ''.join(fonts))
js = "'use strict';\n" + '\n'.join((here / m).read_text() for m in modules)
assert '</script' not in js.lower()
out = shell + '<script>\n' + js + '\n</script>\n</body>\n</html>\n'
dest = here.parent.parent / 'tamis'
dest.mkdir(exist_ok=True)
(dest / 'index.html').write_text(out)
print(f'tamis/index.html {len(out.encode())/1024:.0f} KB')
