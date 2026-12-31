# accountlocate: Find old accounts

A tool that reads an exported mailbox and lists services where you probably have an account, so that you can close them. Everything happens in your browser. Your emails are not uploaded.

It recognises emails in English and Swedish, and to a lesser extent Norwegian, Danish and German.

## Use it

1. Download [`dist/find-old-accounts.html`](dist/find-old-accounts.html) and open it in your browser.
2. Turn off the internet if you want to be completely sure. The tool still works.
3. Choose your export file. The page explains how to export from Proton Mail, Gmail, Apple Mail and Outlook.

**Does the page freeze with a large export?** Run `python3 shrink_export.py "/path/to/the/export"` and choose the small file it creates. It contains the sender, recipient, subject line, date and a few technical lines, but no message text or attachments. Delete it when you are done.

## What stays and what leaves your computer

- **Stays:** emails, attachments and the list of accounts.
- **Leaves:** the fact that you visit a website hosting the page, links you click and anything you send on yourself.

The finished file has a content security policy (CSP) that makes the browser block network requests from the page. The checksum is in [`dist/SHA256SUMS`](dist/SHA256SUMS). Check it with `sha256sum -c SHA256SUMS` in the `dist` folder.

## Limitations

- The matches are guesses based on sender and subject line. Accounts that never emailed you do not show up, and scam emails can give false matches.
- Tested in Chrome. Firefox, Safari and very large PST files have not been tested.
- The deletion links come from JustDeleteMe and may be out of date.

## Development

```sh
git config core.hooksPath .githooks    # stops email files from being committed
python3 build.py                       # builds dist from src
python3 -m venv .venv && .venv/bin/pip install 'playwright==1.*'
.venv/bin/python -m playwright install chromium
.venv/bin/python -m unittest discover tests -v
```

Never attach real emails to issues or tests. Rewrite subject lines so that they contain no codes or personal data.

## Licence

MIT, see [LICENSE](LICENSE). Embedded components are listed in [THIRD_PARTY.md](THIRD_PARTY.md). The code was written with the help of Claude.
