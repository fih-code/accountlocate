#!/usr/bin/env python3
"""Builds dist/find-old-accounts.html: a single file with a locked CSP. Standard library only.

python3 build.py          builds
python3 build.py --check  checks that dist matches src
"""
import base64, hashlib, pathlib, re, sys

ROOT = pathlib.Path(__file__).parent
OUT = ROOT / "dist/find-old-accounts.html"
SUM = ROOT / "dist/SHA256SUMS"


def once(s, a, b):
    if s.count(a) != 1:
        sys.exit(f"Expected exactly one occurrence of: {a}")
    return s.replace(a, b)


def build():
    read = lambda n: (ROOT / "src" / n).read_bytes().decode("utf-8")
    s = read("index.html")
    for name in ("sites.js", "pst.js"):
        code = read(name)
        if "</script" in code.lower() or "<!--" in code or "\r" in code:
            sys.exit(f"{name} contains text that cannot be embedded safely")
        s = once(s, f'<script src="{name}"></script>', "<script>\n" + code + "</script>")
    scripts = re.findall(r"<script>(.*?)</script>", s, re.S)
    if len(scripts) != 3:
        sys.exit("Expected three scripts")
    hashes = " ".join("'sha256-" + base64.b64encode(hashlib.sha256(x.encode()).digest()).decode() + "'" for x in scripts)
    csp = (f"default-src 'none'; script-src {hashes}; style-src 'unsafe-inline'; worker-src blob:; "
           "connect-src 'none'; img-src 'none'; form-action 'none'; base-uri 'none'")
    return once(s, '<meta charset="utf-8">', '<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="'
                + csp + '">\n<meta name="referrer" content="no-referrer">').encode()


data = build()
line = f"{hashlib.sha256(data).hexdigest()}  {OUT.name}\n"
if "--check" in sys.argv:
    if not OUT.exists() or OUT.read_bytes() != data or SUM.read_text() != line:
        sys.exit("dist does not match src. Run: python3 build.py")
    print("dist matches src")
else:
    OUT.write_bytes(data)
    SUM.write_text(line)
    print(line, end="")
