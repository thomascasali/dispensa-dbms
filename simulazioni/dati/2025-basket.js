/* Simulazione 2025 straordinaria — statistiche delle partite di basket (A038). Dati della pagina simulazioni/2025-basket.html. */
SIM.aggiungi({
  slug: '2025-basket',
  anno: 2025, sessione: 'straordinaria', codice: 'A038', disciplina: 'Informatica',
  titolo: 'Statistiche automatiche delle partite di basket',
  fonte: 'https://www.istruzione.it/esame_di_stato/202425/Istituti%20tecnici/Straordinaria/A038_STR25.pdf',
  sintesi: [
    'La federazione di pallacanestro sperimenta un software di intelligenza artificiale che analizza le immagini delle partite di serie A e registra le azioni di gioco: il tipo (tiro libero realizzato o sbagliato, tiro da 2 o da 3, intercetto, fallo, schiacciata e così via), l\'istante di inizio e di fine e il giocatore che la compie, riconosciuto dal numero di maglia e dalla squadra.',
    'Le azioni sono legate alla partita, così le statistiche sono disponibili in diretta e si possono rivedere dopo. La partita è individuata dalle due squadre, dalla data, dal luogo e dal punteggio finale di ciascuna squadra.'
  ],
  richieste: [
    'schema concettuale, con le ipotesi aggiuntive;',
    'schema logico;',
    'definizione in SQL di un sottoinsieme delle tabelle, con i vincoli;',
    'quattro interrogazioni (query a, b, c, d);',
    'progetto dell\'applicazione (statistiche in diretta e ricerca sulle partite passate) e codice di una funzionalità.'
  ],
  analisi: [
    { titolo: 'Squadre e giocatori', testo: ['Il giocatore è riconosciuto dal numero di maglia e dalla squadra: il numero da solo non basta, perché il 10 c\'è in quasi tutte le squadre. Si può usare un identificatore esterno (numero + SQUADRA) oppure un codice surrogato con un vincolo di unicità su (squadra, numero). Scegliamo la seconda strada: se un giocatore cambia numero, le sue azioni non cambiano chiave.'] },
    { titolo: 'Due ruoli tra partita e squadra', testo: ['Ogni partita coinvolge due squadre con ruoli diversi: casa e ospite. Sono due relazioni distinte tra le stesse entità, IN_CASA e OSPITE, ciascuna 1:N. Una sola relazione N:N con un attributo «ruolo» renderebbe più difficile garantire che le squadre siano esattamente due.'] },
    { titolo: 'L\'azione', testo: ['L\'azione è un evento con un tempo: entità con istante di inizio e di fine, collegata alla partita, al giocatore e a un tipo. I tipi sono un elenco chiuso con un valore in punti: entità TIPO_AZIONE.'] },
    { titolo: 'Punteggio: memorizzato o calcolato?', testo: ['Il punteggio finale si potrebbe calcolare sommando i punti delle azioni. Lo memorizziamo lo stesso, perché è il risultato ufficiale del referto, mentre le azioni le rileva un software che può sbagliare: è una ridondanza voluta e dichiarata.'] },
    { titolo: 'Le query', testo: ['La query a confronta due colonne della stessa riga; la b è un conteggio per partita; la c chiede «le ultime tre», cioè un ordinamento con LIMIT dentro una sottoquery; la d è un HAVING su un conteggio.'] }
  ],
  ipotesi: [
    'Si gestisce una sola stagione, e un giocatore non cambia squadra durante la stagione (altrimenti servirebbe un\'entità TESSERAMENTO con le date).',
    'Ogni azione registrata ha un giocatore: il software non registra azioni di squadra.',
    'Gli istanti sono in secondi dall\'inizio della partita.',
    'Il punteggio finale si memorizza nella partita (dato ufficiale) anche se è in parte ricavabile dalle azioni.',
    '«Le sue ultime tre partite» sono le ultime tre partite in cui il giocatore ha compiuto almeno un\'azione.',
    'Una squadra non gioca due partite nello stesso giorno.'
  ],
  er: {
    caption: 'Basket: schema E/R',
    model: {
      entita: [
        { id: 'squadra', nome: 'SQUADRA', x: 180, y: 450, lato: 'w', attributi: [
          { id: 'squadra.id_squadra', nome: 'id_squadra', card: '1,1', id_interno: true },
          { id: 'squadra.nome', nome: 'nome', card: '1,1' }, { id: 'squadra.citta', nome: 'citta', card: '1,1' }],
          identificatore: { attributi: ['squadra.id_squadra'] } },
        { id: 'giocatore', nome: 'GIOCATORE', x: 640, y: 150, lato: 'n', attributi: [
          { id: 'giocatore.id_giocatore', nome: 'id_giocatore', card: '1,1', id_interno: true },
          { id: 'giocatore.cognome', nome: 'cognome', card: '1,1' }, { id: 'giocatore.nome', nome: 'nome', card: '1,1' },
          { id: 'giocatore.numero_maglia', nome: 'numero_maglia', card: '1,1' }],
          identificatore: { attributi: ['giocatore.id_giocatore'] } },
        { id: 'partita', nome: 'PARTITA', x: 640, y: 450, lato: 'n', attributi: [
          { id: 'partita.id_partita', nome: 'id_partita', card: '1,1', id_interno: true },
          { id: 'partita.data', nome: 'data', card: '1,1' }, { id: 'partita.luogo', nome: 'luogo', card: '1,1' },
          { id: 'partita.punti_casa', nome: 'punti_casa', card: '1,1' }, { id: 'partita.punti_ospite', nome: 'punti_ospite', card: '1,1' }],
          identificatore: { attributi: ['partita.id_partita'] } },
        { id: 'azione', nome: 'AZIONE', x: 1080, y: 450, lato: 'e', attributi: [
          { id: 'azione.id_azione', nome: 'id_azione', card: '1,1', id_interno: true },
          { id: 'azione.inizio_sec', nome: 'inizio_sec', card: '1,1' }, { id: 'azione.fine_sec', nome: 'fine_sec', card: '1,1' }],
          identificatore: { attributi: ['azione.id_azione'] } },
        { id: 'tipo_azione', nome: 'TIPO_AZIONE', x: 1080, y: 860, lato: 'e', attributi: [
          { id: 'tipo_azione.codice', nome: 'codice', card: '1,1', id_interno: true },
          { id: 'tipo_azione.descrizione', nome: 'descrizione', card: '1,1' }, { id: 'tipo_azione.punti', nome: 'punti', card: '1,1' }],
          identificatore: { attributi: ['tipo_azione.codice'] } }
      ],
      relazioni: [
        { id: 'tesserato', nome: 'TESSERATO', x: 180, y: 150, attributi: [], rami: [
          { entita: 'giocatore', min: 1, max: 1 }, { entita: 'squadra', min: 1, max: 'N' }] },
        { id: 'in_casa', nome: 'IN_CASA', x: 410, y: 340, attributi: [], rami: [
          { entita: 'partita', min: 1, max: 1 }, { entita: 'squadra', min: 0, max: 'N' }] },
        { id: 'ospite', nome: 'OSPITE', x: 410, y: 600, attributi: [], rami: [
          { entita: 'partita', min: 1, max: 1 }, { entita: 'squadra', min: 0, max: 'N' }] },
        { id: 'nella', nome: 'NELLA', x: 860, y: 450, attributi: [], rami: [
          { entita: 'azione', min: 1, max: 1 }, { entita: 'partita', min: 0, max: 'N' }] },
        { id: 'compiuta_da', nome: 'COMPIUTA_DA', x: 1080, y: 150, attributi: [], rami: [
          { entita: 'azione', min: 1, max: 1 }, { entita: 'giocatore', min: 0, max: 'N' }] },
        { id: 'di_tipo', nome: 'DI_TIPO', x: 1080, y: 660, attributi: [], rami: [
          { entita: 'azione', min: 1, max: 1 }, { entita: 'tipo_azione', min: 0, max: 'N' }] }
      ],
      generalizzazioni: [],
      vincoli: []
    },
    steps: [
      ['squadra', 'squadra.*', 'giocatore', 'giocatore.*', 'tesserato'],
      ['partita', 'partita.*', 'in_casa', 'ospite'],
      ['azione', 'azione.*', 'nella', 'compiuta_da'],
      ['tipo_azione', 'tipo_azione.*', 'di_tipo']
    ]
  },
  vincoli: [
    'La squadra di casa è diversa dalla squadra ospite (CHECK).',
    'Il numero di maglia è unico nella squadra (UNIQUE sulla coppia).',
    'Il giocatore di un\'azione appartiene a una delle due squadre della partita.',
    'L\'istante di fine non precede quello di inizio (CHECK).',
    'I punteggi non sono negativi e, a partita finita, non sono uguali: nel basket non esiste il pareggio.'
  ],
  ristrutturazione: [
    'Nessuna generalizzazione né attributo composto.',
    'IN_CASA e OSPITE diventano due chiavi esterne verso la stessa tabella, con nomi diversi: `id_casa` e `id_ospite`.',
    'TESSERATO, NELLA, COMPIUTA_DA e DI_TIPO sono 1:N: chiavi esterne dal lato N.',
    'TIPO_AZIONE ha una chiave naturale breve (`TL_OK`, `SCH`...), che rende le query leggibili.'
  ],
  ddl: `PRAGMA foreign_keys = ON;

CREATE TABLE squadra (
  id_squadra  INTEGER PRIMARY KEY,
  nome        TEXT NOT NULL UNIQUE,
  citta       TEXT NOT NULL
);

CREATE TABLE giocatore (
  id_giocatore   INTEGER PRIMARY KEY,
  cognome        TEXT NOT NULL,
  nome           TEXT NOT NULL,
  numero_maglia  INTEGER NOT NULL CHECK (numero_maglia BETWEEN 0 AND 99),
  id_squadra     INTEGER NOT NULL REFERENCES squadra(id_squadra),
  UNIQUE (id_squadra, numero_maglia)
);

CREATE TABLE partita (
  id_partita    INTEGER PRIMARY KEY,
  data          TEXT NOT NULL,                  -- 'AAAA-MM-GG'
  luogo         TEXT NOT NULL,
  punti_casa    INTEGER CHECK (punti_casa >= 0),     -- NULL finché la partita non è finita
  punti_ospite  INTEGER CHECK (punti_ospite >= 0),
  id_casa       INTEGER NOT NULL REFERENCES squadra(id_squadra),
  id_ospite     INTEGER NOT NULL REFERENCES squadra(id_squadra),
  CHECK (id_casa <> id_ospite),
  UNIQUE (id_casa, data),
  UNIQUE (id_ospite, data)
);

CREATE TABLE tipo_azione (
  codice       TEXT PRIMARY KEY,
  descrizione  TEXT NOT NULL,
  punti        INTEGER NOT NULL DEFAULT 0 CHECK (punti BETWEEN 0 AND 3)
);

CREATE TABLE azione (
  id_azione     INTEGER PRIMARY KEY,
  inizio_sec    INTEGER NOT NULL CHECK (inizio_sec >= 0),
  fine_sec      INTEGER NOT NULL,
  id_partita    INTEGER NOT NULL REFERENCES partita(id_partita) ON DELETE CASCADE,
  id_giocatore  INTEGER NOT NULL REFERENCES giocatore(id_giocatore),
  codice_tipo   TEXT NOT NULL REFERENCES tipo_azione(codice),
  CHECK (fine_sec >= inizio_sec)
);

CREATE INDEX idx_azione_partita ON azione(id_partita, codice_tipo);
CREATE INDEX idx_azione_giocatore ON azione(id_giocatore);`,
  mysql: `CREATE TABLE squadra (
  id_squadra  INT AUTO_INCREMENT PRIMARY KEY,
  nome        VARCHAR(60) NOT NULL UNIQUE,
  citta       VARCHAR(60) NOT NULL
);

CREATE TABLE giocatore (
  id_giocatore   INT AUTO_INCREMENT PRIMARY KEY,
  cognome        VARCHAR(60) NOT NULL,
  nome           VARCHAR(60) NOT NULL,
  numero_maglia  TINYINT NOT NULL CHECK (numero_maglia BETWEEN 0 AND 99),
  id_squadra     INT NOT NULL,
  UNIQUE (id_squadra, numero_maglia),
  FOREIGN KEY (id_squadra) REFERENCES squadra(id_squadra)
);

CREATE TABLE partita (
  id_partita    INT AUTO_INCREMENT PRIMARY KEY,
  data          DATE NOT NULL,
  luogo         VARCHAR(100) NOT NULL,
  punti_casa    SMALLINT CHECK (punti_casa >= 0),
  punti_ospite  SMALLINT CHECK (punti_ospite >= 0),
  id_casa       INT NOT NULL,
  id_ospite     INT NOT NULL,
  CHECK (id_casa <> id_ospite),
  UNIQUE (id_casa, data),
  UNIQUE (id_ospite, data),
  FOREIGN KEY (id_casa) REFERENCES squadra(id_squadra),
  FOREIGN KEY (id_ospite) REFERENCES squadra(id_squadra)
);

CREATE TABLE tipo_azione (
  codice       VARCHAR(6) PRIMARY KEY,
  descrizione  VARCHAR(60) NOT NULL,
  punti        TINYINT NOT NULL DEFAULT 0 CHECK (punti BETWEEN 0 AND 3)
);

CREATE TABLE azione (
  id_azione     INT AUTO_INCREMENT PRIMARY KEY,
  inizio_sec    SMALLINT NOT NULL CHECK (inizio_sec >= 0),
  fine_sec      SMALLINT NOT NULL,
  id_partita    INT NOT NULL,
  id_giocatore  INT NOT NULL,
  codice_tipo   VARCHAR(6) NOT NULL,
  CHECK (fine_sec >= inizio_sec),
  INDEX idx_azione_partita (id_partita, codice_tipo),
  FOREIGN KEY (id_partita) REFERENCES partita(id_partita) ON DELETE CASCADE,
  FOREIGN KEY (id_giocatore) REFERENCES giocatore(id_giocatore),
  FOREIGN KEY (codice_tipo) REFERENCES tipo_azione(codice)
);`,
  dati: `INSERT INTO squadra (id_squadra, nome, citta) VALUES
  (1, 'Delfini Rimini', 'Rimini'), (2, 'Leoni Bologna', 'Bologna'),
  (3, 'Aquile Pesaro', 'Pesaro'), (4, 'Torri Cesena', 'Cesena');

INSERT INTO giocatore (id_giocatore, cognome, nome, numero_maglia, id_squadra) VALUES
  (1, 'Rossi', 'Marco', 7, 1), (2, 'Bianchi', 'Luca', 10, 1), (3, 'Okafor', 'Daniel', 23, 1),
  (4, 'Verdi', 'Paolo', 5, 2), (5, 'Neri', 'Simone', 11, 2), (6, 'Kovac', 'Ivan', 33, 2),
  (7, 'Gallo', 'Andrea', 4, 3), (8, 'Fontana', 'Luca', 10, 3), (9, 'Diallo', 'Moussa', 21, 3),
  (10, 'Ricci', 'Fabio', 8, 4), (11, 'Marini', 'Enrico', 14, 4), (12, 'Sartori', 'Leo', 6, 4);

INSERT INTO partita (id_partita, data, luogo, punti_casa, punti_ospite, id_casa, id_ospite) VALUES
  (1, '2026-10-04', 'Palazzetto Flaminio, Rimini', 82, 75, 1, 2),
  (2, '2026-10-11', 'PalaDozza, Bologna', 70, 78, 2, 3),
  (3, '2026-10-18', 'Palazzetto, Pesaro', 69, 71, 3, 1),
  (4, '2026-10-25', 'Palazzetto Flaminio, Rimini', 88, 90, 1, 4),
  (5, '2026-11-01', 'Palazzetto, Cesena', 77, 74, 4, 2),
  (6, '2026-11-08', 'Palazzetto Flaminio, Rimini', 95, 80, 1, 3);

INSERT INTO tipo_azione (codice, descrizione, punti) VALUES
  ('TL_OK', 'tiro libero realizzato', 1), ('TL_KO', 'tiro libero sbagliato', 0),
  ('T2', 'tiro da 2 realizzato', 2), ('T3', 'tiro da 3 realizzato', 3),
  ('SCH', 'schiacciata', 2), ('INT', 'intercetto', 0), ('FAL', 'fallo', 0);

INSERT INTO azione (id_azione, inizio_sec, fine_sec, id_partita, id_giocatore, codice_tipo) VALUES
  (1, 35, 37, 1, 3, 'SCH'), (2, 120, 123, 1, 3, 'T2'), (3, 200, 203, 1, 1, 'T3'),
  (4, 260, 262, 1, 4, 'TL_KO'), (5, 263, 265, 1, 4, 'TL_OK'), (6, 300, 301, 1, 6, 'FAL'),
  (7, 302, 304, 1, 3, 'TL_OK'), (8, 305, 307, 1, 3, 'TL_KO'), (9, 410, 412, 1, 2, 'INT'),
  (10, 50, 52, 3, 3, 'SCH'), (11, 600, 602, 3, 3, 'SCH'), (12, 700, 702, 3, 7, 'TL_KO'),
  (13, 703, 705, 3, 7, 'TL_KO'), (14, 800, 803, 3, 8, 'T3'), (15, 900, 902, 3, 1, 'TL_OK'),
  (16, 40, 43, 4, 3, 'T2'),
  (17, 300, 302, 4, 10, 'TL_OK'), (18, 303, 305, 4, 10, 'TL_OK'), (19, 900, 902, 4, 10, 'TL_OK'),
  (20, 903, 905, 4, 10, 'TL_OK'), (21, 1700, 1702, 4, 10, 'TL_OK'), (22, 1703, 1705, 4, 10, 'TL_OK'),
  (23, 1800, 1802, 4, 11, 'TL_KO'), (24, 1900, 1901, 4, 3, 'FAL'),
  (25, 100, 102, 6, 3, 'SCH'), (26, 500, 502, 6, 3, 'SCH'), (27, 1500, 1502, 6, 3, 'SCH'),
  (28, 1600, 1602, 6, 9, 'TL_KO'), (29, 1610, 1612, 6, 2, 'TL_OK'),
  (30, 220, 223, 2, 5, 'T3'), (31, 400, 402, 2, 8, 'TL_KO'), (32, 403, 405, 2, 4, 'TL_OK'),
  (33, 75, 77, 5, 12, 'SCH'), (34, 640, 642, 5, 6, 'TL_KO'), (35, 643, 645, 5, 6, 'TL_KO');`,
  query: [
    { id: 'a', testo: 'Le partite vinte in casa da una squadra data per nome (esempio: Delfini Rimini).',
      sql: `SELECT p.data, so.nome AS ospite, p.punti_casa, p.punti_ospite
FROM partita AS p
  JOIN squadra AS sc ON sc.id_squadra = p.id_casa
  JOIN squadra AS so ON so.id_squadra = p.id_ospite
WHERE sc.nome = 'Delfini Rimini'
  AND p.punti_casa > p.punti_ospite
ORDER BY p.data;`,
      spiegazione: ['La condizione di vittoria confronta due colonne della stessa riga. `squadra` compare due volte: una per trovare la squadra di casa dal nome, una per mostrare l\'avversaria.'] },
    { id: 'b', testo: 'Il totale dei tiri liberi sbagliati in ogni partita.',
      sql: `SELECT p.id_partita, p.data, sc.nome AS casa, so.nome AS ospite,
       COUNT(a.id_azione) AS tiri_liberi_sbagliati
FROM partita AS p
  JOIN squadra AS sc ON sc.id_squadra = p.id_casa
  JOIN squadra AS so ON so.id_squadra = p.id_ospite
  LEFT JOIN azione AS a ON a.id_partita = p.id_partita
                       AND a.codice_tipo = 'TL_KO'
GROUP BY p.id_partita, p.data, sc.nome, so.nome
ORDER BY p.data;`,
      spiegazione: ['Il LEFT JOIN con il filtro nell\'ON tiene anche le partite senza tiri liberi sbagliati, con zero. Sui dati di prova ogni partita ne ha almeno uno; con un JOIN normale, però, una partita senza errori sparirebbe dall\'elenco.'] },
    { id: 'c', testo: 'Le schiacciate di un giocatore nelle sue ultime tre partite, partita per partita (esempio: Daniel Okafor, codice 3).',
      sql: `SELECT u.data, sc.nome AS casa, so.nome AS ospite,
       COUNT(a.id_azione) AS schiacciate
FROM (SELECT DISTINCT p.id_partita, p.data, p.id_casa, p.id_ospite
      FROM partita AS p
        JOIN azione AS x ON x.id_partita = p.id_partita
      WHERE x.id_giocatore = 3
      ORDER BY p.data DESC
      LIMIT 3) AS u
  JOIN squadra AS sc ON sc.id_squadra = u.id_casa
  JOIN squadra AS so ON so.id_squadra = u.id_ospite
  LEFT JOIN azione AS a ON a.id_partita = u.id_partita
                       AND a.id_giocatore = 3
                       AND a.codice_tipo = 'SCH'
GROUP BY u.id_partita, u.data, sc.nome, so.nome
ORDER BY u.data DESC;`,
      spiegazione: ['La sottoquery nel FROM trova le ultime tre partite del giocatore (ipotesi 5); fuori si contano le schiacciate. Nella partita del 25 ottobre non ne ha fatte: il LEFT JOIN la mostra con zero.', 'In MySQL `LIMIT` è ammesso in una sottoquery nel FROM, non dentro un `IN (...)`.'] },
    { id: 'd', testo: 'I giocatori che in una stessa partita hanno realizzato più di cinque tiri liberi.',
      sql: `SELECT p.data, g.cognome, g.nome, s.nome AS squadra,
       COUNT(*) AS tiri_liberi
FROM azione AS a
  JOIN giocatore AS g ON g.id_giocatore = a.id_giocatore
  JOIN squadra AS s ON s.id_squadra = g.id_squadra
  JOIN partita AS p ON p.id_partita = a.id_partita
WHERE a.codice_tipo = 'TL_OK'
GROUP BY a.id_partita, p.data, a.id_giocatore, g.cognome, g.nome, s.nome
HAVING COUNT(*) > 5;`,
      spiegazione: ['Il raggruppamento è per coppia (partita, giocatore): «in una partita» vuol dire che il conteggio non si somma tra partite diverse. Il filtro sul tipo sta nel WHERE, quello sul conteggio nell\'HAVING.'] }
  ],
  web: [
    'Statistiche in diretta: la pagina della partita interroga il server ogni pochi secondi (oppure riceve gli aggiornamenti con WebSocket) e mostra punteggio e azioni per giocatore.',
    'Ricerca sulle partite passate: form con squadra, periodo e giocatore, i cui risultati usano le query b, c e d con parametri.',
    'Il software di analisi video scrive le azioni con un utente MySQL che ha solo il permesso di INSERT su `azione`; le pagine pubbliche usano un utente con solo SELECT (è il tema del quesito III).',
    'L\'indice su (`id_partita`, `codice_tipo`) serve ai conteggi per partita, che sono le richieste più frequenti.'
  ],
  php: `<?php
// statistiche.php?partita=4 : riepilogo per giocatore, restituito in JSON alla pagina in diretta
require 'connessione.php';
$st = $pdo->prepare("SELECT g.numero_maglia, g.cognome, s.nome AS squadra,
                            SUM(t.punti) AS punti,
                            SUM(a.codice_tipo = 'TL_KO') AS liberi_sbagliati
                     FROM azione a
                       JOIN giocatore g ON g.id_giocatore = a.id_giocatore
                       JOIN squadra s ON s.id_squadra = g.id_squadra
                       JOIN tipo_azione t ON t.codice = a.codice_tipo
                     WHERE a.id_partita = ?
                     GROUP BY g.id_giocatore, g.numero_maglia, g.cognome, s.nome
                     ORDER BY punti DESC");
$st->execute([(int) ($_GET['partita'] ?? 0)]);
header('Content-Type: application/json');
echo json_encode($st->fetchAll(PDO::FETCH_ASSOC));`,
  secondaParte: [
    { n: 'I', testo: 'pagine con le statistiche per giocatore di una squadra.', cenno: 'La query del codice PHP qui sopra, raggruppata su tutte le partite della stagione invece che su una sola.' },
    { n: 'II', testo: 'classifica del campionato sempre aggiornata: modifiche alla piattaforma e al database.', cenno: 'Due punti per ogni vittoria. Si può calcolare con una vista che unisce (UNION ALL) le partite viste dalla squadra di casa e dalla squadra ospite; non serve una tabella nuova.' },
    { n: 'III', testo: 'GRANT dei permessi di SELECT e UPDATE su una tabella a un utente che si collega da un solo indirizzo IP.', cenno: '`CREATE USER \'statistico\'@\'10.0.0.15\' IDENTIFIED BY ...;` poi `GRANT SELECT, UPDATE ON basket.partita TO \'statistico\'@\'10.0.0.15\';`.' },
    { n: 'IV', testo: 'su due tabelle già create, aggiungere il vincolo di chiave esterna 1:N e creare una vista senza i campi chiave.', cenno: '`ALTER TABLE ... ADD CONSTRAINT ... FOREIGN KEY (...) REFERENCES ...;` e `CREATE VIEW ... AS SELECT` con le sole colonne descrittive.' }
  ],
  sfide: [
    'Per ogni giocatore, i punti totali segnati nella stagione secondo le azioni registrate.',
    'Le partite in cui il punteggio registrato non coincide con la somma dei punti delle azioni (sui dati di prova: tutte, perché le azioni sono solo un campione).',
    'La classifica del campionato: per ogni squadra, partite giocate, vinte e punti in classifica (due per vittoria).'
  ]
});
