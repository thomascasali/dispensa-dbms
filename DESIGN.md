# Dispensa DBMS — specifica di design

Destinatari: studenti di quinta ITIS Informatica (seconda prova di Informatica) e il docente, che proietta
le slide sulla LIM e le pubblica su GitHub Pages. Prodotto autosufficiente, nessun riferimento cronologico
("oggi", "la scorsa lezione"). Lingua: italiano. Piano di riferimento: `../docs/PIANO.md`.

## Stack

- HTML autonomi, zero build. React 18.3.1 + ReactDOM 18.3.1 + @babel/standalone 7.26.4 da jsDelivr con
  versioni fisse (mai `latest`, mai unpkg).
- Google Fonts: Fraunces (titoli), Public Sans (testo), IBM Plex Mono (codice).
- Deve funzionare anche aperto da `file://`: niente `<script type="text/babel" src=...>` (Babel scarica via XHR).
  I file condivisi sono **JS puro** (niente JSX) o CSS; il JSX sta solo negli script inline delle pagine.
- Verifica con Node + Playwright (`tests/verifica.js`); test del modello E/R con `node --test`.

## Tema e contrasto

- Tema unico scuro caldo: `--bg #15120f`, `--bg-card #1e1a15`, `--bg-light #29231d`, testo `--text #f4eee3`,
  `--text-dim`, `--text-muted`, accent ambra `--accent #d9a441`, varianti `-t` per il testo colorato.
- Token E/R (solo combinazioni di token esistenti): `--er-entita` (info-t, blu DBcampus #8db8ff), `--er-relazione` (accent),
  `--er-attributo` (text-dim), `--er-id` (text), `--er-gen` (purple-t), riempimento `--er-fill` (bg-card),
  testo `--er-text`. Contrasti misurati su `--bg-card`: 8.60, 7.69, 10.46, 14.98, 7.89 (tutti sopra 4.5:1).
- Regole (da `UI-CONTRAST-ACCESSIBILITY.md`, vincolanti): testo ≥ 4.5:1 sullo sfondo reale; testo grande e
  linee informative ≥ 3:1; mai bianco su colori medio-chiari (`--on-accent` sui riempimenti); chip "testo su
  tinta" con la variante `-t`; target di tocco ≥ 44 px; bottoni con padding orizzontale ≥ 16 px e `flex-wrap`;
  il tipo di un box si legge anche dal simbolo, non solo dal colore. Ogni colore nuovo si misura prima
  (formula WCAG) e il valore misurato va nel commento del token.
- Responsive: nessuna slide con scroll a 1366x768 e 1920x1080; nessun overflow orizzontale a 390x844.
  Se non ci sta, si divide la slide. Il guscio riduce da solo il font della radice (min 12.5 px).
- Diagrammi E/R su smartphone: l'SVG scala con `viewBox`; sotto 600 px compare "Ingrandisci" (in `er.js`).

## File canonici (`assets/`, `scripts/`, `tests/`)

| File | Contenuto |
|---|---|
| `assets/style.css` | token, tipografia, layout slide, componenti CSS. Canonico per entrambe le dispense |
| `assets/print.css` | tema chiaro per pagine stampabili (dispensa, schede) |
| `assets/deck.js` | guscio delle slide (`Deck.mount`) e componenti `window.UI` |
| `assets/brand/*` | marchio DBcampus (mark, logo, favicon, og-image) da `docs/brand/definitivo/`; link.js ne inietta favicon e meta, deck.js e le home mostrano «parte di DBcampus» |
| `assets/link.js` | `window.LINK`: tabella dei link tra dbms, sql e DBcampus (un URL si cambia qui e solo qui) |
| `assets/er.js` | componenti `ER`, `Rel`, `ER.valida` (pacchetto P1) |
| `assets/caso.js` | `window.CASO = { suonami, biblioteca, torneo }` generato dai `.schemio.json` (P1) |
| `scripts/revisione.js` | modalità revisione (solo `file://`), copia della skill `educational-presentation` |
| `scripts/sync-kit.js` | copia i file canonici in `../sql`; `--check` confronta soltanto |
| `tests/verifica.js` | Playwright: console, scroll, overflow, note, link locali |

`sql/` riceve copie di style.css, print.css, deck.js, er.js, link.js, revisione.js, verifica.js:
si modificano qui e si lancia `node scripts/sync-kit.js`.

## Guscio delle slide

- Tasti: frecce e spazio, Home/End, **N** note, **I** elenco, **F** schermo intero; swipe su touch; hash `#n`
  (1-based) nell'URL con `replaceState`.
- Intestazione "Modulo N — nome · sezione", contatore `N / tot`, link all'indice, barra di avanzamento.
- Ultima slide di ogni modulo: riepilogo con link al quiz del modulo, alla parte corrispondente dell'altra
  dispensa e al modulo successivo.
- Note per chi parla su ogni slide (pubbliche: nessuna soluzione delle sfide).
- Opzioni di `Deck.mount`: `modulo`, `nome`, `sottotitolo`, `indice`, `corso` (`dbms`|`sql`), `prefisso`
  del localStorage (default `corso + ':'`).
- DOM per la modalità revisione: sezione `slide slide-content slide-enter`, contatore `count counter`,
  note in `aside.notes-panel` con un `<p>` per paragrafo.

## Struttura cartelle

```
index.html                        indice: moduli, esercizi, simulazioni, quiz, link a SQL e DBcampus
assets/  scripts/  tests/  docs/  vedi sopra
modello/slide.html                modello di modulo e vetrina dei componenti (non pubblicato nell'indice)
modulo-NN-slug/slide.html         un modulo per cartella (NN a due cifre)
esercizi/NN-nome.html             esercizi svolti a passi (pagina singola, UI.render)
simulazioni/AAAA-nome.html        simulazioni da tracce ministeriali
quiz/quiz.html  quiz/domande.js   quiz per modulo (?modulo=N) e verifica finale
docente/                          PRIVATO (.gitignore): soluzioni delle sfide non svolte
```

## Deploy

GitHub Pages con workflow (`.github/workflows/deploy.yml`): checkout, configure-pages, upload-pages-artifact
con `path: .`, deploy-pages. Nessuna build. Commit, push e attivazione di Pages li decide la sessione principale.
