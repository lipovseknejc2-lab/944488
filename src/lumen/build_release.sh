#!/bin/sh
# Release build: the app only (no phone frame, no Workbench), installable, offline.
set -e
cd "$(dirname "$0")"
OUT=rel/index.html
{ sed -n '1,324p' beta-v1.html \
   | sed 's#<title>Lumen — learn smarter (beta)</title>#<title>Lumen</title>#' \
   | sed 's#<meta name="apple-mobile-web-app-status-bar-style" content="default">#<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<meta name="description" content="Learn smarter: short daily sessions that adapt to you.">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icon-180.png">\n<link rel="icon" href="icon.svg" type="image/svg+xml">#'
  cat src/add.css src/art.css
  echo 'html,body{overscroll-behavior:none;-webkit-tap-highlight-color:transparent}body{touch-action:manipulation}#workbench{display:none!important}'
  echo '</style>'
  echo '</head>'
  sed '3,48d' src/body.html
  echo '<script>window.LUMEN_RELEASE=true;</script>'
  echo '<script>'
  cat src/themes.js src/themes2.js src/themes3.js src/app_a.js src/memory.js src/art_core.js src/art_build.js src/art_ui.js src/art_lib.js src/pron.js src/engine.js src/daily.js src/builders.js src/spell.js src/jeo.js src/tree.js src/streak.js src/compass.js src/app_b.js src/app_c.js src/app_d.js
  echo '</script>'
  echo "<script>if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));</script>"
  echo '</body>'
  echo '</html>'
} > $OUT
echo built $(wc -c < $OUT)
