#!/usr/bin/env node
// sync-kit.js — copia i file canonici di dbms/ nel repo gemello sql/ (../sql).
//
//   node scripts/sync-kit.js                copia i file (sovrascrive le copie in sql/)
//   node scripts/sync-kit.js --check        confronta soltanto: esce 1 se una copia manca o differisce
//   node scripts/sync-kit.js --target DIR   cartella di destinazione diversa da ../sql
//
// I file canonici si modificano solo in dbms/: le copie in sql/ non si toccano a mano.
// Il confronto ignora la differenza tra fine riga LF e CRLF.
// Se un file canonico non esiste ancora (es. er.js prima che sia scritto) viene saltato con un avviso.
const fs = require('fs'), path = require('path');

const RADICE = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const soloControllo = args.includes('--check');
const iT = args.indexOf('--target');
const DEST = path.resolve(RADICE, iT >= 0 && args[iT + 1] ? args[iT + 1] : '../sql');

// Copiati sempre (e controllati da --check).
const CANONICI = [
  'assets/style.css', 'assets/print.css', 'assets/deck.js', 'assets/er.js', 'assets/link.js',
  'scripts/revisione.js', 'tests/verifica.js', 'assets/caso.js',
  'assets/brand/*',            // marchio DBcampus: una sola fonte, tutti i file della cartella
];
// Copiati solo se mancano in destinazione (sql/ li adatta alla sua parte SQL): mai sovrascritti, mai controllati.
const UNA_VOLTA = ['DESIGN.md', 'CONVENZIONI.md'];

const norm = (b) => b.toString('utf8').replace(/\r\n/g, '\n');
// Una voce 'cartella/*' dell'elenco vale per tutti i file di quella cartella.
const espandi = (rel) => {
  if (!rel.endsWith('/*')) return [rel];
  const dir = path.join(RADICE, rel.slice(0, -2));
  if (!fs.existsSync(dir)) return [rel];
  return fs.readdirSync(dir).filter((f) => fs.statSync(path.join(dir, f)).isFile()).sort().map((f) => rel.slice(0, -1) + f);
};
// Immagini e icone si confrontano byte per byte; i testi ignorano la differenza LF/CRLF.
const BINARI = /\.(png|ico|jpe?g|gif|webp|woff2?)$/i;
const ugualiFile = (da, a, rel) => BINARI.test(rel)
  ? fs.readFileSync(da).equals(fs.readFileSync(a))
  : norm(fs.readFileSync(da)) === norm(fs.readFileSync(a));
let diversi = 0, copiati = 0, uguali = 0, saltati = 0;

for (const rel of CANONICI.flatMap(espandi)) {
  const da = path.join(RADICE, rel), a = path.join(DEST, rel);
  if (!fs.existsSync(da)) { console.log(`  salto   ${rel} (non ancora presente in dbms/)`); saltati++; continue; }
  const esiste = fs.existsSync(a);
  const uguale = esiste && ugualiFile(da, a, rel);
  if (uguale) { uguali++; continue; }
  if (soloControllo) { console.log(`  DIVERSO ${rel} (${esiste ? 'contenuto diverso' : 'manca in sql/'})`); diversi++; continue; }
  fs.mkdirSync(path.dirname(a), { recursive: true });
  fs.copyFileSync(da, a);
  console.log(`  copiato ${rel}`); copiati++;
}

if (!soloControllo) {
  for (const rel of UNA_VOLTA) {
    const da = path.join(RADICE, rel), a = path.join(DEST, rel);
    if (fs.existsSync(da) && !fs.existsSync(a)) { fs.copyFileSync(da, a); console.log(`  creato  ${rel} (solo la prima volta: poi si adatta a mano)`); copiati++; }
  }
}

console.log(`${soloControllo ? 'Controllo' : 'Sincronizzazione'} verso ${DEST}: ${uguali} uguali, ${copiati} copiati, ${saltati} saltati, ${diversi} diversi.`);
process.exit(diversi ? 1 : 0);
