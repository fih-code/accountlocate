#!/usr/bin/env python3
"""Shrinks a folder of exported emails (.eml) to one small .mbox file.

Copies only the header lines the account finder needs (sender, recipient,
subject, date and a few technical lines). Message text and attachments are not copied.
Uses only Python's standard library, has no network code, and never
changes or deletes your export.

Run:  python3 shrink_export.py "/path/to/export folder"
"""
import json, os, re, sys, time

WANT = {b"from", b"to", b"delivered-to", b"x-original-to", b"subject", b"date",
        b"list-unsubscribe", b"x-gmail-labels", b"x-spam-flag"}
END = re.compile(rb"\r?\n\r?\n")
LIMIT = 1 << 20  # never read more than 1 MB of one email


def headers(path):
    data = b""
    with open(path, "rb", buffering=0) as f:
        while len(data) < LIMIT:
            part = f.read(32768)
            if not part:
                break
            data += part
            m = END.search(data)
            if m:
                data = data[:m.start()]
                break
    if data.startswith(b"\xef\xbb\xbf"):
        data = data[3:]
    out, keep = [], False
    for line in data.replace(b"\r\n", b"\n").split(b"\n"):
        if line[:1] in (b" ", b"\t"):
            if keep and line.strip():
                out.append(line)
            continue
        name = line.split(b":", 1)[0].strip().lower()
        keep = b":" in line and name in WANT
        if keep:
            out.append(line)
    return out


def is_spam(path):
    """Proton stores labels in a file beside each email. Label 4 is Spam."""
    try:
        with open(path[:-4] + ".metadata.json", encoding="utf-8") as f:
            d = json.load(f)
        d = d.get("Payload", d)
        return "4" in [str(x) for x in d.get("LabelIDs") or []]
    except (OSError, ValueError, AttributeError, TypeError):
        return False


def emails(folder):
    stack = [folder]
    while stack:
        here = stack.pop()
        try:
            with os.scandir(here) as it:
                for e in it:
                    if e.is_dir(follow_symlinks=False):
                        stack.append(e.path)
                    elif e.name.lower().endswith(".eml") and not e.name.startswith("."):
                        yield e.path
        except OSError as err:
            print("\nCould not open", here, "-", err)


def main():
    folder = sys.argv[1] if len(sys.argv) > 1 else input("Drag the export folder here and press Enter: ")
    folder = folder.strip()
    if not os.path.isdir(folder):
        folder = folder.strip("'\"").replace("\\ ", " ")
    folder = os.path.abspath(os.path.expanduser(folder))
    if not os.path.isdir(folder):
        sys.exit("Folder not found: " + folder)
    target = folder + "-small.mbox"
    n = spam = bad = 0
    start = time.time()
    fd = os.open(target, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)  # readable by you only
    with os.fdopen(fd, "wb") as out:
        for path in emails(folder):
            try:
                h = headers(path)
            except OSError:
                bad += 1
                continue
            if not h:
                bad += 1
                continue
            if is_spam(path):
                h.append(b"X-Spam-Flag: YES")
                spam += 1
            out.write(b"From export Thu Jan 01 00:00:00 1970\n" + b"\n".join(h) + b"\n\n")
            n += 1
            if n % 1000 == 0:
                print(f"\r{n:,} emails", end="", flush=True)
    if not n:
        os.remove(target)
        sys.exit("No .eml files could be read in " + folder)
    print(f"\r{n:,} emails read in {time.time() - start:.0f} seconds. {spam:,} marked as spam, {bad:,} could not be read.")
    print(f"New file ({os.path.getsize(target) / 1e6:.0f} MB): {target}")
    print("Open find-old-accounts.html, press 'Choose files' and choose this file.")


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        sys.exit("\nStopped.")
