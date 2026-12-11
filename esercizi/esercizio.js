/* ==========================================================================
   esercizio.js — strumenti per le pagine di esercizi svolti e sfide (cartella esercizi/).
   JS puro. Si carica dopo deck.js ed er.js.

   Costruttori (puri: funzionano anche in Node, vedi la verifica nello sviluppo)
     Es.modello({ entita, relazioni, gen, vincoli })   -> parte "concettuale" del formato .schemio.json (PIANO §E.2)
         entita:    [id, NOME, x, y, [attributi], { ext:[id relazioni], lato:'n|e|s|w' }]
         relazioni: [id, NOME, x, y, [attributi], ['entita:min,max', 'entita:min,max/ruolo'], { lato }]
         gen:       [id, padre, [figlie], 't'|'p', 'e'|'s']
         attributo: '*nome' identificatore · 'nome' obbligatorio · 'nome?' (0,1) · 'nome+' (1,N) · 'nome*' (0,N)
                    'indirizzo{via,civico,cap}' composto
     Es.tab(nome, [colonne], { fk, unique, check })    -> tabella di "logico.tabelle" (per il componente Rel)
         colonna: '_nome' parte della chiave primaria · 'nome>TABELLA' chiave esterna (stesso nome nella tabella
                  riferita, oppure 'nome>TABELLA.colonna') · 'nome?' ammette NULL (i suffissi si combinano: '_a>T')
         fk composta: { fk: [[['id_albergo','numero'], 'stanza']] }
   Componenti (richiedono React e deck.js): Es.Meta, Es.Req, Es.Sfida, Es.Naviga
   ========================================================================== */
(function (g) {
  'use strict';

  function attr(prop, s) {
    var r = String(s), id = false, card = '1,1', comp = null, m;
    if (r.charAt(0) === '*') { id = true; r = r.slice(1); }
    if ((m = r.match(/^([^{]+)\{(.+)\}$/))) { r = m[1]; comp = m[2].split(',').map(function (x) { return x.trim(); }); }
    var l = r.charAt(r.length - 1);
    if (l === '?') { card = '0,1'; r = r.slice(0, -1); }
    else if (l === '+') { card = '1,N'; r = r.slice(0, -1); }
    else if (l === '*') { card = '0,N'; r = r.slice(0, -1); }
    var a = { id: prop + '.' + r, nome: r, card: card };
    if (id) a.id_interno = true;
    if (comp) a.componenti = comp.map(function (c) { return { id: a.id + '.' + c, nome: c, card: '1,1' }; });
    return a;
  }

  function modello(spec) {
    var out = { entita: [], relazioni: [], generalizzazioni: [], vincoli: spec.vincoli || [] };
    (spec.entita || []).forEach(function (e) {
      var o = e[5] || {}, attrs = (e[4] || []).map(function (s) { return attr(e[0], s); });
      var ent = { id: e[0], nome: e[1], x: e[2], y: e[3], attributi: attrs };
      var ids = attrs.filter(function (a) { return a.id_interno; }).map(function (a) { return a.id; });
      if (ids.length || (o.ext && o.ext.length)) {
        ent.identificatore = { attributi: ids };
        if (o.ext && o.ext.length) ent.identificatore.esterni = o.ext;
      }
      if (o.lato) ent.lato = o.lato;
      out.entita.push(ent);
    });
    (spec.relazioni || []).forEach(function (r) {
      var o = r[6] || {};
      var rel = { id: r[0], nome: r[1], x: r[2], y: r[3], attributi: (r[4] || []).map(function (s) { return attr(r[0], s); }),
        rami: (r[5] || []).map(function (b) {
          var m = String(b).match(/^([^:]+):(\d),(\d|N)(?:\/(.+))?$/), ramo = { entita: m[1], min: +m[2], max: m[3] === 'N' ? 'N' : +m[3] };
          if (m[4]) ramo.ruolo = m[4];
          return ramo;
        }) };
      if (o.lato) rel.lato = o.lato;
      out.relazioni.push(rel);
    });
    (spec.gen || []).forEach(function (q) {
      out.generalizzazioni.push({ id: q[0], padre: q[1], figlie: q[2], totale: q[3] === 't', esclusiva: q[4] === 'e' });
    });
    return out;
  }

  function tab(nome, cols, opt) {
    opt = opt || {};
    var t = { nome: nome.toLowerCase(), colonne: [], pk: [], unique: opt.unique || [], fk: [], check: opt.check || [] };
    cols.forEach(function (c) {
      var s = String(c), pk = false, nullo = false, rif = null, m;
      if (s.charAt(0) === '_') { pk = true; s = s.slice(1); }
      if ((m = s.match(/^([^>]+)>(.+)$/))) { s = m[1]; rif = m[2]; }
      if (s.charAt(s.length - 1) === '?') { nullo = true; s = s.slice(0, -1); }
      if (rif) {
        var q = rif.split('.');
        t.fk.push({ colonne: [s], tabella: q[0].toLowerCase(), rif: [q[1] || s], onDelete: 'NO ACTION', onUpdate: 'NO ACTION' });
      }
      t.colonne.push({ nome: s, tipo: '', null: nullo });
      if (pk) t.pk.push(s);
    });
    (opt.fk || []).forEach(function (f) {
      t.fk.push({ colonne: f[0], tabella: f[1].toLowerCase(), rif: f[2] || f[0], onDelete: 'NO ACTION', onUpdate: 'NO ACTION' });
    });
    return t;
  }

  var Es = { modello: modello, tab: tab };

  /* ------------------------------------------------------------------ componenti */
  if (g.React && g.UI) {
    var h = g.React.createElement, UI = g.UI;
    var COL_LIV = { 1: 'success', 2: 'success', 3: 'info', 4: 'warn', 5: 'danger' };

    Es.Meta = function (p) {
      return h('div', { className: 'row' },
        h(UI.Chip, { color: COL_LIV[p.livello] || 'info' }, 'Livello ' + p.livello + ' di 5'),
        h(UI.Chip, { color: p.tipo === 'Sfida' ? 'warn' : 'success' }, p.tipo === 'Sfida' ? '◆ Sfida' : '✓ Svolto'),
        p.tempo ? h(UI.Chip, null, 'Tempo: ' + p.tempo) : null,
        (p.temi || []).map(function (t) { return h(UI.Chip, { key: t, color: 'purple' }, t); }));
    };
    Es.Req = function (p) {
      return h(UI.Card, { tone: 'accent' }, h('h3', null, p.titolo || 'Requisiti'), h('div', { className: 'stack' }, p.children),
        p.editor ? h('div', { className: 'row' }, h(UI.ActivityBadge, { href: g.LINK ? g.LINK.schemio.home : '#', label: 'Svolgilo in DBcampus', icon: '✏️' })) : null);
    };
    /* Sfida: nessuna soluzione pubblica. Consegne, suggerimenti di metodo e domande di controllo. */
    Es.Sfida = function (p) {
      return h('div', { className: 'stack-lg' },
        h(UI.Card, { tone: 'info' }, h('h3', null, 'Che cosa consegnare'), h('ol', null, (p.consegne || []).map(function (c, i) { return h('li', { key: i }, c); }))),
        h(UI.Esercizio, { title: 'Suggerimenti di metodo', text: p.intro || 'Prova da solo, poi apri i suggerimenti uno alla volta.', hints: p.hints || [] }),
        h(UI.Card, { tone: 'success' }, h('h3', null, 'Domande di controllo'), h('ul', null, (p.controlli || []).map(function (c, i) { return h('li', { key: i }, c); }))),
        h(UI.Box, { type: 'info', title: 'Soluzione' },
          'Questa è una sfida: la soluzione non è pubblicata. Disegna lo schema con DBcampus, confrontalo con i compagni e chiedi la correzione al docente.'),
        h('div', { className: 'row' },
          h(UI.ActivityBadge, { href: g.LINK ? g.LINK.schemio.home : '#', label: 'Apri DBcampus', icon: '✏️' })));
    };
    Es.Naviga = function (p) {
      var lk = function (href, testo, cl) { return h('a', { className: 'btn ' + (cl || ''), href: href, style: { textDecoration: 'none' } }, testo); };
      return h('div', { className: 'row', style: { marginTop: '1.5rem' } },
        lk('index.html', 'Raccolta di esercizi'),
        p.prec ? lk(p.prec[0], '← ' + p.prec[1]) : null,
        p.succ ? lk(p.succ[0], p.succ[1] + ' →', 'primary') : null);
    };
  }

  g.Es = Es;
  if (typeof module !== 'undefined' && module.exports) module.exports = Es;
})(typeof window !== 'undefined' ? window : globalThis);
