# accountlocate: Hitta gamla konton

Webbsida som läser en exporterad mejllåda lokalt och listar troliga konton. Publikt repo. Ägaren vill ha förklaringar i enkelt språk. Gränssnittet är på svenska.

## Regler som inte får brytas

1. **Ingen riktig mejl i repot.** Läs, kopiera eller checka inte in mejlexporter (`*.mbox`, `*.eml`, `*.pst`, `mail_*`), inte heller resultat från dem. Tester använder bara påhittade mejl.
2. **Ingen nätverkskod** i `src/`: inga anrop, ingen statistik, inga externa skript, typsnitt eller bilder.
3. **Lätta inte på CSP:n** i `build.py` och kringgå inte `.githooks/pre-commit` (`--no-verify`).
4. **Allt från mejl är fientlig text.** Kör det genom `esc()` innan det hamnar i HTML, eller använd `textContent`. Korta av långa rubriker före reguljära uttryck.
5. **Fråga ägaren före** push, publicering, ny release, ändrad synlighet eller nytt beroende.
6. Inga personuppgifter i kod, commits eller ärenden. Commits ska använda GitHubs noreply-adress.

## Filer

- `src/index.html`: sidan. `engine()` körs i en arbetstråd och tolkar mejlen, resten är gränssnitt.
- `src/sites.js`: raderingslänkar, skapas av `tools/update_sites.py`. `src/pst.js`: PST-läsare, skapas av `tools/pst/build.sh`. Ändra inte de två för hand.
- `build.py`: bygger `dist/`, som checkas in. Kör den efter varje ändring i `src/`.
- `shrink_export.py`: krymper stora exporter. Bara Pythons standardbibliotek.

## Arbetsgång

Ändra i `src/`, kör `python3 build.py`, kör testerna (se README) och visa sedan ändringen. Nya sökord ska få både ett exempel som ska träffa och kontrolleras mot reklam som inte ska träffa.
