#!/bin/sh
# Bygger om src/pst.js från de låsta npm-versionerna. Kör bara vid uppgradering av PST-läsaren.
set -eu
cd "$(dirname "$0")"
npm ci --ignore-scripts
node node_modules/esbuild/bin/esbuild in.js --bundle --format=iife --global-name=PST --platform=browser --alias:fs=./nofs.js --legal-comments=inline --outfile=out.js
python3 - <<'P'
import json
v = json.load(open('package.json'))['dependencies']['@hiraokahypertools/pst-extractor']
lib = open('out.js', encoding='utf-8').read().replace('</script', '<\\/script')
open('../../src/pst.js', 'w', encoding='utf-8', newline='').write(f'''/* PST/OST-läsare: @hiraokahypertools/pst-extractor {v}, MIT, (c) epfromer, kenjiuno.
   Innehåller även long (Apache-2.0) och pako (MIT och Zlib). Paketerad med esbuild. Körs i sidans arbetstråd. */
self.makePst=function(){{
{lib}
return PST;
}};
''')
P
rm -f out.js
