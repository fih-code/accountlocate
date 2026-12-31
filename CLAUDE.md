# accountlocate: Find old accounts

Web page that reads an exported mailbox locally and lists likely accounts. Public repo. The owner wants explanations in simple language. The interface is in English. The search words cover both English and Swedish (and some Norwegian, Danish and German) and must keep doing so.

## Rules that must not be broken

1. **No real email in the repo.** Do not read, copy or commit email exports (`*.mbox`, `*.eml`, `*.pst`, `mail_*`), or results from them. Tests use only made-up emails.
2. **No network code** in `src/`: no requests, no analytics, no external scripts, fonts or images.
3. **Do not loosen the CSP** in `build.py` and do not bypass `.githooks/pre-commit` (`--no-verify`).
4. **Everything from an email is hostile text.** Run it through `esc()` before it ends up in HTML, or use `textContent`. Shorten long headers before regular expressions.
5. **Ask the owner before** a push, publication, new release, change of visibility or new dependency.
6. No personal data in code, commits or issues. Commits must use GitHub's noreply address.

## Files

- `src/index.html`: the page. `engine()` runs in a worker thread and parses the emails, the rest is interface.
- `src/sites.js`: deletion links, created by `tools/update_sites.py`. `src/pst.js`: PST reader, created by `tools/pst/build.sh`. Do not edit those two by hand.
- `build.py`: builds `dist/`, which is committed. Run it after every change in `src/`.
- `shrink_export.py`: shrinks large exports. Python standard library only.

## Workflow

Change `src/`, run `python3 build.py`, run the tests (see README) and then show the change. New search words need an example that should match, and must be checked against advertising that should not match.
