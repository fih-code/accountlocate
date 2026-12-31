#!/bin/sh
# Rebuilds src/pst.js from the locked npm versions. Run only when upgrading the PST reader.
set -eu
cd "$(dirname "$0")"
npm ci --ignore-scripts
node node_modules/esbuild/bin/esbuild in.js --bundle --format=iife --global-name=PST --platform=browser --alias:fs=./nofs.js --legal-comments=inline --outfile=out.js
python3 - <<'P'
import json
v = json.load(open('package.json'))['dependencies']['@hiraokahypertools/pst-extractor']
lib = open('out.js', encoding='utf-8').read().replace('</script', '<\\/script')
open('../../src/pst.js', 'w', encoding='utf-8', newline='').write(f'''/* PST/OST reader: @hiraokahypertools/pst-extractor {v}, MIT, (c) epfromer, kenjiuno.
   Also contains long (Apache-2.0) and pako (MIT and Zlib). Bundled with esbuild. Runs in the page's worker thread. */
self.makePst=function(){{
{lib}
return PST;
}};
''')
P
rm -f out.js
