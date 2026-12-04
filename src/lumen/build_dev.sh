#!/bin/sh
set -e
cd "$(dirname "$0")"
{ sed -n '1,324p' beta-v1.html | sed 's#<title>Lumen — learn smarter (beta)</title>#<title>Lumen — learn smarter</title>#'
  cat src/add.css src/art.css
  echo '</style>'
  echo '</head>'
  cat src/body.html
  echo '<script>'
  cat src/themes.js src/themes2.js src/themes3.js src/app_a.js src/memory.js src/art_core.js src/art_build.js src/art_ui.js src/art_lib.js src/pron.js src/engine.js src/daily.js src/builders.js src/spell.js src/jeo.js src/tree.js src/streak.js src/compass.js src/app_b.js src/app_c.js src/app_d.js
  echo '</script>'
  echo '</body>'
  echo '</html>'
} > dev.html
