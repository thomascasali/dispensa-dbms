// Test del modello E/R e del formato .schemio.json.
//   node --test tests/er.test.js                 esegue i test
//   node tests/er.test.js --genera-caso          riscrive assets/caso.js dai tre JSON di docs/caso-studio/
//   node tests/er.test.js --aggiorna-fisico      copia in fisico.{sqlite,mysql,dati} dei tre JSON i file .sql di docs/caso-studio/
const fs = require('fs'), path = require('path');
const ER = require('../assets/er.js');

const RADICE = path.resolve(__dirname, '..');
const CASO_DIR = path.resolve(RADICE, '..', 'docs', 'caso-studio');
const NOMI = ['suonami', 'biblioteca', 'torneo'];
const file = (n) => path.join(CASO_DIR, n + '.schemio.json');
const leggi = (n) => JSON.parse(fs.readFileSync(file(n), 'utf8'));

// caso.js: concettuale + logico (senza il "fisico", che è grosso e serve solo al laboratorio SQL)
function contenutoCaso() {
  const o = {};
  NOMI.forEach((n) => { const j = leggi(n); delete j.fisico; o[n] = j; });
  return '/* Generato da tests/er.test.js --genera-caso a partire da docs/caso-studio/*.schemio.json. Non modificare a mano.\n' +
    '   window.CASO = { suonami, biblioteca, torneo }: ognuno nel formato §E.2 (concettuale + logico). */\n' +
    'window.CASO = ' + JSON.stringify(o, null, 1) + ';\n';
}

if (process.argv.includes('--genera-caso')) {
  fs.writeFileSync(path.join(RADICE, 'assets', 'caso.js'), contenutoCaso());
  console.log('Scritto assets/caso.js');
  process.exit(0);
}
if (process.argv.includes('--aggiorna-fisico')) {
  NOMI.forEach((n) => {
    const j = leggi(n), rd = (f) => (fs.existsSync(path.join(CASO_DIR, f)) ? fs.readFileSync(path.join(CASO_DIR, f), 'utf8') : null);
    const f = { sqlite: rd(n + '-sqlite.sql'), mysql: rd(n + '-mysql.sql'), dati: rd(n === 'suonami' ? 'dati.sql' : n + '-dati.sql') };
    j.fisico = {};
    Object.keys(f).forEach((k) => { if (f[k] !== null) j.fisico[k] = f[k]; });
    fs.writeFileSync(file(n), JSON.stringify(j, null, 2) + '\n');
    console.log(n + ': fisico = ' + Object.keys(j.fisico).join(', '));
  });
  process.exit(0);
}

const test = require('node:test'), assert = require('node:assert/strict');

// modelli della vetrina (JSON incorporato in tests/er-vetrina.html)
function modelliVetrina() {
  const html = fs.readFileSync(path.join(__dirname, 'er-vetrina.html'), 'utf8');
  const m = /<script type="application\/json" id="modelli">([\s\S]*?)<\/script>/.exec(html);
  assert.ok(m, 'er-vetrina.html: blocco JSON "modelli" non trovato');
  return JSON.parse(m[1]);
}

NOMI.forEach((n) => {
  test('progetto ' + n + ': formato e modello concettuale', () => {
    const j = leggi(n);
    assert.equal(j.formato, 'schemio'); assert.equal(j.versione, 1);
    assert.ok(j.nome && j.concettuale && j.logico);
    assert.deepEqual(ER.valida(j.concettuale), []);
    (j.concettuale.relazioni || []).forEach((r) => assert.ok(r.rami.length >= 2, 'relazione ' + r.id + ' con meno di 2 rami'));
  });
  test('progetto ' + n + ': nessuna sovrapposizione di figure, etichette e linee', () => {
    const L = ER.layout(leggi(n).concettuale);
    assert.deepEqual(L.avvisi, []);
    assert.deepEqual(ER.collisioni(L), []);
  });
  test('progetto ' + n + ': schema logico coerente', () => {
    const t = leggi(n).logico.tabelle, per = {};
    t.forEach((x) => { per[x.nome] = x; });
    t.forEach((x) => {
      const cols = x.colonne.map((c) => c.nome);
      assert.ok(x.pk.length, x.nome + ': senza chiave primaria');
      x.pk.forEach((c) => assert.ok(cols.includes(c), x.nome + ': pk ' + c + ' inesistente'));
      x.pk.forEach((c) => assert.equal(x.colonne.find((k) => k.nome === c).null, false, x.nome + '.' + c + ': pk con NULL'));
      (x.unique || []).forEach((u) => u.forEach((c) => assert.ok(cols.includes(c), x.nome + ': unique ' + c)));
      x.fk.forEach((f) => {
        assert.ok(per[f.tabella], x.nome + ': fk verso tabella inesistente ' + f.tabella);
        assert.equal(f.colonne.length, f.rif.length);
        f.colonne.forEach((c) => assert.ok(cols.includes(c), x.nome + ': fk su colonna inesistente ' + c));
        f.rif.forEach((c) => assert.ok(per[f.tabella].colonne.some((k) => k.nome === c), x.nome + ': fk verso colonna inesistente ' + f.tabella + '.' + c));
      });
    });
  });
});

test('suonami: numeri attesi dal piano (§B)', () => {
  const m = leggi('suonami').concettuale;
  assert.equal(m.entita.length, 8); assert.equal(m.relazioni.length, 9); assert.equal(m.generalizzazioni.length, 1);
  assert.equal(leggi('suonami').logico.tabelle.length, 13);
  const g = m.generalizzazioni[0]; assert.ok(g.totale && g.esclusiva);
  assert.deepEqual(m.entita.find((e) => e.id === 'brano').identificatore.attributi, ['brano.id_brano']);
  assert.ok(!m.entita.find((e) => e.id === 'brano').identificatore.esterni);
  assert.deepEqual(m.relazioni.find((r) => r.id === 'comprende').rami.map((b) => b.max), ['N', 'N']);
  const segue = m.relazioni.find((r) => r.id === 'segue'); assert.deepEqual(segue.rami.map((b) => b.ruolo), ['seguace', 'seguito']);
  assert.equal(m.vincoli.length, 7);
});

test('suonami: il logico ha le stesse tabelle del DDL SQLite', () => {
  const ddl = fs.readFileSync(path.join(CASO_DIR, 'suonami-sqlite.sql'), 'utf8');
  const dalDdl = [...ddl.matchAll(/CREATE TABLE (\w+)/g)].map((x) => x[1]).sort();
  assert.deepEqual(leggi('suonami').logico.tabelle.map((t) => t.nome).sort(), dalDdl);
});

test('vetrina: tutti i modelli sono validi e senza sovrapposizioni', () => {
  const V = modelliVetrina();
  assert.ok(Object.keys(V).length >= 5);
  Object.keys(V).forEach((k) => {
    assert.deepEqual(ER.valida(V[k]), [], k);
    const L = ER.layout(V[k]);
    assert.deepEqual(L.avvisi, [], k);
    assert.deepEqual(ER.collisioni(L), [], k);
  });
  // la vetrina deve mostrare tutte le quattro generalizzazioni e il sottoinsieme
  const gens = V.generalizzazioni.generalizzazioni;
  const combos = new Set(gens.filter((g) => g.figlie.length > 1).map((g) => !!g.totale + '/' + !!g.esclusiva));
  assert.equal(combos.size, 4);
  assert.ok(gens.some((g) => g.figlie.length === 1));
});

test('caso.js è allineato ai JSON (rigenerare con --genera-caso)', () => {
  const f = path.join(RADICE, 'assets', 'caso.js');
  assert.ok(fs.existsSync(f), 'assets/caso.js manca');
  assert.equal(fs.readFileSync(f, 'utf8'), contenutoCaso());
});

test('valida: individua gli errori tipici', () => {
  const base = () => ({
    entita: [{ id: 'a', nome: 'A', x: 0, y: 0, attributi: [{ id: 'a.k', nome: 'k', id_interno: true, card: '1,1' }], identificatore: { attributi: ['a.k'] } },
             { id: 'b', nome: 'B', x: 300, y: 0, attributi: [{ id: 'b.k', nome: 'k', id_interno: true }], identificatore: { attributi: ['b.k'] } }],
    relazioni: [{ id: 'r', nome: 'R', x: 150, y: 0, attributi: [], rami: [{ entita: 'a', min: 0, max: 'N' }, { entita: 'b', min: 1, max: 1 }] }],
    generalizzazioni: []
  });
  assert.deepEqual(ER.valida(base()), []);
  let m = base(); m.relazioni[0].rami.pop();
  assert.ok(ER.valida(m).some((e) => /almeno 2 rami/.test(e)));
  m = base(); m.relazioni[0].rami[1].entita = 'zzz';
  assert.ok(ER.valida(m).some((e) => /inesistente/.test(e)));
  m = base(); m.entita[1].id = 'a';
  assert.ok(ER.valida(m).some((e) => /duplicato/.test(e)));
  m = base(); m.relazioni[0].rami[1] = { entita: 'a', min: 0, max: 'N' };
  assert.ok(ER.valida(m).some((e) => /ricorsiva/.test(e)));
  m = base(); m.entita[0].attributi[0].card = '2,3';
  assert.ok(ER.valida(m).some((e) => /card/.test(e)));
  m = base(); delete m.entita[0].identificatore; m.entita[0].attributi[0].id_interno = false;
  assert.ok(ER.valida(m).some((e) => /nessun identificatore/.test(e)));
  m = base(); m.relazioni[0].rami[0].min = 2; m.relazioni[0].rami[0].max = 1;
  assert.ok(ER.valida(m).some((e) => /min > max/.test(e)));
  m = base(); m.generalizzazioni = [{ id: 'g', padre: 'a', figlie: ['b'], totale: true, esclusiva: true }];
  assert.ok(ER.valida(m).some((e) => /eredita/.test(e)));
  m = base(); m.entita[0].x = undefined;
  assert.ok(ER.valida(m).some((e) => /coordinate/.test(e)));
});

test('layout: deterministico e con tutte le figure', () => {
  const m = leggi('suonami').concettuale;
  const a = ER.svg(ER.layout(m), {}), b = ER.svg(ER.layout(m), {});
  assert.equal(a, b);
  m.entita.forEach((e) => assert.ok(a.includes('data-er-id="' + e.id + '"'), e.id));
  m.relazioni.forEach((r) => assert.ok(a.includes('data-er-id="' + r.id + '"'), r.id));
});

test('svg: evidenziazione, passi e opzioni', () => {
  const L = ER.layout(leggi('suonami').concettuale);
  const hl = ER.svg(L, { highlight: ['brano'] });
  assert.ok(/er-ent er-hl" data-er-id="brano"/.test(hl));
  assert.ok(/er-ent er-dim" data-er-id="album"/.test(hl));
  assert.ok(!/er-hl" data-er-id="album"/.test(hl));
  const passo = ER.svg(L, { visible: { album: true } });
  assert.ok(passo.includes('data-er-id="album"') && !passo.includes('data-er-id="brano"') && !passo.includes('data-er-id="album.id_album"'));
  const conAttr = ER.svg(L, { visible: { album: true, 'album.*': true } });
  assert.ok(conAttr.includes('data-er-id="album.id_album"'));
  const senza = ER.svg(L, { showCardinality: false, showAttributes: false });
  assert.ok(!senza.includes('class="er-card"') && !senza.includes('class="er-attr'));
  assert.ok(ER.svg(L, {}).includes('(1,N)'));
});

test('Rel: notazione testuale delle tabelle', () => {
  const righe = ER.logicoDa(leggi('suonami').logico.tabelle);
  assert.equal(righe.length, 13);
  assert.ok(righe.includes('BRANO(_id_brano_, titolo, durata_sec, esplicito, genere*)'));
});

test('identificatore esterno: nessuna sovrapposizione con la relazione sopra, sotto, a destra o a sinistra', () => {
  const base = modelliVetrina().esterno;
  const posizioni = {
    sopra: [[300, 480], [300, 300], [300, 120]],     // [entità identificata, relazione, entità di riferimento]
    sotto: [[300, 120], [300, 300], [300, 480]],
    destra: [[160, 160], [360, 160], [560, 160]],
    sinistra: [[560, 160], [360, 160], [160, 160]],
  };
  Object.entries(posizioni).forEach(([nome, [e, r, d]]) => {
    const m = JSON.parse(JSON.stringify(base));
    [m.entita[0].x, m.entita[0].y] = e; [m.relazioni[0].x, m.relazioni[0].y] = r; [m.entita[1].x, m.entita[1].y] = d;
    assert.deepEqual(ER.valida(m), [], nome);
    const L = ER.layout(m);
    assert.deepEqual(L.avvisi, [], nome);
    assert.deepEqual(ER.collisioni(L), [], nome);
  });
  // il caso verticale è anche nella vetrina
  assert.ok(modelliVetrina().esternoVerticale, 'la vetrina deve mostrare l\'identificatore esterno in verticale');
});

// Lo schema logico dei tre JSON deve avere le stesse tabelle, colonne (nomi e ordine), chiavi primarie e
// chiavi esterne del DDL SQLite: le slide mostrano il logico, gli script usano il DDL.
test('schema logico dei tre progetti: uguale al DDL SQLite (colonne, pk, fk)', async () => {
  const initSqlJs = require('sql.js');
  const SQL = await initSqlJs();
  NOMI.forEach((n) => {
    const db = new SQL.Database();
    db.run(fs.readFileSync(path.join(CASO_DIR, n + '-sqlite.sql'), 'utf8'));
    const tabelle = db.exec("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'")[0].values.map((r) => r[0]).sort();
    const logico = leggi(n).logico.tabelle;
    assert.deepEqual(logico.map((t) => t.nome).sort(), tabelle, n + ': tabelle');
    logico.forEach((t) => {
      const cols = db.exec('PRAGMA table_info(' + t.nome + ')')[0].values;
      assert.deepEqual(t.colonne.map((c) => c.nome), cols.map((c) => c[1]), n + '.' + t.nome + ': colonne');
      assert.deepEqual(t.pk, cols.filter((c) => c[5] > 0).sort((a, b) => a[5] - b[5]).map((c) => c[1]), n + '.' + t.nome + ': pk');
      const fkr = db.exec('PRAGMA foreign_key_list(' + t.nome + ')');
      const dalDdl = (fkr.length ? fkr[0].values : []).map((r) => r[3] + '->' + r[2] + '.' + r[4]).sort();
      const dalJson = [];
      t.fk.forEach((f) => f.colonne.forEach((c, i) => dalJson.push(c + '->' + f.tabella + '.' + f.rif[i])));
      assert.deepEqual(dalJson.sort(), dalDdl, n + '.' + t.nome + ': fk');
    });
  });
});
