#!/usr/bin/env python3
"""Vendange: a wine domaine in France.
Built on the Saltglass engine: first rebuilds saltglass/saltglass.html (the big-screen game with every
wine, press, award, design and marketing system), then turns it into a wine-only game set in France with
its own look (vd.css) and its own depth (vd.js), its own save and its own offline worker.
Writes vendange/index.html."""
import pathlib, subprocess, sys, re
here = pathlib.Path(__file__).resolve().parent
root = here.parent.parent
subprocess.run([sys.executable, str(root / 'src' / 'saltglass-desktop' / 'build.py')], check=True, stdout=subprocess.DEVNULL)
out = (root / 'saltglass' / 'saltglass.html').read_text(encoding='utf-8')
def once(s, a, b, n=1):
    assert s.count(a) >= 1, f'missing: {a[:70]}'
    return s.replace(a, b) if n == 0 else s.replace(a, b, n)
# its own name, manifest, colour, save and offline page
out = once(out, '<title>Saltglass</title>', '<title>Vendange</title>')
out = once(out, 'href="desktop.webmanifest"', 'href="manifest.webmanifest"')
out = re.sub(r'<meta name="theme-color" content="[^"]*">', '<meta name="theme-color" content="#140a0c">', out)
out = once(out, "PHONE_KEY='saltglass-save-v1'", "PHONE_KEY='vendange-no-phone-save'")
out = out.replace('saltglass-desktop-save-v1', 'vendange-save-v1').replace('saltglass-desktop-from-phone', 'vendange-from-phone')
out = out.replace("new URL('saltglass.html',location.href)", "new URL('index.html',location.href)")
# words: a domaine in France, not an island
for a, b in [('The island picks all year.', ''), ('Your island', 'Your village'), ('the island', 'the domaine'), ('The island', 'The domaine'),
             ('Spirits & wine', 'Vins de France'), ('spirits &amp; wine', 'vins de France'), ('Saltglass', 'Vendange'), ('Isla Ondina', 'Meursault')]:
    out = out.replace(a, b)
# the palette: from sea teal to oxblood and vine green, everywhere (styles and drawings)
for a, b in [('#0b1716','#140a0c'),('#10211f','#1d0f12'),('#18332f','#2b151a'),('#21423c','#3a1d23'),('#1c3b36','#3a1820'),('#0f201e','#1d0f12'),('#0f1c1b','#1f1013'),('rgba(11,23,22','rgba(20,10,12'),('#93bfae','#b7c79a'),('#cfe3da','#e6e3c8'),('#8c9d96','#a8948c'),('#6b7c76','#7f6b65'),('#1f403a','#3b1a22'),('#091312','#0d0607'),('#183230','#2a1418'),('#1b3733','#30161c'),('#10221f','#1e0f12'),('#1d3a35','#381820'),('#0d1d1b','#170b0d'),('#050b0a','#080404'),('#0e1f1d','#1b0e10')]:
    out = out.replace(a, b).replace(a.upper(), b)
# its look and its depth, after everything else
css = (here / 'vd.css').read_text(encoding='utf-8')
i = out.index('</style>'); out = out[:i] + '\n' + css + '\n' + out[i:]
js = '\n'.join((here / f).read_text(encoding='utf-8') for f in ['vd.js', 'vd2.js', 'vd3.js', 'vd4.js', 'vd5.js'])
k = out.index('const SECTIONS=')
j = out.index('</script>', k); out = out[:j] + '\n' + js + '\n' + out[j:]
# growers and must live in REG as pseudo-regions: keep them out of parcels for sale, vintage charts and rival homes
out = once(out, "RKEYS.filter(r=>r!=='island').map(rk=>REG[rk].vars.map(", "RKEYS.filter(r=>r!=='island'&&!REG[r].pseudo).map(rk=>REG[rk].vars.map(")
out = once(out, "RKEYS.map(rk=>`<div class=\"wvc\">", "RKEYS.filter(rk=>!REG[rk].pseudo).map(rk=>`<div class=\"wvc\">")
out = once(out, "const open=RKEYS.filter(r=>REG[r].vars.includes(b.v)&&harvestOpen(r,m||S.month,hv));const all=RKEYS.filter(r=>REG[r].vars.includes(b.v))", "const open=RKEYS.filter(r=>!REG[r].pseudo&&REG[r].vars.includes(b.v)&&harvestOpen(r,m||S.month,hv));const all=RKEYS.filter(r=>!REG[r].pseudo&&REG[r].vars.includes(b.v))")
out = once(out, "RKEYS.filter(r=>REG[r].vars.includes(b.v)&&canHarvest(r,hv))", "RKEYS.filter(r=>!REG[r].pseudo&&REG[r].vars.includes(b.v)&&canHarvest(r,hv))")
out = out.replace("RKEYS.filter(k=>k!=='island')", "RKEYS.filter(k=>k!=='island'&&!(REG[k]&&REG[k].pseudo))")
out = out.replace('<div class="w">SALTGLASS</div><div class="t">Island spirits house</div>', '<div class="w">VENDANGE</div><div class="t">Domaine et maison de vin</div>')
(root / 'vendange' / 'index.html').write_text(out, encoding='utf-8')
print('vendange/index.html', len(out) // 1024, 'KB')
