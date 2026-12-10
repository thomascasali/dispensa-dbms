/* ==========================================================================
   sim.js — pagina di una simulazione di seconda prova (JS puro, niente JSX).

   Ogni pagina simulazioni/AAAA-nome.html carica, nell'ordine:
     ../assets/link.js, ../assets/deck.js, ../assets/er.js, sim.js,
     dati/AAAA-nome.js      (scritto a mano: traccia, analisi, E/R, DDL, query)
     dati/AAAA-nome.gen.js  (generato: schema logico ricavato dal DDL e risultati delle query sui dati di prova)
   e poi chiama  SIM.pagina('AAAA-nome').

   Il file .gen.js lo scrive lo script di verifica del docente (vedi ../docs/DECISIONI.md): esegue DDL, dati e
   query su SQLite (sql.js) e ricava lo schema logico da PRAGMA table_info / foreign_key_list, così schema
   logico, DDL e risultati non possono divergere.

   Formato di dati/AAAA-nome.js:  SIM.aggiungi({ slug, anno, sessione, codice, disciplina, titolo, fonte, copia,
     sintesi[], richieste[], analisi[{titolo, testo}], ipotesi[], er:{model, steps, caption}, vincoli[],
     ristrutturazione[], ddl, mysql, dati, query[{id, testo, sql, spiegazione, mysql}], web[], php,
     secondaParte[{n, testo, cenno}], sfide[] })
   Nei testi, `...` diventa codice.
   ========================================================================== */
(function () {
  'use strict';
  var G = window;
  var R = G.React, h = R.createElement, useState = R.useState;
  var REG = {}, GEN = {};
  var ORDINE = ['2015-eventi-live', '2017-car-pooling', '2019-punti-interesse', '2023-giochi-educativi', '2025-fake-news', '2025-basket'];

  function aggiungi(s) { REG[s.slug] = s; }
  function generato(slug, g) { GEN[slug] = g; }

  // testo con `codice` -> <code>
  function T(s) {
    var parti = String(s).split('`');
    return parti.map(function (p, i) { return i % 2 ? h('code', { key: i, className: 'mono' }, p) : p; });
  }
  function P(s, k) { return h('p', { key: k }, T(s)); }

  function Sezione(p) {
    return h('section', { id: p.id, className: 'sim-sez', 'aria-labelledby': 'h-' + p.id },
      h('h2', { id: 'h-' + p.id }, h('span', { className: 'sim-n' }, p.n + '.'), ' ', p.titolo),
      p.children);
  }

  // due o più schede (es. SQLite / MySQL)
  function Schede(p) {
    var st = useState(0), i = st[0], setI = st[1];
    return h('div', { className: 'stack' },
      h('div', { className: 'row', role: 'tablist', 'aria-label': p.label || 'Versioni' }, p.voci.map(function (v, k) {
        return h(UI.Btn, { key: k, small: true, variant: k === i ? 'primary' : 'ghost', role: 'tab', 'aria-selected': k === i, onClick: function () { setI(k); } }, v.titolo);
      })),
      p.voci[i].contenuto);
  }

  function Apribile(p) {
    var st = useState(!!p.aperto), on = st[0], setOn = st[1];
    return h('div', { className: 'stack' },
      h('div', null, h(UI.Btn, { small: true, variant: 'ghost', 'aria-expanded': on, onClick: function () { setOn(!on); } }, (on ? 'Nascondi ' : 'Mostra ') + p.etichetta)),
      on ? p.children : null);
  }

  function Risultato(p) {
    var r = p.r;
    if (!r) return null;
    if (!r.righe.length) return h('p', { className: 'small muted' }, 'Sui dati di prova la query non restituisce righe.');
    var max = 8, righe = r.righe.slice(0, max);
    return h('div', { className: 'stack' },
      h(UI.DataTable, { caption: 'Risultato sui dati di prova', columns: r.colonne, rows: righe }),
      r.righe.length > max ? h('p', { className: 'xs muted' }, 'Prime ' + max + ' righe di ' + r.righe.length + '.') : null);
  }

  function Query(p) {
    var q = p.q, r = p.r;
    return h(UI.Card, { tone: 'info' },
      h('div', { className: 'stack' },
        h('h3', null, 'Query ' + q.id),
        h('p', { className: 'sim-consegna' }, T(q.testo)),
        h(UI.Code, { code: q.sql, lang: 'sql', title: 'SQLite', keys: false }),
        q.spiegazione ? h('div', { className: 'stack' }, [].concat(q.spiegazione).map(P)) : null,
        q.mysql ? h(UI.Box, { type: 'info', title: 'In MySQL' }, T(q.mysql)) : null,
        q.dipendeDaOggi ? h('p', { className: 'xs muted' }, 'La query usa la data corrente: il risultato sui dati di prova cambia con il passare del tempo.') : null,
        h(Risultato, { r: r })));
  }

  function Pagina(p) {
    var s = REG[p.slug], g = GEN[p.slug] || { logico: [], risultati: {} };
    var i = ORDINE.indexOf(p.slug), prec = ORDINE[i - 1], succ = ORDINE[i + 1];
    var sezioni = [
      ['traccia', 'La traccia in breve'], ['analisi', 'Analisi guidata'], ['ipotesi', 'Ipotesi aggiuntive'],
      ['er', 'Schema concettuale'], ['logico', 'Schema logico'], ['ddl', 'Definizione delle tabelle (DDL)'],
      ['query', 'Le interrogazioni'], ['web', 'La parte web'], ['seconda', 'Seconda parte'], ['sfide', 'Prova tu']
    ];
    var n = 0;
    function num() { n += 1; return n; }
    return h(UI.Pagina, { titolo: 'Simulazione ' + s.anno + ' · ' + s.titolo, indietro: 'index.html', indietroEtichetta: 'Simulazioni', largo: true },
      h('div', { className: 'stack' },
        h('div', { className: 'row' },
          h(UI.Chip, null, s.anno + ', sessione ' + s.sessione),
          s.codice ? h(UI.Chip, { color: 'info' }, 'codice ' + s.codice) : null,
          h(UI.Chip, { color: 'purple' }, s.disciplina)),
        h('nav', { className: 'sim-toc', 'aria-label': 'Sezioni della simulazione' },
          sezioni.map(function (x, k) { return h('a', { key: k, href: '#' + x[0] }, (k + 1) + '. ' + x[1]); }))),

      h(Sezione, { id: 'traccia', n: num(), titolo: 'La traccia in breve' },
        h('div', { className: 'stack' },
          h(UI.Traccia, { year: s.anno, code: s.codice, title: s.titolo, excerpt: s.sintesi, href: s.fonte }),
          h('p', { className: 'xs muted' }, 'Sintesi scritta per la dispensa: il testo integrale è nel PDF ufficiale del Ministero.' + (s.copia ? ' ' : ''),
            s.copia ? h('a', { href: s.copia, rel: 'noopener', target: '_blank' }, 'Copia scolastica del testo') : null),
          h(UI.Box, { type: 'tip', title: 'Che cosa chiede la prima parte' }, h('ul', null, s.richieste.map(function (r, k) { return h('li', { key: k }, T(r)); }))),
          h('div', { className: 'row' }, h(UI.ActivityBadge, { href: G.LINK ? G.LINK.schemio.home : '#', label: 'Svolgilo in DBcampus', icon: '✏️' })))),

      h(Sezione, { id: 'analisi', n: num(), titolo: 'Analisi guidata' },
        h(UI.Steps, { mode: 'cumulative', keys: false, steps: s.analisi.map(function (a) {
          return { title: a.titolo, content: h('div', { className: 'stack' }, [].concat(a.testo).map(P)) };
        }) })),

      h(Sezione, { id: 'ipotesi', n: num(), titolo: 'Ipotesi aggiuntive' },
        h('p', null, 'Quello che la traccia non dice va deciso e scritto prima dello schema. Ogni ipotesi qui sotto si ritrova in una scelta dello schema.'),
        h('ol', { className: 'sim-ipotesi' }, s.ipotesi.map(function (x, k) { return h('li', { key: k }, T(x)); }))),

      h(Sezione, { id: 'er', n: num(), titolo: 'Schema concettuale' },
        h('div', { className: 'stack' },
          h('p', { className: 'small muted' }, 'Lo schema si costruisce a passi: usa «Avanti» sotto il diagramma, oppure «Ingrandisci» per vederlo intero.'),
          h(UI.ER, { model: s.er.model, steps: s.er.steps, caption: s.er.caption }),
          h(UI.Box, { type: 'warn', title: 'Vincoli che lo schema non esprime' }, h('ul', null, s.vincoli.map(function (x, k) { return h('li', { key: k }, T(x)); }))))),

      h(Sezione, { id: 'logico', n: num(), titolo: 'Schema logico' },
        h('div', { className: 'stack' },
          h('ul', null, s.ristrutturazione.map(function (x, k) { return h('li', { key: k }, T(x)); })),
          h(UI.Rel, { tables: g.logico, caption: 'Chiave primaria sottolineata, chiave esterna in corsivo, freccia verso la tabella riferita.' }))),

      h(Sezione, { id: 'ddl', n: num(), titolo: 'Definizione delle tabelle (DDL)' },
        h('div', { className: 'stack' },
          h(Schede, { label: 'Dialetto SQL', voci: [
            { titolo: 'SQLite', contenuto: h(UI.Code, { code: s.ddl, lang: 'sql', title: s.slug + '-sqlite.sql', keys: false }) },
            { titolo: 'MySQL 8', contenuto: h(UI.Code, { code: s.mysql, lang: 'sql', title: s.slug + '-mysql.sql', keys: false }) }
          ] }),
          h(Apribile, { etichetta: 'i dati di prova (inventati)' },
            h(UI.Code, { code: s.dati, lang: 'sql', title: 'dati di prova, validi per i due dialetti', keys: false })),
          h('p', { className: 'small muted' }, 'Per provare tutto: copia DDL e dati nel ', h('a', { href: G.LINK ? G.LINK.sql.laboratorio : '#', rel: 'noopener', target: '_blank' }, 'laboratorio della dispensa SQL'), ' oppure in DB Browser for SQLite.'))),

      h(Sezione, { id: 'query', n: num(), titolo: 'Le interrogazioni' },
        h('div', { className: 'stack' }, s.query.map(function (q, k) { return h(Query, { key: k, q: q, r: g.risultati[q.id] }); }))),

      h(Sezione, { id: 'web', n: num(), titolo: 'La parte web' },
        h('div', { className: 'stack' },
          h('ul', null, s.web.map(function (x, k) { return h('li', { key: k }, T(x)); })),
          s.client ? h(UI.Code, { code: s.client.code, lang: s.client.lang, title: s.client.titolo, keys: false }) : null,
          s.php ? h(UI.Code, { code: s.php, lang: 'php', title: 'Un segmento di codice lato server (PHP + PDO)', keys: false }) : null)),

      h(Sezione, { id: 'seconda', n: num(), titolo: 'Seconda parte' },
        h('div', { className: 'stack' },
          h('p', null, 'Se ne svolgono due su quattro. In sintesi, con un cenno di soluzione:'),
          s.secondaParte.map(function (x, k) {
            return h('div', { key: k, className: 'sim-quesito' }, h('p', null, h('strong', null, 'Quesito ' + x.n + '. '), T(x.testo)), x.cenno ? h('p', { className: 'small' }, T(x.cenno)) : null);
          }))),

      h(Sezione, { id: 'sfide', n: num(), titolo: 'Prova tu' },
        h('div', { className: 'stack' },
          h('p', null, 'Esercizi senza soluzione pubblica, sullo stesso schema e sugli stessi dati di prova.'),
          h('ol', null, s.sfide.map(function (x, k) { return h('li', { key: k }, T(x)); })))),

      h('nav', { className: 'sim-nav', 'aria-label': 'Altre simulazioni' },
        prec ? h(UI.ActivityBadge, { href: prec + '.html', stesso: true, label: 'Simulazione precedente: ' + REG_TITOLI[prec], icon: '←' }) : null,
        h(UI.ActivityBadge, { href: '../modulo-15-seconda-prova/slide.html', stesso: true, label: 'Modulo 15: la seconda prova', icon: '→' }),
        succ ? h(UI.ActivityBadge, { href: succ + '.html', stesso: true, label: 'Simulazione successiva: ' + REG_TITOLI[succ], icon: '→' }) : null));
  }

  var REG_TITOLI = {
    '2015-eventi-live': '2015, eventi dal vivo', '2017-car-pooling': '2017, car pooling',
    '2019-punti-interesse': '2019, punti di interesse', '2023-giochi-educativi': '2023, giochi educativi',
    '2025-fake-news': '2025, fake news', '2025-basket': '2025, basket'
  };

  // che cosa allena ogni simulazione (per l'indice)
  var TEMI = {
    '2015-eventi-live': ['N:N con attributi', 'NOT EXISTS', 'massimo di un conteggio'],
    '2017-car-pooling': ['generalizzazione totale', 'identificatore esterno', 'feedback in due direzioni'],
    '2019-punti-interesse': ['vincoli su più colonne', 'tariffe e lingue', 'solo parte dati'],
    '2023-giochi-educativi': ['relazione ternaria', 'trigger', 'RANK() e UPSERT'],
    '2025-fake-news': ['due fasi di etichettatura', 'dato derivato in una vista', 'LEFT JOIN con filtri nell\'ON'],
    '2025-basket': ['due relazioni tra le stesse entità', 'LIMIT in una sottoquery', 'HAVING']
  };

  var BREVE = {
    '2015-eventi-live': 'Una community web raccoglie eventi dal vivo, artisti e commenti degli iscritti.',
    '2017-car-pooling': 'Autisti e passeggeri, viaggi, prenotazioni e feedback reciproci.',
    '2019-punti-interesse': 'Contenuti multimediali in più lingue e biglietti per i monumenti di una città d\'arte.',
    '2023-giochi-educativi': 'Docenti, classi e videogiochi didattici con le monete raccolte dagli studenti.',
    '2025-fake-news': 'Esperti junior e senior etichettano un grande dataset di news.',
    '2025-basket': 'Un software registra le azioni di gioco delle partite di serie A.'
  };

  function Indice() {
    return h(UI.Pagina, { titolo: 'Simulazioni di seconda prova', indietro: '../index.html', indietroEtichetta: 'Dispensa', largo: true },
      h('div', { className: 'stack' },
        h('p', null, 'Sei tracce ministeriali: la prima parte è svolta per intero (sintesi della traccia, analisi, ipotesi, schema E/R, schema logico, DDL, query provate su dati inventati, parte web), la seconda parte ha una traccia di soluzione. In fondo a ogni pagina ci sono tre esercizi senza soluzione.'),
        h(UI.Box, { type: 'tip', title: 'Come usarle' },
          h('ol', null,
            h('li', null, 'Leggi la sintesi e il PDF ufficiale, poi chiudi la pagina.'),
            h('li', null, 'Su carta, in un tempo fissato: ipotesi, E/R, logico e le quattro query.'),
            h('li', null, 'Solo dopo confronta con la soluzione: le differenze nelle ipotesi sono normali, quelle nei vincoli no.'))),
        h('div', { className: 'sim-griglia' }, ORDINE.map(function (slug) {
          var s = REG[slug];
          if (!s) return null;
          return h('a', { key: slug, className: 'sim-scheda', href: slug + '.html' },
            h('div', { className: 'row' },
              h(UI.Chip, null, s.anno + ', ' + s.sessione),
              s.codice ? h(UI.Chip, { color: 'info' }, s.codice) : null),
            h('h3', null, s.titolo),
            h('p', { className: 'small' }, BREVE[slug] || ''),
            h('ul', { className: 'sim-temi' }, (TEMI[slug] || []).map(function (t, k) { return h('li', { key: k }, t); })));
        })),
        h('nav', { className: 'sim-nav', 'aria-label': 'Collegamenti' },
          h(UI.ActivityBadge, { href: '../modulo-15-seconda-prova/slide.html', stesso: true, label: 'Modulo 15: la seconda prova', icon: '→' }))));
  }

  var CSS = [
    '.sim-griglia{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr));gap:1rem}',
    '.sim-scheda{display:flex;flex-direction:column;gap:.5rem;padding:1rem 1.1rem;border:1px solid var(--border);border-radius:12px;background:var(--bg-card);color:var(--text);text-decoration:none}',
    '.sim-scheda:hover,.sim-scheda:focus-visible{border-color:var(--accent)}',
    '.sim-scheda h3{margin:0}',
    '.sim-scheda p{color:var(--text-dim);margin:0}',
    '.sim-temi{margin:0;padding-left:1.1em;font-size:var(--fs-sm);color:var(--text-dim)}',
    '.sim-sez{scroll-margin-top:64px}',
    '.sim-sez h2{display:flex;gap:.4em;align-items:baseline}',
    '.sim-n{color:var(--text-muted);font-family:var(--f-mono);font-size:.8em}',
    '.sim-toc{display:flex;flex-wrap:wrap;gap:.3rem .9rem;font-size:var(--fs-sm)}',
    '.sim-toc a{color:var(--text-dim);min-height:44px;display:inline-flex;align-items:center}',
    '.sim-toc a:hover{color:var(--text)}',
    '.sim-ipotesi li{margin:.35em 0}',
    '.sim-consegna{color:var(--text)!important}',
    '.sim-quesito{border-left:3px solid var(--border);padding-left:.8rem}',
    '.sim-nav{display:flex;flex-wrap:wrap;gap:.8rem;margin-top:2rem;padding-top:1rem;border-top:1px solid var(--border)}',
    '.page code.mono{font-size:.92em;color:var(--text);background:var(--bg-light);padding:0 .25em;border-radius:4px;overflow-wrap:anywhere}'
  ].join('\n');
  function stile() { var el = document.createElement('style'); el.setAttribute('data-sim', '1'); el.textContent = CSS; document.head.appendChild(el); }

  G.SIM = {
    aggiungi: aggiungi, generato: generato, ordine: ORDINE, titoli: REG_TITOLI, registro: REG,
    pagina: function (slug) {
      if (G.Deck && G.Deck.imposta) G.Deck.imposta({ corso: 'dbms' });
      stile();
      document.title = 'Simulazione ' + slug + ' · Dispensa DBMS';
      UI.render(h(Pagina, { slug: slug }));
    },
    indice: function () {
      if (G.Deck && G.Deck.imposta) G.Deck.imposta({ corso: 'dbms' });
      stile();
      UI.render(h(Indice));
    }
  };
})();
