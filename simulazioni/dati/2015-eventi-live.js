/* Simulazione 2015 ordinaria — web community di eventi dal vivo (M963). Dati della pagina simulazioni/2015-eventi-live.html. */
SIM.aggiungi({
  slug: '2015-eventi-live',
  anno: 2015, sessione: 'ordinaria', codice: 'M963', disciplina: 'Informatica',
  titolo: 'Web community di eventi dal vivo',
  fonte: 'https://www.istruzione.it/esame_di_stato/201415/Istituti%20tecnici/Ordinaria/M963_ORD.pdf',
  sintesi: [
    'Una web community raccoglie gli eventi dal vivo in Italia (concerti, spettacoli teatrali, balletti e altro), divisi per categoria. Chi si iscrive indica nickname, nome, cognome, email e le categorie che gli interessano; ogni settimana riceve una newsletter con gli eventi di quelle categorie nella sua provincia.',
    'I membri inseriscono gli eventi (categoria, luogo, data, titolo, artisti) e scrivono post con un commento e un voto da 1 a 5. Chiunque, anche senza registrazione, consulta gli eventi di un tipo in ordine di data, con filtro per provincia, e legge i commenti.'
  ],
  richieste: [
    'analisi e schema concettuale, con le ipotesi aggiuntive;',
    'schema logico;',
    'definizione in SQL di un sottoinsieme delle tabelle, con i vincoli;',
    'quattro interrogazioni (query a, b, c, d);',
    'progetto della pagina per l\'utente registrato e codice di una parte.'
  ],
  analisi: [
    { titolo: 'Chi e che cosa', testo: ['I protagonisti sono i membri e gli eventi. Categoria, luogo e artista sono elenchi che più eventi condividono: diventano entità, non testo libero, altrimenti «Teatro» e «teatro» diventerebbero due categorie diverse.'] },
    { titolo: 'La provincia', testo: ['La newsletter incrocia la provincia del membro con quella del luogo dell\'evento. Serve quindi un\'entità PROVINCIA collegata a entrambi. La traccia non chiede la provincia al momento dell\'iscrizione: è un\'ipotesi da dichiarare (ipotesi 1).'] },
    { titolo: 'Interessi e artisti', testo: ['Un membro ha più categorie di interesse e una categoria interessa più membri: relazione molti a molti. Lo stesso vale per eventi e artisti.'] },
    { titolo: 'Il post', testo: ['Il post ha testo, voto e data. Se un membro potesse commentare un evento una sola volta basterebbe una relazione N:N con attributi; scegliamo invece un\'entità COMMENTO, così lo stesso membro può intervenire più volte (ipotesi 4).'] },
    { titolo: 'Dalle consultazioni alle query', testo: ['Le quattro query chiedono un filtro sulla data corrente, un «mai» (anti-join), una media per evento e il massimo di un conteggio: i quattro schemi di interrogazione che tornano in quasi tutte le tracce.'] }
  ],
  ipotesi: [
    'All\'iscrizione il membro indica anche la sua provincia, che serve per la newsletter.',
    'Un evento si svolge in un solo luogo, in una data e ora precise; uno spettacolo replicato in più serate è inserito come più eventi.',
    'Il luogo appartiene a una provincia; il comune è un attributo del luogo.',
    'Un membro può scrivere più commenti sullo stesso evento; il voto è un intero da 1 a 5. Si commentano solo gli eventi già svolti: il controllo sta nello script che salva il commento.',
    'L\'evento resta legato al membro che l\'ha inserito.',
    'La newsletter si costruisce con una query: non si memorizza nulla per ogni invio.'
  ],
  er: {
    caption: 'Eventi dal vivo: schema E/R',
    model: {
      entita: [
        { id: 'membro', nome: 'MEMBRO', x: 300, y: 330, lato: 'w', attributi: [
          { id: 'membro.id_membro', nome: 'id_membro', card: '1,1', id_interno: true },
          { id: 'membro.nickname', nome: 'nickname', card: '1,1' }, { id: 'membro.nome', nome: 'nome', card: '1,1' },
          { id: 'membro.cognome', nome: 'cognome', card: '1,1' }, { id: 'membro.email', nome: 'email', card: '1,1' },
          { id: 'membro.password_hash', nome: 'password_hash', card: '1,1' }],
          identificatore: { attributi: ['membro.id_membro'] } },
        { id: 'categoria', nome: 'CATEGORIA', x: 640, y: 90, lato: 'n', attributi: [
          { id: 'categoria.id_categoria', nome: 'id_categoria', card: '1,1', id_interno: true },
          { id: 'categoria.nome', nome: 'nome', card: '1,1' }],
          identificatore: { attributi: ['categoria.id_categoria'] } },
        { id: 'evento', nome: 'EVENTO', x: 980, y: 330, lato: 's', attributi: [
          { id: 'evento.id_evento', nome: 'id_evento', card: '1,1', id_interno: true },
          { id: 'evento.titolo', nome: 'titolo', card: '1,1' },
          { id: 'evento.data_ora', nome: 'data_ora', card: '1,1' }],
          identificatore: { attributi: ['evento.id_evento'] } },
        { id: 'artista', nome: 'ARTISTA', x: 1560, y: 90, lato: 'e', attributi: [
          { id: 'artista.id_artista', nome: 'id_artista', card: '1,1', id_interno: true },
          { id: 'artista.nome', nome: 'nome', card: '1,1' }],
          identificatore: { attributi: ['artista.id_artista'] } },
        { id: 'luogo', nome: 'LUOGO', x: 1560, y: 330, lato: 'e', attributi: [
          { id: 'luogo.id_luogo', nome: 'id_luogo', card: '1,1', id_interno: true },
          { id: 'luogo.nome', nome: 'nome', card: '1,1' }, { id: 'luogo.indirizzo', nome: 'indirizzo', card: '1,1' },
          { id: 'luogo.comune', nome: 'comune', card: '1,1' }],
          identificatore: { attributi: ['luogo.id_luogo'] } },
        { id: 'provincia', nome: 'PROVINCIA', x: 1560, y: 850, lato: 'e', attributi: [
          { id: 'provincia.sigla', nome: 'sigla', card: '1,1', id_interno: true },
          { id: 'provincia.nome', nome: 'nome', card: '1,1' }],
          identificatore: { attributi: ['provincia.sigla'] } },
        { id: 'commento', nome: 'COMMENTO', x: 640, y: 620, lato: 's', attributi: [
          { id: 'commento.id_commento', nome: 'id_commento', card: '1,1', id_interno: true },
          { id: 'commento.testo', nome: 'testo', card: '1,1' }, { id: 'commento.voto', nome: 'voto', card: '1,1' },
          { id: 'commento.data_ora', nome: 'data_ora', card: '1,1' }],
          identificatore: { attributi: ['commento.id_commento'] } }
      ],
      relazioni: [
        { id: 'interesse', nome: 'INTERESSE', x: 300, y: 90, attributi: [], rami: [
          { entita: 'membro', min: 1, max: 'N' }, { entita: 'categoria', min: 0, max: 'N' }] },
        { id: 'di_categoria', nome: 'DI_CATEGORIA', x: 980, y: 90, attributi: [], rami: [
          { entita: 'evento', min: 1, max: 1 }, { entita: 'categoria', min: 0, max: 'N' }] },
        { id: 'inserisce', nome: 'INSERISCE', x: 640, y: 330, attributi: [], rami: [
          { entita: 'membro', min: 0, max: 'N' }, { entita: 'evento', min: 1, max: 1 }] },
        { id: 'esibisce', nome: 'ESIBISCE', x: 1270, y: 90, attributi: [], rami: [
          { entita: 'evento', min: 1, max: 'N' }, { entita: 'artista', min: 1, max: 'N' }] },
        { id: 'si_svolge', nome: 'SI_SVOLGE', x: 1270, y: 330, attributi: [], rami: [
          { entita: 'evento', min: 1, max: 1 }, { entita: 'luogo', min: 0, max: 'N' }] },
        { id: 'situato', nome: 'SITUATO', x: 1560, y: 590, attributi: [], rami: [
          { entita: 'luogo', min: 1, max: 1 }, { entita: 'provincia', min: 0, max: 'N' }] },
        { id: 'risiede', nome: 'RISIEDE', x: 300, y: 850, attributi: [], rami: [
          { entita: 'membro', min: 1, max: 1 }, { entita: 'provincia', min: 0, max: 'N' }] },
        { id: 'scrive', nome: 'SCRIVE', x: 470, y: 475, attributi: [], rami: [
          { entita: 'membro', min: 0, max: 'N' }, { entita: 'commento', min: 1, max: 1 }] },
        { id: 'riguarda', nome: 'RIGUARDA', x: 810, y: 475, attributi: [], rami: [
          { entita: 'commento', min: 1, max: 1 }, { entita: 'evento', min: 0, max: 'N' }] }
      ],
      generalizzazioni: [],
      vincoli: []
    },
    steps: [
      ['membro', 'membro.*', 'evento', 'evento.*', 'inserisce'],
      ['categoria', 'categoria.*', 'interesse', 'di_categoria'],
      ['luogo', 'luogo.*', 'si_svolge', 'provincia', 'provincia.*', 'situato', 'risiede'],
      ['artista', 'artista.*', 'esibisce'],
      ['commento', 'commento.*', 'scrive', 'riguarda']
    ]
  },
  vincoli: [
    'Il voto di un commento è compreso tra 1 e 5 (nel DDL diventa un CHECK).',
    'Si commenta un evento solo dopo che si è svolto: la data del commento è successiva a quella dell\'evento.',
    'Nickname ed email sono unici (nel DDL diventano UNIQUE).'
  ],
  ristrutturazione: [
    'Nessuna generalizzazione e nessun attributo composto o multivalore: la traduzione è diretta.',
    'Le due relazioni N:N, INTERESSE ed ESIBISCE, diventano tabelle con chiave primaria composta dalle due chiavi esterne.',
    'Le relazioni 1:N diventano chiavi esterne dal lato N: `evento.id_categoria`, `evento.id_luogo`, `evento.id_membro`, `luogo.sigla_provincia`, `membro.sigla_provincia`, `commento.id_membro`, `commento.id_evento`.',
    'PROVINCIA ha una chiave naturale, la sigla: due lettere stabili e già note a tutti.'
  ],
  ddl: `PRAGMA foreign_keys = ON;

CREATE TABLE provincia (
  sigla  TEXT PRIMARY KEY CHECK (length(sigla) = 2),
  nome   TEXT NOT NULL UNIQUE
);

CREATE TABLE categoria (
  id_categoria  INTEGER PRIMARY KEY,
  nome          TEXT NOT NULL UNIQUE
);

CREATE TABLE membro (
  id_membro        INTEGER PRIMARY KEY,
  nickname         TEXT NOT NULL UNIQUE,
  nome             TEXT NOT NULL,
  cognome          TEXT NOT NULL,
  email            TEXT NOT NULL UNIQUE,
  password_hash    TEXT NOT NULL,
  sigla_provincia  TEXT NOT NULL REFERENCES provincia(sigla)
);

CREATE TABLE interesse (
  id_membro     INTEGER NOT NULL REFERENCES membro(id_membro) ON DELETE CASCADE,
  id_categoria  INTEGER NOT NULL REFERENCES categoria(id_categoria),
  PRIMARY KEY (id_membro, id_categoria)
);

CREATE TABLE luogo (
  id_luogo         INTEGER PRIMARY KEY,
  nome             TEXT NOT NULL,
  indirizzo        TEXT NOT NULL,
  comune           TEXT NOT NULL,
  sigla_provincia  TEXT NOT NULL REFERENCES provincia(sigla)
);

CREATE TABLE evento (
  id_evento     INTEGER PRIMARY KEY,
  titolo        TEXT NOT NULL,
  data_ora      TEXT NOT NULL,                -- 'AAAA-MM-GG hh:mm'
  id_categoria  INTEGER NOT NULL REFERENCES categoria(id_categoria),
  id_luogo      INTEGER NOT NULL REFERENCES luogo(id_luogo),
  id_membro     INTEGER NOT NULL REFERENCES membro(id_membro)
);

CREATE TABLE artista (
  id_artista  INTEGER PRIMARY KEY,
  nome        TEXT NOT NULL
);

CREATE TABLE esibisce (
  id_evento   INTEGER NOT NULL REFERENCES evento(id_evento) ON DELETE CASCADE,
  id_artista  INTEGER NOT NULL REFERENCES artista(id_artista),
  PRIMARY KEY (id_evento, id_artista)
);

CREATE TABLE commento (
  id_commento  INTEGER PRIMARY KEY,
  testo        TEXT NOT NULL,
  voto         INTEGER NOT NULL CHECK (voto BETWEEN 1 AND 5),
  data_ora     TEXT NOT NULL,
  id_membro    INTEGER NOT NULL REFERENCES membro(id_membro),
  id_evento    INTEGER NOT NULL REFERENCES evento(id_evento) ON DELETE CASCADE
);

CREATE INDEX idx_evento_data ON evento(data_ora);
CREATE INDEX idx_commento_evento ON commento(id_evento);`,
  mysql: `CREATE TABLE provincia (
  sigla  CHAR(2) PRIMARY KEY,
  nome   VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE categoria (
  id_categoria  INT AUTO_INCREMENT PRIMARY KEY,
  nome          VARCHAR(40) NOT NULL UNIQUE
);

CREATE TABLE membro (
  id_membro        INT AUTO_INCREMENT PRIMARY KEY,
  nickname         VARCHAR(30) NOT NULL UNIQUE,
  nome             VARCHAR(60) NOT NULL,
  cognome          VARCHAR(60) NOT NULL,
  email            VARCHAR(120) NOT NULL UNIQUE,
  password_hash    VARCHAR(255) NOT NULL,
  sigla_provincia  CHAR(2) NOT NULL,
  FOREIGN KEY (sigla_provincia) REFERENCES provincia(sigla)
);

CREATE TABLE interesse (
  id_membro     INT NOT NULL,
  id_categoria  INT NOT NULL,
  PRIMARY KEY (id_membro, id_categoria),
  FOREIGN KEY (id_membro) REFERENCES membro(id_membro) ON DELETE CASCADE,
  FOREIGN KEY (id_categoria) REFERENCES categoria(id_categoria)
);

CREATE TABLE luogo (
  id_luogo         INT AUTO_INCREMENT PRIMARY KEY,
  nome             VARCHAR(80) NOT NULL,
  indirizzo        VARCHAR(120) NOT NULL,
  comune           VARCHAR(60) NOT NULL,
  sigla_provincia  CHAR(2) NOT NULL,
  FOREIGN KEY (sigla_provincia) REFERENCES provincia(sigla)
);

CREATE TABLE evento (
  id_evento     INT AUTO_INCREMENT PRIMARY KEY,
  titolo        VARCHAR(120) NOT NULL,
  data_ora      DATETIME NOT NULL,
  id_categoria  INT NOT NULL,
  id_luogo      INT NOT NULL,
  id_membro     INT NOT NULL,
  INDEX idx_evento_data (data_ora),
  FOREIGN KEY (id_categoria) REFERENCES categoria(id_categoria),
  FOREIGN KEY (id_luogo) REFERENCES luogo(id_luogo),
  FOREIGN KEY (id_membro) REFERENCES membro(id_membro)
);

CREATE TABLE artista (
  id_artista  INT AUTO_INCREMENT PRIMARY KEY,
  nome        VARCHAR(80) NOT NULL
);

CREATE TABLE esibisce (
  id_evento   INT NOT NULL,
  id_artista  INT NOT NULL,
  PRIMARY KEY (id_evento, id_artista),
  FOREIGN KEY (id_evento) REFERENCES evento(id_evento) ON DELETE CASCADE,
  FOREIGN KEY (id_artista) REFERENCES artista(id_artista)
);

CREATE TABLE commento (
  id_commento  INT AUTO_INCREMENT PRIMARY KEY,
  testo        TEXT NOT NULL,
  voto         TINYINT NOT NULL CHECK (voto BETWEEN 1 AND 5),
  data_ora     DATETIME NOT NULL,
  id_membro    INT NOT NULL,
  id_evento    INT NOT NULL,
  FOREIGN KEY (id_membro) REFERENCES membro(id_membro),
  FOREIGN KEY (id_evento) REFERENCES evento(id_evento) ON DELETE CASCADE
);`,
  dati: `INSERT INTO provincia (sigla, nome) VALUES
  ('RN', 'Rimini'), ('BO', 'Bologna'), ('FC', 'Forlì-Cesena'), ('PU', 'Pesaro e Urbino');

INSERT INTO categoria (id_categoria, nome) VALUES
  (1, 'Concerto'), (2, 'Teatro'), (3, 'Balletto'), (4, 'Cabaret');

INSERT INTO membro (id_membro, nickname, nome, cognome, email, password_hash, sigla_provincia) VALUES
  (1, 'giulia_b', 'Giulia', 'Bianchi', 'giulia.b@esempio.it', '$2y$10$hashdiprova01', 'RN'),
  (2, 'marco77', 'Marco', 'Rossi', 'marco.rossi@esempio.it', '$2y$10$hashdiprova02', 'BO'),
  (3, 'sara.v', 'Sara', 'Valli', 'sara.valli@esempio.it', '$2y$10$hashdiprova03', 'RN'),
  (4, 'teo_live', 'Matteo', 'Fabbri', 'teo.fabbri@esempio.it', '$2y$10$hashdiprova04', 'FC'),
  (5, 'ele.music', 'Elena', 'Conti', 'elena.conti@esempio.it', '$2y$10$hashdiprova05', 'PU'),
  (6, 'pietro_r', 'Pietro', 'Ricci', 'pietro.ricci@esempio.it', '$2y$10$hashdiprova06', 'BO'),
  (7, 'anna.t', 'Anna', 'Tosi', 'anna.tosi@esempio.it', '$2y$10$hashdiprova07', 'RN'),
  (8, 'luca_g', 'Luca', 'Gori', 'luca.gori@esempio.it', '$2y$10$hashdiprova08', 'FC');

INSERT INTO interesse (id_membro, id_categoria) VALUES
  (1, 1), (1, 2), (2, 1), (3, 3), (3, 2), (4, 1), (4, 4), (5, 1), (6, 2), (7, 4), (8, 1), (8, 3);

INSERT INTO luogo (id_luogo, nome, indirizzo, comune, sigla_provincia) VALUES
  (1, 'Teatro Galli', 'Piazza Cavour 22', 'Rimini', 'RN'),
  (2, 'Arena del mare', 'Lungomare Tintori 3', 'Rimini', 'RN'),
  (3, 'Teatro Comunale', 'Largo Respighi 1', 'Bologna', 'BO'),
  (4, 'Teatro Bonci', 'Piazza Guidazzi 1', 'Cesena', 'FC'),
  (5, 'Teatro Rossini', 'Piazza Lazzarini 1', 'Pesaro', 'PU');

INSERT INTO evento (id_evento, titolo, data_ora, id_categoria, id_luogo, id_membro) VALUES
  (1, 'Notte di jazz sul porto', '2026-07-18 21:30', 1, 2, 1),
  (2, 'Il giardino dei ciliegi', '2026-10-09 21:00', 2, 1, 3),
  (3, 'Lo schiaccianoci', '2026-12-04 20:30', 3, 3, 3),
  (4, 'Risate in centro', '2026-11-14 21:00', 4, 4, 4),
  (5, 'Orchestra giovanile in concerto', '2026-09-12 21:00', 1, 5, 2),
  (6, 'Cantautori in piazza', '2027-06-20 21:30', 1, 2, 1),
  (7, 'Amleto', '2027-02-11 20:45', 2, 3, 6),
  (8, 'Gala di danza', '2027-03-05 21:00', 3, 1, 1),
  (9, 'Serata di stand-up', '2027-01-23 21:15', 4, 4, 4);

INSERT INTO artista (id_artista, nome) VALUES
  (1, 'Quartetto Adriatico'), (2, 'Compagnia dei Portici'), (3, 'Balletto di Romagna'), (4, 'Duo Sottovoce'),
  (5, 'Orchestra giovanile marchigiana'), (6, 'Marta Righi'), (7, 'Paolo Neri'), (8, 'Compagnia Teatro Aperto');

INSERT INTO esibisce (id_evento, id_artista) VALUES
  (1, 1), (2, 2), (3, 3), (4, 4), (4, 7), (5, 5), (6, 6), (6, 7), (7, 8), (8, 3), (9, 7);

INSERT INTO commento (id_commento, testo, voto, data_ora, id_membro, id_evento) VALUES
  (1, 'Acustica perfetta, che serata', 5, '2026-07-19 09:10', 1, 1),
  (2, 'Bello ma troppo affollato', 3, '2026-07-19 11:30', 3, 1),
  (3, 'Attori bravissimi', 5, '2026-10-10 10:00', 6, 2),
  (4, 'Secondo atto lento', 3, '2026-10-10 12:00', 1, 2),
  (5, 'Lo rivedrei domani', 4, '2026-12-05 08:40', 3, 3),
  (6, 'Ho riso per due ore', 5, '2026-11-15 09:00', 7, 4),
  (7, 'Alcune battute già sentite', 2, '2026-11-15 10:15', 4, 4),
  (8, 'Che talento questi ragazzi', 5, '2026-09-13 10:00', 5, 5),
  (9, 'Biglietto caro per la durata', 3, '2026-09-13 18:00', 2, 5),
  (10, 'Ci torno per la replica', 4, '2026-07-20 22:00', 1, 1);`,
  query: [
    { id: 'a', testo: 'Elencare gli eventi già svolti, in ordine alfabetico di provincia.',
      sql: `SELECT p.nome AS provincia, e.data_ora, e.titolo,
       c.nome AS categoria, l.nome AS luogo
FROM evento AS e
  JOIN luogo AS l ON l.id_luogo = e.id_luogo
  JOIN provincia AS p ON p.sigla = l.sigla_provincia
  JOIN categoria AS c ON c.id_categoria = e.id_categoria
WHERE e.data_ora < datetime('now')
ORDER BY p.nome, e.data_ora;`,
      spiegazione: ['«Già svolti» vuol dire con data e ora precedenti all\'istante corrente. Il secondo criterio di ordinamento (la data) non è chiesto, ma rende l\'elenco più leggibile.'],
      mysql: 'si usa `NOW()` al posto di `datetime(\'now\')`.' },
    { id: 'b', testo: 'Elencare i membri che non hanno mai scritto un commento.',
      sql: `SELECT m.nickname, m.nome, m.cognome
FROM membro AS m
WHERE NOT EXISTS (SELECT *
                  FROM commento AS c
                  WHERE c.id_membro = m.id_membro)
ORDER BY m.nickname;`,
      spiegazione: ['È un anti-join. In alternativa: `LEFT JOIN commento` e `WHERE c.id_commento IS NULL`. Con `NOT IN` bisogna essere certi che la sottoquery non restituisca NULL: qui `id_membro` è NOT NULL, quindi funzionerebbe anche quello.'] },
    { id: 'c', testo: 'Per ogni evento, il voto medio ricevuto, in ordine di categoria e di titolo.',
      sql: `SELECT c.nome AS categoria, e.titolo,
       ROUND(AVG(co.voto), 2) AS voto_medio,
       COUNT(co.id_commento) AS n_commenti
FROM evento AS e
  JOIN categoria AS c ON c.id_categoria = e.id_categoria
  LEFT JOIN commento AS co ON co.id_evento = e.id_evento
GROUP BY e.id_evento, c.nome, e.titolo
ORDER BY c.nome, e.titolo;`,
      spiegazione: ['Il LEFT JOIN tiene anche gli eventi senza commenti, con voto medio NULL. Se si vogliono solo gli eventi votati basta un JOIN: è una scelta da dichiarare.', 'Nel GROUP BY c\'è la chiave dell\'evento: due eventi con lo stesso titolo restano separati.'] },
    { id: 'd', testo: 'I dati del membro che ha inserito più eventi.',
      sql: `SELECT m.nickname, m.nome, m.cognome, m.email,
       COUNT(*) AS n_eventi
FROM membro AS m
  JOIN evento AS e ON e.id_membro = m.id_membro
GROUP BY m.id_membro, m.nickname, m.nome, m.cognome, m.email
HAVING COUNT(*) = (SELECT MAX(n)
                   FROM (SELECT COUNT(*) AS n
                         FROM evento
                         GROUP BY id_membro) AS conteggi);`,
      spiegazione: ['Il massimo di un conteggio si ottiene in due livelli: la sottoquery più interna conta gli eventi di ogni membro, quella esterna prende il massimo. Così, in caso di pari merito, escono tutti i membri a pari merito.', 'Con `ORDER BY n_eventi DESC LIMIT 1` se ne vede uno solo: va bene solo se lo si dichiara.'] }
  ],
  web: [
    'Pagine pubbliche: elenco degli eventi di una categoria in ordine di data, con filtro per provincia; scheda dell\'evento con artisti, luogo e commenti.',
    'Pagine del membro registrato: modifica del profilo e degli interessi, inserimento di un evento (con scelta di categoria, luogo e artisti da elenchi), commento con voto.',
    'Newsletter: uno script settimanale (cron) seleziona, per ogni membro, gli eventi futuri delle sue categorie nella sua provincia e invia l\'email.',
    'I form validano lato client (HTML5: `required`, `min`, `max` per il voto) e di nuovo lato server, perché il controllo lato client si aggira.'
  ],
  php: `<?php
// commenta.php: salva il commento di un membro autenticato
session_start();
require 'connessione.php';                    // $pdo, PDO::ERRMODE_EXCEPTION
if (!isset($_SESSION['id_membro'])) { header('Location: accedi.php'); exit; }
$voto = filter_input(INPUT_POST, 'voto', FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 5]]);
$testo = trim($_POST['testo'] ?? '');
$evento = filter_input(INPUT_POST, 'id_evento', FILTER_VALIDATE_INT);
if ($voto === false || $voto === null || $testo === '' || !$evento) { http_response_code(400); exit('Dati non validi'); }
// si commenta solo un evento già svolto: la condizione sulla data sta nella query
$st = $pdo->prepare('INSERT INTO commento (testo, voto, data_ora, id_membro, id_evento)
                     SELECT ?, ?, NOW(), ?, id_evento
                     FROM evento
                     WHERE id_evento = ? AND data_ora <= NOW()');
$st->execute([$testo, $voto, $_SESSION['id_membro'], $evento]);
if ($st->rowCount() !== 1) { http_response_code(409); exit('L\\'evento non esiste o non si è ancora svolto'); }
header('Location: evento.php?id=' . $evento);`,
  secondaParte: [
    { n: 'I', testo: 'integrare lo schema con inserzioni pubblicitarie legate a una o più categorie.', cenno: 'Entità INSERZIONE (testo, immagine, periodo di validità, inserzionista) e relazione N:N con CATEGORIA; la pagina mostra le inserzioni valide alla data per le categorie dell\'evento.' },
    { n: 'II', testo: 'un layout di pagina comune a tutto il sito, con CSS.', cenno: 'Un foglio di stile unico, intestazione e menu ripetuti con un `include` PHP.' },
    { n: 'III', testo: 'una tabella di corsi e tutor da portare in terza forma normale.', cenno: 'Si individuano le dipendenze funzionali e si scompone; esercizio collegato al modulo 11.' },
    { n: 'IV', testo: 'significato della cardinalità delle relazioni, con esempi dei vari casi.', cenno: 'Minimo 0 o 1 (partecipazione facoltativa o obbligatoria), massimo 1 o N; esempi 1:1, 1:N e N:N presi da questo schema.' }
  ],
  sfide: [
    'Per ogni provincia, il numero di eventi futuri.',
    'Gli artisti che si sono esibiti in almeno due eventi, con il numero di eventi.',
    'Per un membro dato (esempio: `giulia_b`), gli eventi futuri delle sue categorie di interesse nella sua provincia: è la query della newsletter.'
  ]
});
