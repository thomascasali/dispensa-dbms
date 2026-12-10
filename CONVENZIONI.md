# Convenzioni di sviluppo (vincolanti)

Modello da copiare: `modello/slide.html` (vetrina di tutti i componenti). Specifica: `DESIGN.md`.
Piano e indice dei moduli: `../docs/PIANO.md` (§C).

## Pagine

- Head: copiare quello di `modello/slide.html` (font, riga della modalità revisione, `../assets/style.css`,
  React/ReactDOM 18.3.1, Babel 7.26.4 da jsDelivr (ogni tag con `integrity` sha384 e `crossorigin="anonymous"`, copiati da `modello/slide.html`; se cambia una versione si ricalcolano gli hash sul file di jsDelivr), poi `../assets/link.js` e `../assets/deck.js` come script
  normali; `er.js` e `caso.js` solo se il modulo disegna diagrammi E/R). Script inline `type="text/babel"` con JSX.
- Favicon, apple-touch-icon e meta `og:*` non si scrivono: li inietta `assets/link.js` (marchio in `assets/brand/`, sincronizzato).
- Riga di revisione, subito dopo il titolo:
  `<script>(function(){if(location.protocol!=='file:')return;var s=document.createElement('script');s.src='../scripts/revisione.js';document.head.appendChild(s);})();</script>`
- `Deck.mount(slides, {modulo, nome, sottotitolo, indice, corso, prefisso})`. Slide = `{sezione, titolo,
  contenuto: () => <jsx/>, note: stringa|array, copertina?, senzaTitolo?}`. `contenuto` è montato come
  componente (hook nei figli). Le note sono obbligatorie su ogni slide (`verifica.js` lo controlla).
- Il font radice si riduce da solo se la slide non entra: tenere slide leggere; `verifica.js` segnala lo scroll.
- Tasti: frecce/spazio, Home/End, N note, I elenco, F schermo intero; hash `#n` (1-based).
- Pagine singole (esercizi, simulazioni): `UI.Pagina{titolo, indietro, indietroEtichetta, largo}` + `UI.render(<App/>)`;
  prima di `UI.salva` chiamare `Deck.imposta({corso: 'dbms'})` se la pagina non usa `Deck.mount`.
- Stampabili: `assets/print.css` (tema chiaro).

## window.UI (props in inglese, testi in italiano)

Ereditati: Box{type: info|warn|danger|tip|success, title} · Glow · Chip{color} · Grid{cols, gap, stretch, keep2}
(una colonna sotto 900 px) · Card{tone, light} · Btn{variant: primary|info|success|danger|ghost, small} ·
Field{label, htmlFor} · Table{head, rows, mono, center, hlRow} · Flow{steps:[{icon,label,sub,color}]} ·
CompareTwo{left, right} · ActivityBadge{href, label, icon, stesso} · Kbd ·
Steps{steps:[{title, content}], mode: single|cumulative, start, keys} ·
Code{code, lang: sql|php, title, reveal, explain (array per riga, 0-based), highlight, keys} ·
UI.salva(k, v) / UI.carica(k, def) (localStorage sicuro, prefisso del corso) · Deck.usaPassi({avanti, indietro}).

Nuovi (deck.js):
- Quiz{question, options[], correct, explanation} — domanda di comprensione con feedback immediato.
- CommandBox{cmd, label, kind: code|text} — riquadro con tasto Copia: un comando per riquadro.
- Esercizio{title, text, hints[], solution, steps[]} — solo per esercizi *svolti*; le sfide non hanno soluzione pubblica.
- DataTable{columns[], rows[][], caption, highlightRows[], highlightCols[], pk[], fk[], nullAs} — istanza di
  relazione: PK sottolineata, FK in corsivo, NULL in riquadro tratteggiato, `''` per la stringa vuota.
  `pk`, `fk`, `highlightCols` accettano nomi di colonna o indici.
- Dict{rows:[{name, type, description, constraints}]} — dizionario dei dati.
- FD{left[], right[], note} — dipendenza funzionale `A, B → C`.
- Algebra{expr, result (props di DataTable), sql} — espressione (σ π ⋈ ∪ − ρ in Unicode), risultato, SQL a scomparsa.
- Traccia{year, code, title, excerpt, href} — estratto di traccia ministeriale con link al PDF.

In `er.js`: ER{model, view, highlight, steps, showCardinality, showAttributes, height, caption}, Rel{tables, highlight, arrows},
ER.valida(model). **Vietato disegnare diagrammi E/R a mano in SVG inline**: si usa sempre `ER`.
In `sqlrunner.js` (solo sql/): SqlRunner, SchemaPanel, MySQLDiff, SqlExercise.

Classi CSS: .stack .stack-lg .row .row-between .grow .card .sim/.sim-title .out .input .feedback.ok|ko .mono .hl
.muted .small .xs .lead .t-info|success|danger|warn|purple .hide-mobile .scrollx.
Testo colorato: usare le varianti `-t`, non `--danger` puro.

## Link tra le parti

`assets/link.js` espone `LINK.sql.modulo('S04')`, `LINK.sql.laboratorio`, `LINK.dbms.modulo(8)`, `LINK.schemio.suonami`.
Nelle pagine statiche: `<a data-link="sql.modulo:S04">`. Dentro lo stesso sito si usano percorsi relativi.
Mai URL scritti a mano per un altro sito: si aggiungono a `link.js`.

## Esercizi svolti e sfide

Un esercizio *svolto* (anche guidato, a passi) mostra la soluzione in slide: è ammesso, si chiama "Esercizio svolto" e usa `Esercizio`.
Una *sfida* non ha mai la soluzione in slide, note, pagine pubbliche o codice servito: la soluzione sta in `docente/` (non versionata).
In caso di dubbio, se la soluzione è visibile al pubblico l'esercizio è svolto e va chiamato così.

## Regole di contenuto

Italiano corretto con accenti · testi passati con la skill `kb:testi-umani` · nessun riferimento cronologico ·
esempi e numeri verificati sui dati di Suonami (`../docs/caso-studio/`) · nessuna soluzione delle sfide in
slide, note o pagine pubbliche (soluzioni solo in `docente/`, esclusa da git) · note per chi parla su ogni slide ·
notazione E/R del §C.0 del piano · `node tests/verifica.js` a 0 errori.

## Comandi

```
npm install && npx playwright install chromium
node tests/verifica.js                     tutte le pagine
node tests/verifica.js modello index       solo i percorsi che contengono questi testi
node scripts/sync-kit.js                   copia il kit in ../sql
node scripts/sync-kit.js --check           controlla che le copie siano allineate
```
