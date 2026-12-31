#!/usr/bin/env python3
"""Uppdaterar src/sites.js från en klonad kopia av JustDeleteMe.

git clone --depth 1 https://github.com/jdm-contrib/jdm /tmp/jdm
python3 tools/update_sites.py /tmp/jdm
Ändra sedan datumet längst ner i src/index.html och kör build.py.
"""
import json, pathlib, subprocess, sys

src = pathlib.Path(sys.argv[1])
date = subprocess.check_output(["git", "-C", src, "log", "-1", "--format=%cs"], text=True).strip()
rows = []
for s in json.loads((src / "_data/sites.json").read_text("utf-8")):
    url = s.get("url", "")
    if not url.startswith(("https://", "http://")):  # släpp aldrig igenom javascript: och liknande
        url = ""
    rows.append([s["name"], url, s.get("difficulty", ""), s.get("email", ""), s.get("notes_sv") or s.get("notes", ""), s.get("domains", [])])
lic = (src / "LICENSE").read_text("utf-8").replace("*/", "")
body = ",\n".join(json.dumps(r, ensure_ascii=False) for r in rows).replace("</", "<\\/")
out = pathlib.Path(__file__).parent.parent / "src/sites.js"
out.write_text(f"/* Data: JustDeleteMe, github.com/jdm-contrib/jdm, {date}\n{lic}*/\nself.SITES=[\n{body}\n];\n", "utf-8")
print(len(rows), "tjänster,", date)
