# Basi di dati: teoria e progettazione

Dispensa interattiva per la 5ª ITIS Informatica (seconda prova di Informatica): sistemi informativi, DBMS,
modello E/R, modello relazionale, normalizzazione, algebra relazionale e seconda prova.
Un solo caso di studio, **Suonami**, una piattaforma di streaming musicale.

**Sito:** https://thomascasali.github.io/dispensa-dbms/

## Moduli

| # | Argomento | Cartella |
|---|-----------|----------|
| 1 | Sistemi informativi e dati | `modulo-01-sistemi-informativi` |
| 2 | Il DBMS | `modulo-02-dbms` |
| 3 | Modelli dei dati e transazioni | `modulo-03-modelli-transazioni` |
| 4 | Progettare una base di dati | `modulo-04-metodologia` |
| 5 | Il modello E/R: costrutti base | `modulo-05-er-base` |
| 6 | Il modello E/R: costrutti avanzati | `modulo-06-er-avanzato` |
| 7 | Progettazione concettuale guidata | `modulo-07-progettazione-concettuale` |
| 8 | Il modello relazionale | `modulo-08-modello-relazionale` |
| 9 | Progettazione logica: la ristrutturazione | `modulo-09-ristrutturazione` |
| 10 | Progettazione logica: la traduzione | `modulo-10-traduzione` |
| 11 | Normalizzazione | `modulo-11-normalizzazione` |
| 12 | Algebra relazionale | `modulo-12-algebra-relazionale` |
| 13 | Progettazione fisica | `modulo-13-progettazione-fisica` |
| 14 | Basi di dati nel web e sicurezza | `modulo-14-web-sicurezza` |
| 15 | La seconda prova | `modulo-15-seconda-prova` |

Ogni modulo è `modulo-NN-slug/slide.html`. Quattordici esercizi in `esercizi/` (i primi otto svolti, gli altri sfide),
sei simulazioni di seconda prova in `simulazioni/` (con un indice), un quiz per modulo e una verifica finale in `quiz/`
(`quiz.html?modulo=N` oppure `?modulo=finale`). La parte SQL è nella dispensa gemella
(https://thomascasali.github.io/dispensa-sqlite/); gli schemi si disegnano con DBcampus (https://dbcampus.com).

## Comandi delle slide

Frecce o spazio per avanzare · Home/End · **N** note per il docente · **I** elenco delle slide · **F** schermo intero.

## Per chi sviluppa

Pagine HTML autonome, senza build: React, ReactDOM e Babel arrivano da CDN con versioni fisse.
Le parti in comune stanno in `assets/` (`style.css`, `deck.js`, `er.js`, `link.js`, `caso.js`).

```bash
npm install
npx playwright install chromium
node tests/verifica.js            # console, scroll, overflow, note, link locali
node --test tests/er.test.js      # modello E/R
node scripts/sync-kit.js --check  # le copie in ../sql sono allineate?
node scripts/sync-kit.js          # dopo ogni modifica al kit: copia in ../sql (anche assets/caso.js)
```

`tests/verifica.js` visita ogni slide navigando per hash (`#n`) e consuma i passi interni di ogni slide; 0 errori richiesti,
solo i link a siti esterni (DBcampus) possono dare avvisi. Gli schemi dei casi di studio stanno in `../docs/caso-studio/`:
dopo averli cambiati si rigenera `assets/caso.js` con `node tests/er.test.js --aggiorna-fisico` e `--genera-caso`.

Il modello di modulo è `modello/slide.html`. Specifiche in [DESIGN.md](DESIGN.md) e [CONVENZIONI.md](CONVENZIONI.md).
Per correggere i testi dalle slide aperte in locale: [docs/revisione-locale.md](docs/revisione-locale.md).
Le soluzioni delle sfide stanno in `docente/`, una cartella esclusa dal repository.
