/* Simulazione 2017 ordinaria — car pooling (I044). Dati della pagina simulazioni/2017-car-pooling.html. */
SIM.aggiungi({
  slug: '2017-car-pooling',
  anno: 2017, sessione: 'ordinaria', codice: 'I044', disciplina: 'Informatica',
  titolo: 'Piattaforma web di car pooling',
  fonte: 'https://www.istruzione.it/esame_di_stato/201617/Istituti%20tecnici/Ordinaria/I044_ORD17.pdf',
  copia: 'https://toghiri.github.io/media/pdf/scuola/simulazioni_esame/2017/testo_prova_di_stato_2017.pdf',
  sintesi: [
    'Una start-up vuole un portale nazionale di car pooling. Gli iscritti sono autisti, che offrono passaggi con la propria auto, e passeggeri. L\'autista si registra con i dati anagrafici, la patente (numero e scadenza), i dati dell\'auto, i contatti e una foto.',
    'L\'autista pubblica un viaggio: città di partenza e di arrivo, data e ora, contributo chiesto a ogni passeggero, tempo stimato e alcune caratteristiche (soste, bagagli, animali). Quando vuole, chiude le prenotazioni del viaggio.',
    'Il passeggero cerca i viaggi aperti per tratta e data, guarda il voto medio e i giudizi dell\'autista e prenota. L\'autista guarda i feedback del passeggero e accetta o rifiuta. A viaggio concluso i due si lasciano a vicenda un feedback: un voto e un giudizio scritto.'
  ],
  richieste: [
    'analisi della realtà e schema concettuale, con le ipotesi aggiuntive;',
    'schema logico;',
    'tre interrogazioni in SQL (sotto, query a, b, c);',
    'progetto di massima dell\'applicazione web e codice di una parte significativa, lato client e lato server.'
  ],
  analisi: [
    { titolo: 'Chi usa il sistema', testo: ['Autisti e passeggeri hanno dati in comune (anagrafica, contatti, credenziali) e dati propri: la patente solo l\'autista, il documento solo il passeggero. È il caso tipico di una generalizzazione con il padre UTENTE.', 'La stessa persona può offrire un passaggio un giorno e chiederne uno il giorno dopo: le figlie possono sovrapporsi.'] },
    { titolo: 'I sostantivi che diventano entità', testo: ['Auto, viaggio, prenotazione e feedback hanno dati propri e vanno ricordati nel tempo: sono entità.', 'La città invece compare solo come nome di partenza e di arrivo: la teniamo come attributo del viaggio (ipotesi 4).'] },
    { titolo: 'La prenotazione', testo: ['Tra passeggero e viaggio c\'è un legame molti a molti con uno stato (in attesa, accettata, rifiutata). La query b parla del «codice di una prenotazione»: la prenotazione ha un identificatore suo, quindi conviene farne un\'entità.'] },
    { titolo: 'Il feedback in due direzioni', testo: ['Ogni prenotazione conclusa può generare due feedback: uno al passeggero e uno all\'autista. Basta un attributo `destinatario` e l\'identificatore diventa la coppia (prenotazione, destinatario): al più un feedback per direzione.', 'Il voto medio non si memorizza: si calcola con `AVG` quando serve.'] },
    { titolo: 'Dalle operazioni alle query', testo: ['La ricerca del passeggero (tratta, data, viaggi aperti) diventa la query a; il promemoria per email la query b; la scelta dell\'autista tra i passeggeri, con la soglia sul voto medio, la query c.'] }
  ],
  ipotesi: [
    'Ogni iscritto è almeno autista o passeggero e può essere entrambi: generalizzazione totale e sovrapposta `(t,s)`.',
    'Un autista può registrare più auto; un\'auto appartiene a un solo autista.',
    'Il viaggio si collega all\'auto usata; l\'autista è il proprietario dell\'auto, quindi non serve un secondo collegamento tra viaggio e autista.',
    'Le città sono scelte da un elenco proposto dall\'applicazione e si memorizzano come testo nel viaggio.',
    'Un passeggero prenota un posto per sé e al più una volta per viaggio.',
    'Il feedback si lascia solo su prenotazioni accettate di viaggi già svolti, con voto intero da 1 a 5; il giudizio scritto è facoltativo.',
    'La foto dell\'autista è un file sul server: nel database c\'è il suo percorso.',
    'La gestione dei posti liberi (quesito I della seconda parte) non fa parte della prima parte.'
  ],
  er: {
    caption: 'Car pooling: schema E/R',
    model: {
      entita: [
        { id: 'utente', nome: 'UTENTE', x: 640, y: 80, lato: 'n', attributi: [
          { id: 'utente.id_utente', nome: 'id_utente', card: '1,1', id_interno: true },
          { id: 'utente.cognome', nome: 'cognome', card: '1,1' }, { id: 'utente.nome', nome: 'nome', card: '1,1' },
          { id: 'utente.email', nome: 'email', card: '1,1' }, { id: 'utente.telefono', nome: 'telefono', card: '1,1' },
          { id: 'utente.password_hash', nome: 'password_hash', card: '1,1' }],
          identificatore: { attributi: ['utente.id_utente'] } },
        { id: 'autista', nome: 'AUTISTA', x: 380, y: 280, lato: 'w', attributi: [
          { id: 'autista.num_patente', nome: 'num_patente', card: '1,1' },
          { id: 'autista.scadenza_patente', nome: 'scadenza_patente', card: '1,1' },
          { id: 'autista.foto', nome: 'foto', card: '0,1' }] },
        { id: 'passeggero', nome: 'PASSEGGERO', x: 900, y: 280, lato: 'e', attributi: [
          { id: 'passeggero.tipo_documento', nome: 'tipo_documento', card: '1,1' },
          { id: 'passeggero.num_documento', nome: 'num_documento', card: '1,1' }] },
        { id: 'automobile', nome: 'AUTOMOBILE', x: 380, y: 600, lato: 'w', attributi: [
          { id: 'automobile.targa', nome: 'targa', card: '1,1', id_interno: true },
          { id: 'automobile.marca', nome: 'marca', card: '1,1' }, { id: 'automobile.modello', nome: 'modello', card: '1,1' },
          { id: 'automobile.colore', nome: 'colore', card: '1,1' }, { id: 'automobile.posti', nome: 'posti', card: '1,1' }],
          identificatore: { attributi: ['automobile.targa'] } },
        { id: 'viaggio', nome: 'VIAGGIO', x: 640, y: 790, lato: 's', attributi: [
          { id: 'viaggio.id_viaggio', nome: 'id_viaggio', card: '1,1', id_interno: true },
          { id: 'viaggio.citta_partenza', nome: 'citta_partenza', card: '1,1' },
          { id: 'viaggio.citta_arrivo', nome: 'citta_arrivo', card: '1,1' },
          { id: 'viaggio.data_ora_partenza', nome: 'data_ora_partenza', card: '1,1' },
          { id: 'viaggio.durata_min', nome: 'durata_min', card: '1,1' },
          { id: 'viaggio.contributo', nome: 'contributo', card: '1,1' },
          { id: 'viaggio.caratteristiche', nome: 'caratteristiche', card: '1,1', componenti: [
            { id: 'viaggio.caratteristiche.soste', nome: 'soste', card: '1,1' },
            { id: 'viaggio.caratteristiche.bagagli', nome: 'bagagli', card: '1,1' },
            { id: 'viaggio.caratteristiche.animali', nome: 'animali', card: '1,1' }] },
          { id: 'viaggio.aperto', nome: 'aperto', card: '1,1' }],
          identificatore: { attributi: ['viaggio.id_viaggio'] } },
        { id: 'prenotazione', nome: 'PRENOTAZIONE', x: 900, y: 600, lato: 'e', attributi: [
          { id: 'prenotazione.codice', nome: 'codice', card: '1,1', id_interno: true },
          { id: 'prenotazione.data_ora', nome: 'data_ora', card: '1,1' },
          { id: 'prenotazione.stato', nome: 'stato', card: '1,1' }],
          identificatore: { attributi: ['prenotazione.codice'] } },
        { id: 'feedback', nome: 'FEEDBACK', x: 1260, y: 790, lato: 'e', attributi: [
          { id: 'feedback.destinatario', nome: 'destinatario', card: '1,1', id_interno: true },
          { id: 'feedback.voto', nome: 'voto', card: '1,1' },
          { id: 'feedback.giudizio', nome: 'giudizio', card: '0,1' },
          { id: 'feedback.data', nome: 'data', card: '1,1' }],
          identificatore: { attributi: ['feedback.destinatario'], esterni: ['riguarda'] } }
      ],
      relazioni: [
        { id: 'possiede', nome: 'POSSIEDE', x: 380, y: 440, attributi: [], rami: [
          { entita: 'autista', min: 1, max: 'N' }, { entita: 'automobile', min: 1, max: 1 }] },
        { id: 'usa', nome: 'USA', x: 380, y: 790, attributi: [], rami: [
          { entita: 'automobile', min: 0, max: 'N' }, { entita: 'viaggio', min: 1, max: 1 }] },
        { id: 'effettua', nome: 'EFFETTUA', x: 900, y: 440, attributi: [], rami: [
          { entita: 'passeggero', min: 0, max: 'N' }, { entita: 'prenotazione', min: 1, max: 1 }] },
        { id: 'per', nome: 'PER', x: 900, y: 790, attributi: [], rami: [
          { entita: 'prenotazione', min: 1, max: 1 }, { entita: 'viaggio', min: 0, max: 'N' }] },
        { id: 'riguarda', nome: 'RIGUARDA', x: 1260, y: 600, attributi: [], rami: [
          { entita: 'feedback', min: 1, max: 1 }, { entita: 'prenotazione', min: 0, max: 2 }] }
      ],
      generalizzazioni: [{ id: 'g_utente', padre: 'utente', figlie: ['autista', 'passeggero'], totale: true, esclusiva: false }],
      vincoli: []
    },
    steps: [
      ['utente', 'utente.*'],
      ['g_utente', 'autista', 'autista.*', 'passeggero', 'passeggero.*'],
      ['possiede', 'automobile', 'automobile.*'],
      ['usa', 'viaggio', 'viaggio.*'],
      ['effettua', 'prenotazione', 'prenotazione.*', 'per'],
      ['riguarda', 'feedback', 'feedback.*']
    ]
  },
  vincoli: [
    'Un passeggero non prenota un viaggio che usa una sua auto.',
    'Il feedback esiste solo per prenotazioni accettate di viaggi con data passata.',
    'Il feedback con destinatario `autista` lo scrive il passeggero, quello con destinatario `passeggero` lo scrive l\'autista del viaggio.',
    'Non si prenota un viaggio con `aperto` = falso.',
    'La scadenza della patente è successiva alla data del viaggio.'
  ],
  ristrutturazione: [
    'Generalizzazione `(t,s)`: sostituzione con relazioni. Tre tabelle; la chiave di AUTISTA e di PASSEGGERO è anche chiave esterna verso UTENTE. L\'accorpamento nel padre lascerebbe molte colonne NULL e non permetterebbe di dire che POSSIEDE riguarda solo gli autisti.',
    'L\'attributo composto `caratteristiche` si appiattisce in tre colonne booleane.',
    'FEEDBACK ha l\'identificatore esterno: la chiave primaria è (`codice_prenotazione`, `destinatario`).',
    'Le relazioni 1:N diventano chiavi esterne dal lato N: `automobile.id_autista`, `viaggio.targa`, `prenotazione.id_viaggio`, `prenotazione.id_passeggero`.'
  ],
  ddl: `PRAGMA foreign_keys = ON;

CREATE TABLE utente (
  id_utente      INTEGER PRIMARY KEY,
  cognome        TEXT NOT NULL,
  nome           TEXT NOT NULL,
  email          TEXT NOT NULL UNIQUE,
  telefono       TEXT NOT NULL,
  password_hash  TEXT NOT NULL
);

CREATE TABLE autista (
  id_utente         INTEGER PRIMARY KEY REFERENCES utente(id_utente) ON DELETE CASCADE,
  num_patente       TEXT NOT NULL UNIQUE,
  scadenza_patente  TEXT NOT NULL,          -- 'AAAA-MM-GG'
  foto              TEXT                    -- percorso del file, facoltativo
);

CREATE TABLE passeggero (
  id_utente       INTEGER PRIMARY KEY REFERENCES utente(id_utente) ON DELETE CASCADE,
  tipo_documento  TEXT NOT NULL CHECK (tipo_documento IN ('carta identita', 'patente', 'passaporto')),
  num_documento   TEXT NOT NULL
);

CREATE TABLE automobile (
  targa       TEXT PRIMARY KEY,
  marca       TEXT NOT NULL,
  modello     TEXT NOT NULL,
  colore      TEXT NOT NULL,
  posti       INTEGER NOT NULL CHECK (posti BETWEEN 1 AND 8),
  id_autista  INTEGER NOT NULL REFERENCES autista(id_utente)
);

CREATE TABLE viaggio (
  id_viaggio         INTEGER PRIMARY KEY,
  citta_partenza     TEXT NOT NULL,
  citta_arrivo       TEXT NOT NULL,
  data_ora_partenza  TEXT NOT NULL,         -- 'AAAA-MM-GG hh:mm'
  durata_min         INTEGER NOT NULL CHECK (durata_min > 0),
  contributo         REAL NOT NULL CHECK (contributo >= 0),
  soste              INTEGER NOT NULL DEFAULT 0 CHECK (soste IN (0, 1)),
  bagagli            INTEGER NOT NULL DEFAULT 1 CHECK (bagagli IN (0, 1)),
  animali            INTEGER NOT NULL DEFAULT 0 CHECK (animali IN (0, 1)),
  aperto             INTEGER NOT NULL DEFAULT 1 CHECK (aperto IN (0, 1)),
  targa              TEXT NOT NULL REFERENCES automobile(targa),
  CHECK (citta_partenza <> citta_arrivo)
);

CREATE TABLE prenotazione (
  codice         INTEGER PRIMARY KEY,
  data_ora       TEXT NOT NULL,
  stato          TEXT NOT NULL DEFAULT 'in attesa'
                 CHECK (stato IN ('in attesa', 'accettata', 'rifiutata')),
  id_viaggio     INTEGER NOT NULL REFERENCES viaggio(id_viaggio),
  id_passeggero  INTEGER NOT NULL REFERENCES passeggero(id_utente),
  UNIQUE (id_viaggio, id_passeggero)
);

CREATE TABLE feedback (
  codice_prenotazione  INTEGER NOT NULL REFERENCES prenotazione(codice) ON DELETE CASCADE,
  destinatario         TEXT NOT NULL CHECK (destinatario IN ('autista', 'passeggero')),
  voto                 INTEGER NOT NULL CHECK (voto BETWEEN 1 AND 5),
  giudizio             TEXT,
  data                 TEXT NOT NULL,
  PRIMARY KEY (codice_prenotazione, destinatario)
);

CREATE INDEX idx_automobile_autista ON automobile(id_autista);
CREATE INDEX idx_viaggio_tratta ON viaggio(citta_partenza, citta_arrivo, data_ora_partenza);
CREATE INDEX idx_prenotazione_passeggero ON prenotazione(id_passeggero);`,
  mysql: `CREATE TABLE utente (
  id_utente      INT AUTO_INCREMENT PRIMARY KEY,
  cognome        VARCHAR(60) NOT NULL,
  nome           VARCHAR(60) NOT NULL,
  email          VARCHAR(120) NOT NULL UNIQUE,
  telefono       VARCHAR(20) NOT NULL,
  password_hash  VARCHAR(255) NOT NULL
);

CREATE TABLE autista (
  id_utente         INT PRIMARY KEY,
  num_patente       VARCHAR(20) NOT NULL UNIQUE,
  scadenza_patente  DATE NOT NULL,
  foto              VARCHAR(255),
  FOREIGN KEY (id_utente) REFERENCES utente(id_utente) ON DELETE CASCADE
);

CREATE TABLE passeggero (
  id_utente       INT PRIMARY KEY,
  tipo_documento  ENUM('carta identita', 'patente', 'passaporto') NOT NULL,
  num_documento   VARCHAR(20) NOT NULL,
  FOREIGN KEY (id_utente) REFERENCES utente(id_utente) ON DELETE CASCADE
);

CREATE TABLE automobile (
  targa       CHAR(7) PRIMARY KEY,
  marca       VARCHAR(40) NOT NULL,
  modello     VARCHAR(40) NOT NULL,
  colore      VARCHAR(20) NOT NULL,
  posti       TINYINT NOT NULL CHECK (posti BETWEEN 1 AND 8),
  id_autista  INT NOT NULL,
  FOREIGN KEY (id_autista) REFERENCES autista(id_utente)
);

CREATE TABLE viaggio (
  id_viaggio         INT AUTO_INCREMENT PRIMARY KEY,
  citta_partenza     VARCHAR(60) NOT NULL,
  citta_arrivo       VARCHAR(60) NOT NULL,
  data_ora_partenza  DATETIME NOT NULL,
  durata_min         INT NOT NULL CHECK (durata_min > 0),
  contributo         DECIMAL(6,2) NOT NULL CHECK (contributo >= 0),
  soste              BOOLEAN NOT NULL DEFAULT FALSE,
  bagagli            BOOLEAN NOT NULL DEFAULT TRUE,
  animali            BOOLEAN NOT NULL DEFAULT FALSE,
  aperto             BOOLEAN NOT NULL DEFAULT TRUE,
  targa              CHAR(7) NOT NULL,
  CHECK (citta_partenza <> citta_arrivo),
  FOREIGN KEY (targa) REFERENCES automobile(targa),
  INDEX idx_viaggio_tratta (citta_partenza, citta_arrivo, data_ora_partenza)
);

CREATE TABLE prenotazione (
  codice         INT AUTO_INCREMENT PRIMARY KEY,
  data_ora       DATETIME NOT NULL,
  stato          ENUM('in attesa', 'accettata', 'rifiutata') NOT NULL DEFAULT 'in attesa',
  id_viaggio     INT NOT NULL,
  id_passeggero  INT NOT NULL,
  UNIQUE (id_viaggio, id_passeggero),
  FOREIGN KEY (id_viaggio) REFERENCES viaggio(id_viaggio),
  FOREIGN KEY (id_passeggero) REFERENCES passeggero(id_utente)
);

CREATE TABLE feedback (
  codice_prenotazione  INT NOT NULL,
  destinatario         ENUM('autista', 'passeggero') NOT NULL,
  voto                 TINYINT NOT NULL CHECK (voto BETWEEN 1 AND 5),
  giudizio             TEXT,
  data                 DATE NOT NULL,
  PRIMARY KEY (codice_prenotazione, destinatario),
  FOREIGN KEY (codice_prenotazione) REFERENCES prenotazione(codice) ON DELETE CASCADE
);`,
  dati: `INSERT INTO utente (id_utente, cognome, nome, email, telefono, password_hash) VALUES
  (1, 'Bartolini', 'Anita', 'anita.bartolini@esempio.it', '3331000001', '$2y$10$hashdiprova01'),
  (2, 'Gambetti', 'Raffaele', 'raffaele.gambetti@esempio.it', '3331000002', '$2y$10$hashdiprova02'),
  (3, 'Lazzarini', 'Cecilia', 'cecilia.lazzarini@esempio.it', '3331000003', '$2y$10$hashdiprova03'),
  (4, 'Nanni', 'Tiziano', 'tiziano.nanni@esempio.it', '3331000004', '$2y$10$hashdiprova04'),
  (5, 'Ercolani', 'Emilia', 'emilia.ercolani@esempio.it', '3331000005', '$2y$10$hashdiprova05'),
  (6, 'Zanotti', 'Flavio', 'flavio.zanotti@esempio.it', '3331000006', '$2y$10$hashdiprova06'),
  (7, 'Isolani', 'Gloria', 'gloria.isolani@esempio.it', '3331000007', '$2y$10$hashdiprova07'),
  (8, 'Mengozzi', 'Ivan', 'ivan.mengozzi@esempio.it', '3331000008', '$2y$10$hashdiprova08'),
  (9, 'Fabbrini', 'Lidia', 'lidia.fabbrini@esempio.it', '3331000009', '$2y$10$hashdiprova09'),
  (10, 'Ottaviani', 'Manuel', 'manuel.ottaviani@esempio.it', '3331000010', '$2y$10$hashdiprova10');

INSERT INTO autista (id_utente, num_patente, scadenza_patente, foto) VALUES
  (1, 'RN1234567A', '2031-04-30', 'foto/1.jpg'),
  (2, 'RN2345678B', '2029-09-15', NULL),
  (3, 'BO3456789C', '2033-01-20', 'foto/3.jpg'),
  (4, 'PU4567890D', '2030-06-01', 'foto/4.jpg');

INSERT INTO passeggero (id_utente, tipo_documento, num_documento) VALUES
  (1, 'carta identita', 'CA10000AA'), (4, 'patente', 'PU4567890D'),
  (5, 'carta identita', 'CA10005AE'), (6, 'passaporto', 'YA1000006'),
  (7, 'carta identita', 'CA10007AG'), (8, 'carta identita', 'CA10008AH'),
  (9, 'patente', 'FO9876543Z'), (10, 'carta identita', 'CA10010AL');

INSERT INTO automobile (targa, marca, modello, colore, posti, id_autista) VALUES
  ('FA123KL', 'Fiat', 'Panda', 'bianca', 4, 1),
  ('GB456MN', 'Volkswagen', 'Golf', 'grigia', 4, 1),
  ('EZ789PQ', 'Toyota', 'Yaris', 'rossa', 4, 2),
  ('FC321RS', 'Peugeot', '308', 'blu', 4, 3),
  ('GD654TU', 'Dacia', 'Sandero', 'nera', 4, 4);

INSERT INTO viaggio (id_viaggio, citta_partenza, citta_arrivo, data_ora_partenza, durata_min, contributo, soste, bagagli, animali, aperto, targa) VALUES
  (1, 'Rimini', 'Bologna', '2027-01-20 07:30', 80, 8.00, 0, 1, 0, 1, 'FA123KL'),
  (2, 'Rimini', 'Bologna', '2027-01-20 08:15', 85, 7.50, 1, 1, 1, 1, 'EZ789PQ'),
  (3, 'Rimini', 'Bologna', '2027-01-20 17:00', 80, 8.00, 0, 0, 0, 0, 'FC321RS'),
  (4, 'Rimini', 'Bologna', '2027-01-21 07:30', 80, 8.00, 0, 1, 0, 1, 'FA123KL'),
  (5, 'Cesena', 'Milano', '2026-10-03 06:00', 210, 22.00, 1, 1, 0, 0, 'GB456MN'),
  (6, 'Rimini', 'Firenze', '2026-10-10 09:00', 150, 15.00, 1, 1, 0, 0, 'EZ789PQ'),
  (7, 'Bologna', 'Rimini', '2026-11-05 18:00', 80, 8.00, 0, 1, 0, 0, 'FC321RS'),
  (8, 'Pesaro', 'Roma', '2026-11-20 07:00', 260, 25.00, 1, 1, 1, 0, 'GD654TU');

INSERT INTO prenotazione (codice, data_ora, stato, id_viaggio, id_passeggero) VALUES
  (101, '2026-09-20 10:00', 'accettata', 5, 5),
  (102, '2026-09-21 11:00', 'accettata', 5, 6),
  (103, '2026-09-22 12:00', 'rifiutata', 5, 7),
  (104, '2026-10-01 09:00', 'accettata', 6, 5),
  (105, '2026-10-02 09:30', 'accettata', 6, 8),
  (106, '2026-11-01 08:00', 'accettata', 7, 6),
  (107, '2026-11-02 08:00', 'accettata', 7, 9),
  (108, '2026-11-10 20:00', 'accettata', 8, 1),
  (109, '2026-11-11 20:00', 'accettata', 8, 10),
  (110, '2026-12-01 10:00', 'accettata', 1, 5),
  (111, '2026-12-02 10:00', 'in attesa', 1, 6),
  (112, '2026-12-03 10:00', 'in attesa', 1, 8),
  (113, '2026-12-03 11:00', 'in attesa', 1, 7),
  (114, '2026-12-04 12:00', 'accettata', 2, 9),
  (115, '2026-12-05 12:00', 'accettata', 3, 10);

INSERT INTO feedback (codice_prenotazione, destinatario, voto, giudizio, data) VALUES
  (101, 'autista', 5, 'Puntuale, guida tranquilla', '2026-10-04'),
  (101, 'passeggero', 4, 'Gentile, cinque minuti di ritardo', '2026-10-04'),
  (102, 'autista', 4, NULL, '2026-10-05'),
  (102, 'passeggero', 2, 'In ritardo di venti minuti', '2026-10-04'),
  (104, 'autista', 5, 'Viaggio perfetto', '2026-10-11'),
  (104, 'passeggero', 5, NULL, '2026-10-11'),
  (105, 'passeggero', 3, 'Bagaglio più grande del previsto', '2026-10-11'),
  (106, 'autista', 3, 'Musica troppo alta', '2026-11-06'),
  (106, 'passeggero', 4, NULL, '2026-11-06'),
  (107, 'passeggero', 5, 'Puntualissima', '2026-11-06'),
  (108, 'autista', 4, 'Auto pulita', '2026-11-21'),
  (108, 'passeggero', 5, NULL, '2026-11-21'),
  (109, 'passeggero', 4, NULL, '2026-11-22');`,
  query: [
    { id: 'a', testo: 'Data una tratta e una data, elencare gli autisti che offrono viaggi ancora aperti, in ordine di orario, con i dati dell\'auto e il contributo richiesto (esempio: da Rimini a Bologna il 20 gennaio 2027).',
      sql: `SELECT v.data_ora_partenza, u.cognome, u.nome,
       a.marca, a.modello, a.colore, v.contributo
FROM viaggio AS v
  JOIN automobile AS a ON a.targa = v.targa
  JOIN utente AS u ON u.id_utente = a.id_autista
WHERE v.citta_partenza = 'Rimini'
  AND v.citta_arrivo = 'Bologna'
  AND date(v.data_ora_partenza) = '2027-01-20'
  AND v.aperto = 1
ORDER BY v.data_ora_partenza;`,
      spiegazione: ['L\'autista si raggiunge passando dall\'auto: è la conseguenza dell\'ipotesi 3. Tratta e data sono i parametri che la pagina di ricerca passa alla query.', 'Il viaggio delle 17:00 non compare perché l\'autista ha chiuso le prenotazioni.'],
      mysql: 'al posto di `date(v.data_ora_partenza)` si scrive `DATE(v.data_ora_partenza)`; la colonna `aperto` è BOOLEAN e si confronta con TRUE.' },
    { id: 'b', testo: 'Dato il codice di una prenotazione accettata, estrarre i dati per l\'email di promemoria al passeggero (esempio: prenotazione 110).',
      sql: `SELECT up.nome, up.email,
       v.citta_partenza, v.citta_arrivo, v.data_ora_partenza, v.contributo,
       ua.cognome AS cognome_autista, ua.nome AS nome_autista, ua.telefono AS telefono_autista,
       a.marca, a.modello, a.colore, a.targa
FROM prenotazione AS p
  JOIN utente AS up ON up.id_utente = p.id_passeggero
  JOIN viaggio AS v ON v.id_viaggio = p.id_viaggio
  JOIN automobile AS a ON a.targa = v.targa
  JOIN utente AS ua ON ua.id_utente = a.id_autista
WHERE p.codice = 110
  AND p.stato = 'accettata';`,
      spiegazione: ['La tabella `utente` compare due volte con alias diversi: una per il passeggero (`up`), una per l\'autista (`ua`). È il punto che molti sbagliano.', 'Il filtro sullo stato evita di mandare il promemoria per una prenotazione rifiutata.'] },
    { id: 'c', testo: 'Per un viaggio, elencare i passeggeri che lo hanno prenotato con il voto medio dei feedback che hanno ricevuto, solo se supera una soglia scelta dall\'autista (esempio: viaggio 1, soglia 3).',
      sql: `SELECT u.id_utente, u.cognome, u.nome,
       ROUND(AVG(f.voto), 2) AS voto_medio,
       COUNT(*) AS n_feedback
FROM prenotazione AS p
  JOIN utente AS u ON u.id_utente = p.id_passeggero
  JOIN prenotazione AS storico ON storico.id_passeggero = p.id_passeggero
  JOIN feedback AS f ON f.codice_prenotazione = storico.codice
                    AND f.destinatario = 'passeggero'
WHERE p.id_viaggio = 1
GROUP BY u.id_utente, u.cognome, u.nome
HAVING AVG(f.voto) > 3
ORDER BY voto_medio DESC;`,
      spiegazione: ['Servono due copie di `prenotazione`: `p` trova chi ha prenotato il viaggio 1, `storico` raccoglie tutte le prenotazioni passate dello stesso passeggero, da cui arrivano i feedback ricevuti.', 'La soglia sta in HAVING perché riguarda un valore aggregato: in WHERE darebbe errore.', 'Un passeggero senza feedback non compare: per mostrarlo con «nessun voto» servirebbe un LEFT JOIN e un HAVING che accetti il NULL.'] },
    { id: 'd', testo: 'Non richiesta come query a sé, ma serve alla pagina di ricerca: voto medio e numero di feedback ricevuti da ogni autista.',
      sql: `SELECT u.cognome, u.nome,
       ROUND(AVG(f.voto), 2) AS voto_medio,
       COUNT(f.voto) AS n_feedback
FROM autista AS au
  JOIN utente AS u ON u.id_utente = au.id_utente
  LEFT JOIN automobile AS a ON a.id_autista = au.id_utente
  LEFT JOIN viaggio AS v ON v.targa = a.targa
  LEFT JOIN prenotazione AS p ON p.id_viaggio = v.id_viaggio
  LEFT JOIN feedback AS f ON f.codice_prenotazione = p.codice
                         AND f.destinatario = 'autista'
GROUP BY au.id_utente, u.cognome, u.nome
ORDER BY voto_medio DESC;`,
      spiegazione: ['Con i LEFT JOIN compaiono anche gli autisti senza feedback, con voto medio NULL. `COUNT(f.voto)` conta solo i feedback presenti, `COUNT(*)` conterebbe anche le righe vuote.'] }
  ],
  web: [
    'Pagine pubbliche: registrazione (con scelta autista, passeggero o entrambi), accesso, ricerca dei viaggi per tratta e data (query a) con il voto medio dell\'autista (query d).',
    'Area dell\'autista: le sue auto, nuovo viaggio, elenco delle prenotazioni di un viaggio con il voto medio dei passeggeri (query c) e i pulsanti «accetta» e «rifiuta», chiusura delle prenotazioni.',
    'Area del passeggero: le sue prenotazioni con lo stato, il feedback dopo il viaggio.',
    'Promemoria: uno script lanciato ogni giorno dal server (cron) esegue la query b per i viaggi del giorno dopo e invia le email.',
    'Sicurezza: password con `password_hash`, query con parametri (PDO), controllo lato server che chi accetta una prenotazione sia davvero l\'autista del viaggio.'
  ],
  php: `<?php
// ricerca.php: viaggi aperti per tratta e data (query a)
require 'connessione.php';            // crea $pdo con PDO::ERRMODE_EXCEPTION
$sql = "SELECT v.id_viaggio, v.data_ora_partenza, u.cognome, u.nome,
               a.marca, a.modello, a.colore, v.contributo
        FROM viaggio v
          JOIN automobile a ON a.targa = v.targa
          JOIN utente u ON u.id_utente = a.id_autista
        WHERE v.citta_partenza = ? AND v.citta_arrivo = ?
          AND DATE(v.data_ora_partenza) = ? AND v.aperto = TRUE
        ORDER BY v.data_ora_partenza";
$st = $pdo->prepare($sql);
$st->execute([$_GET['da'] ?? '', $_GET['a'] ?? '', $_GET['data'] ?? '']);
foreach ($st as $v) {
    $autista = htmlspecialchars($v['nome'] . ' ' . $v['cognome']);
    $auto = htmlspecialchars("$v[marca] $v[modello] ($v[colore])");
    echo "<li>{$v['data_ora_partenza']} · $autista · $auto · € {$v['contributo']}
          <a href=\\"prenota.php?viaggio={$v['id_viaggio']}\\">Prenota</a></li>";
}`,
  client: {
    titolo: 'Il modulo di ricerca (lato client)',
    lang: 'html',
    code: `<!-- ricerca.html: il passeggero cerca i viaggi per tratta e data -->
<form action="ricerca.php" method="get">
  <label>Partenza <input name="da" required></label>
  <label>Arrivo <input name="a" required></label>
  <label>Data <input type="date" name="data" required></label>
  <button type="submit">Cerca viaggi</button>
</form>`
  },
  secondaParte: [
    { n: 'I', testo: 'posti massimi per viaggio, posti liberi e prenotazioni in attesa calcolati dal sistema, con la pagina relativa.',
      cenno: 'Si aggiunge `posti_offerti` a VIAGGIO (al più i posti dell\'auto). I posti liberi non si memorizzano: sono `posti_offerti` meno il conteggio delle prenotazioni accettate. L\'accettazione va fatta in una transazione che ricontrolla il conteggio.' },
    { n: 'II', testo: 'una relazione tecnica sull\'applicazione per il committente.', cenno: 'Architettura a tre livelli, scelte del DBMS, sicurezza, costi e tempi; linguaggio comprensibile a chi non è tecnico.' },
    { n: 'III', testo: 'su uno schema film, attore e recita: come memorizzare la foto, DDL con vincolo sul genere e chiavi esterne, indici.', cenno: 'Percorso del file in una colonna testuale (più leggero di un BLOB), `CHECK (genere IN (...))`, FK composte nella tabella della recita, indice sulla FK verso l\'attore.' },
    { n: 'IV', testo: 'punti critici della fruizione da desktop e da smartphone.', cenno: 'Design responsivo, form brevi, geolocalizzazione per la città di partenza.' }
  ],
  sfide: [
    'Elencare i viaggi già svolti in cui almeno un passeggero è stato rifiutato.',
    'Per ogni città di partenza, contare i viaggi offerti e calcolare il contributo medio.',
    'Trovare gli utenti che sono sia autisti sia passeggeri e che hanno viaggiato almeno una volta come passeggeri.'
  ]
});
