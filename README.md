# accountlocate: Hitta gamla konton

Ett verktyg som läser en exporterad mejllåda och listar tjänster där du troligen har konto, så att du kan avveckla dem. Allt sker i din webbläsare. Mejlen laddas inte upp.

*Finds forgotten online accounts from an exported mailbox (MBOX, EML, PST/OST). Runs entirely in your browser. The interface is in Swedish.*

## Använd det

1. Ladda ner [`dist/hitta-gamla-konton.html`](dist/hitta-gamla-konton.html) och öppna den i webbläsaren.
2. Stäng av internet om du vill vara helt säker. Verktyget fungerar ändå.
3. Välj din exportfil. Sidan beskriver hur du exporterar från Proton Mail, Gmail, Apple Mail och Outlook.

**Fryser sidan med en stor export?** Kör `python3 shrink_export.py "/sökväg/till/exporten"` och välj den lilla filen som skapas. Den innehåller avsändare, mottagare, ämnesrad, datum och några tekniska rader, men ingen mejltext eller bilagor. Radera den när du är klar.

## Vad som stannar och vad som lämnar datorn

- **Stannar:** mejl, bilagor och listan över konton.
- **Lämnar:** att du besöker en webbplats där sidan ligger, länkar du klickar på och det du själv skickar vidare.

Den färdiga filen har en innehållspolicy (CSP) som gör att webbläsaren blockerar nätverksanrop från sidan. Kontrollsumman finns i [`dist/SHA256SUMS`](dist/SHA256SUMS). Kontrollera den med `sha256sum -c SHA256SUMS` i mappen `dist`.

## Begränsningar

- Träffarna är gissningar utifrån avsändare och ämnesrad. Konton som aldrig har mejlat dig syns inte, och bluffmejl kan ge falska träffar.
- Testat i Chrome. Firefox, Safari och mycket stora PST-filer är inte testade.
- Raderingslänkarna kommer från JustDeleteMe och kan vara inaktuella.

## Utveckling

```sh
git config core.hooksPath .githooks    # stoppar mejlfiler från att checkas in
python3 build.py                       # bygger dist från src
python3 -m venv .venv && .venv/bin/pip install 'playwright==1.*'
.venv/bin/python -m playwright install chromium
.venv/bin/python -m unittest discover tests -v
```

Bifoga aldrig riktiga mejl i ärenden eller tester. Skriv om ämnesrader så att de inte innehåller koder eller personuppgifter.

## Licens

MIT, se [LICENSE](LICENSE). Inbäddade komponenter står i [THIRD_PARTY.md](THIRD_PARTY.md). Koden är skriven med hjälp av Claude.
