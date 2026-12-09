# CLAUDE.md — dispensa-dbms

Dispensa di basi di dati (teoria e progettazione) per la 5ª ITIS Informatica. HTML autonomi senza build:
React 18.3.1 + Babel standalone 7.26.4 da jsDelivr, file condivisi in JS puro in `assets/`.
Piano e decisioni: `../docs/PIANO.md`, `../docs/DECISIONI.md`. Specifiche: `DESIGN.md`, `CONVENZIONI.md`.

## Regole

- `assets/style.css`, `print.css`, `deck.js`, `er.js`, `link.js`, `caso.js`, `scripts/revisione.js`, `tests/verifica.js` sono
  **canonici qui**: `../sql` ne riceve copie con `node scripts/sync-kit.js`. Mai modificare le copie in `sql/`.
- Dopo ogni modifica al kit: `node scripts/sync-kit.js`, poi `node scripts/sync-kit.js --check` (esce 0).
- Nuovo modulo: copiare `modello/slide.html` in `modulo-NN-slug/slide.html`; ogni slide ha le note per chi parla.
- Diagrammi E/R solo con il componente `ER` (mai SVG scritto a mano); schemi logici con `Rel`.
- Contrasto: solo token di `style.css`; un colore nuovo si misura prima e il valore va nel commento del token.
- Nessuna soluzione delle sfide in slide, note o pagine pubbliche: stanno in `docente/` (non versionata).
- Nessun riferimento cronologico nei testi ("oggi", "la scorsa lezione"). Italiano, testi con `kb:testi-umani`.
- Nessun secret nel repo. Commit, push e attivazione di Pages li decide la sessione principale.

## Verifica

```
node tests/verifica.js [filtro...]    0 errori richiesti (console, scroll a 1366x768 e 1920x1080,
                                      overflow a 390x844, slide senza note); i link mancanti sono avvisi
node --test tests/er.test.js          modello E/R
```

La modalità revisione (da `file://`) è descritta in `docs/revisione-locale.md`.
