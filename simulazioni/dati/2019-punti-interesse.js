/* Simulazione 2019 ordinaria — punti di interesse di una città d'arte (file MIM AB42_ORD19). Parte dati. */
SIM.aggiungi({
  slug: '2019-punti-interesse',
  anno: 2019, sessione: 'ordinaria', codice: '', disciplina: 'Informatica e Sistemi e reti',
  titolo: 'Contenuti multimediali sui punti di interesse di una città d\'arte',
  fonte: 'https://www.istruzione.it/esame_di_stato/201819/Istituti%20tecnici/Ordinaria/AB42_ORD19.pdf',
  copia: 'https://www.tuttoscuola.com/content//uploads/2019/06/informatica.pdf',
  sintesi: [
    'L\'assessorato al turismo di una città d\'arte prepara pagine web multimediali sui punti di interesse (POI) monumentali e artistici. Ogni POI ha una pagina di base, con un video breve in italiano sottotitolato in inglese e fino a tre immagini con didascalia in italiano e in inglese, e una pagina avanzata, con un video lungo e una galleria di una ventina di immagini descritte, disponibile in una di sette lingue.',
    'Agli InfoPoint il visitatore compra un biglietto valido un giorno, con una password, scegliendo tra tre tariffe: base (solo pagine di base), intermedia (pagine avanzate di tre POI a scelta) e piena (tutte le pagine avanzate). Riceve un minitablet lasciando un documento o una carta di credito come garanzia. Le pagine di un POI si aprono solo quando il tablet è vicino al POI.',
    'La traccia è mista: una parte riguarda la rete e i server (Sistemi e reti). Qui si svolge solo la parte dati.'
  ],
  richieste: [
    'infrastruttura di rete e server, comunicazione con i tablet, limitazione per prossimità (parte di Sistemi e reti, non svolta qui);',
    'modello concettuale e logico della base di dati;',
    'pagine web per la tariffa base, con il codice di una parte;',
    'analisi di massima della gestione delle tre tariffe, della scelta dei tre POI e della lingua.',
    'La prima parte non chiede né DDL né query: quelli qui sotto servono alle pagine e completano lo svolgimento.'
  ],
  analisi: [
    { titolo: 'Due mondi nello stesso schema', testo: ['Da una parte i contenuti (POI, video, immagini, lingue), dall\'altra la vendita (biglietti, tariffe, InfoPoint, tablet). Il ponte tra i due è il biglietto, che dice quali POI si possono vedere e in che lingua.'] },
    { titolo: 'I contenuti multilingua', testo: ['Una didascalia esiste in più lingue: il testo non è un attributo dell\'immagine ma della coppia (immagine, lingua). Diventa l\'attributo `testo` di una relazione N:N tra IMMAGINE e LINGUA.', 'Il video ha una lingua dell\'audio (relazione 1:N) e può avere sottotitoli in più lingue (N:N).'] },
    { titolo: 'Base o avanzato', testo: ['Video e immagini della pagina di base e di quella avanzata hanno gli stessi dati: basta un attributo `livello`. Una generalizzazione non aggiungerebbe attributi né relazioni diverse.'] },
    { titolo: 'Le tre tariffe', testo: ['La tariffa è un elenco con un prezzo che può cambiare: entità TARIFFA. I tre POI della tariffa intermedia sono una relazione N:N tra BIGLIETTO e POI con cardinalità massima 3 lato biglietto.', '«Esattamente tre per l\'intermedia, nessuno per le altre» non si scrive con le cardinalità: è un vincolo esterno, da controllare nell\'applicazione o con un trigger.'] },
    { titolo: 'La garanzia', testo: ['Il numero della carta di credito non va memorizzato in chiaro: chi lo conserva deve rispettare le regole del circuito di pagamento. Si registra il tipo di garanzia e un riferimento (numero del documento, oppure codice di autorizzazione del POS).'] }
  ],
  ipotesi: [
    'Ogni POI ha un video di base in italiano con sottotitoli in inglese e un video avanzato per ciascuna lingua disponibile.',
    'Le immagini di base sono al più tre per POI; la didascalia e la descrizione si memorizzano nello stesso modo, una per lingua.',
    'Il biglietto vale per la data di emissione; la password è memorizzata solo come hash.',
    'La lingua si sceglie all\'acquisto ed è obbligatoria per le tariffe intermedia e piena.',
    'Ogni biglietto ha un tablet; il tablet ha un numero di serie unico e passa di mano in mano nei giorni.',
    'La posizione del POI (latitudine e longitudine) serve al controllo di prossimità, fatto dall\'applicazione.'
  ],
  er: {
    caption: 'Punti di interesse: schema E/R',
    model: {
      entita: [
        { id: 'video', nome: 'VIDEO', x: 200, y: 100, lato: 'n', attributi: [
          { id: 'video.id_video', nome: 'id_video', card: '1,1', id_interno: true },
          { id: 'video.file', nome: 'file', card: '1,1' }, { id: 'video.durata_sec', nome: 'durata_sec', card: '1,1' },
          { id: 'video.livello', nome: 'livello', card: '1,1' }],
          identificatore: { attributi: ['video.id_video'] } },
        { id: 'poi', nome: 'POI', x: 720, y: 100, lato: 'n', attributi: [
          { id: 'poi.id_poi', nome: 'id_poi', card: '1,1', id_interno: true },
          { id: 'poi.nome', nome: 'nome', card: '1,1' }, { id: 'poi.tipo', nome: 'tipo', card: '1,1' },
          { id: 'poi.indirizzo', nome: 'indirizzo', card: '1,1' },
          { id: 'poi.latitudine', nome: 'latitudine', card: '1,1' }, { id: 'poi.longitudine', nome: 'longitudine', card: '1,1' }],
          identificatore: { attributi: ['poi.id_poi'] } },
        { id: 'lingua', nome: 'LINGUA', x: 200, y: 500, lato: 'w', attributi: [
          { id: 'lingua.codice', nome: 'codice', card: '1,1', id_interno: true },
          { id: 'lingua.nome', nome: 'nome', card: '1,1' }],
          identificatore: { attributi: ['lingua.codice'] } },
        { id: 'immagine', nome: 'IMMAGINE', x: 720, y: 500, lato: 's', attributi: [
          { id: 'immagine.id_immagine', nome: 'id_immagine', card: '1,1', id_interno: true },
          { id: 'immagine.file', nome: 'file', card: '1,1' }, { id: 'immagine.livello', nome: 'livello', card: '1,1' }],
          identificatore: { attributi: ['immagine.id_immagine'] } },
        { id: 'biglietto', nome: 'BIGLIETTO', x: 1240, y: 500, lato: 'e', attributi: [
          { id: 'biglietto.id_biglietto', nome: 'id_biglietto', card: '1,1', id_interno: true },
          { id: 'biglietto.data', nome: 'data', card: '1,1' }, { id: 'biglietto.password_hash', nome: 'password_hash', card: '1,1' },
          { id: 'biglietto.tipo_garanzia', nome: 'tipo_garanzia', card: '1,1' },
          { id: 'biglietto.rif_garanzia', nome: 'rif_garanzia', card: '1,1' },
          { id: 'biglietto.restituito', nome: 'restituito', card: '1,1' }],
          identificatore: { attributi: ['biglietto.id_biglietto'] } },
        { id: 'tariffa', nome: 'TARIFFA', x: 1240, y: 100, lato: 'e', attributi: [
          { id: 'tariffa.codice', nome: 'codice', card: '1,1', id_interno: true },
          { id: 'tariffa.nome', nome: 'nome', card: '1,1' }, { id: 'tariffa.prezzo', nome: 'prezzo', card: '1,1' }],
          identificatore: { attributi: ['tariffa.codice'] } },
        { id: 'tablet', nome: 'TABLET', x: 1240, y: 860, lato: 'e', attributi: [
          { id: 'tablet.id_tablet', nome: 'id_tablet', card: '1,1', id_interno: true },
          { id: 'tablet.seriale', nome: 'seriale', card: '1,1' }],
          identificatore: { attributi: ['tablet.id_tablet'] } },
        { id: 'infopoint', nome: 'INFOPOINT', x: 720, y: 860, lato: 's', attributi: [
          { id: 'infopoint.id_infopoint', nome: 'id_infopoint', card: '1,1', id_interno: true },
          { id: 'infopoint.nome', nome: 'nome', card: '1,1' }, { id: 'infopoint.indirizzo', nome: 'indirizzo', card: '1,1' }],
          identificatore: { attributi: ['infopoint.id_infopoint'] } }
      ],
      relazioni: [
        { id: 'video_di', nome: 'VIDEO_DI', x: 460, y: 100, attributi: [], rami: [
          { entita: 'video', min: 1, max: 1 }, { entita: 'poi', min: 2, max: 'N' }] },
        { id: 'audio', nome: 'AUDIO', x: 90, y: 300, attributi: [], rami: [
          { entita: 'video', min: 1, max: 1 }, { entita: 'lingua', min: 0, max: 'N' }] },
        { id: 'sottotitoli', nome: 'SOTTOTITOLI', x: 320, y: 300, attributi: [], rami: [
          { entita: 'video', min: 0, max: 'N' }, { entita: 'lingua', min: 0, max: 'N' }] },
        { id: 'immagine_di', nome: 'IMMAGINE_DI', x: 720, y: 300, attributi: [], rami: [
          { entita: 'immagine', min: 1, max: 1 }, { entita: 'poi', min: 1, max: 'N' }] },
        { id: 'descrizione', nome: 'DESCRIZIONE', x: 460, y: 500, attributi: [
          { id: 'descrizione.testo', nome: 'testo', card: '1,1' }], rami: [
          { entita: 'lingua', min: 0, max: 'N' }, { entita: 'immagine', min: 1, max: 'N' }] },
        { id: 'poi_scelti', nome: 'POI_SCELTI', x: 980, y: 300, attributi: [], rami: [
          { entita: 'poi', min: 0, max: 'N' }, { entita: 'biglietto', min: 0, max: 3 }] },
        { id: 'con_tariffa', nome: 'CON_TARIFFA', x: 1240, y: 300, attributi: [], rami: [
          { entita: 'biglietto', min: 1, max: 1 }, { entita: 'tariffa', min: 0, max: 'N' }] },
        { id: 'lingua_scelta', nome: 'LINGUA_SCELTA', x: 460, y: 700, attributi: [], rami: [
          { entita: 'lingua', min: 0, max: 'N' }, { entita: 'biglietto', min: 0, max: 1 }] },
        { id: 'venduto_da', nome: 'VENDUTO_DA', x: 980, y: 860, attributi: [], rami: [
          { entita: 'biglietto', min: 1, max: 1 }, { entita: 'infopoint', min: 0, max: 'N' }] },
        { id: 'assegnato', nome: 'ASSEGNATO', x: 1240, y: 690, attributi: [], rami: [
          { entita: 'biglietto', min: 1, max: 1 }, { entita: 'tablet', min: 0, max: 'N' }] }
      ],
      generalizzazioni: [],
      vincoli: []
    },
    steps: [
      ['poi', 'poi.*', 'video', 'video.*', 'video_di'],
      ['lingua', 'lingua.*', 'audio', 'sottotitoli'],
      ['immagine', 'immagine.*', 'immagine_di', 'descrizione', 'descrizione.*'],
      ['biglietto', 'biglietto.*', 'tariffa', 'tariffa.*', 'con_tariffa'],
      ['poi_scelti', 'lingua_scelta'],
      ['infopoint', 'infopoint.*', 'venduto_da', 'tablet', 'tablet.*', 'assegnato']
    ]
  },
  vincoli: [
    'Un POI ha esattamente un video di base, in italiano e con sottotitoli in inglese.',
    'Le immagini di base di un POI sono al più tre e hanno la didascalia in italiano e in inglese.',
    'Un biglietto con tariffa intermedia ha esattamente tre POI scelti; con le altre tariffe nessuno.',
    'La lingua scelta manca solo per la tariffa base.',
    'Un tablet non è assegnato a due biglietti non restituiti nello stesso giorno.'
  ],
  ristrutturazione: [
    'Non ci sono generalizzazioni: base e avanzato restano un attributo `livello` con un CHECK.',
    'SOTTOTITOLI, DESCRIZIONE e POI_SCELTI sono N:N e diventano tabelle; DESCRIZIONE porta con sé l\'attributo `testo`.',
    'LINGUA_SCELTA è 1:N con partecipazione facoltativa del biglietto: diventa una chiave esterna che può essere NULL (`biglietto.codice_lingua`).',
    'LINGUA e TARIFFA hanno chiavi naturali brevi: il codice ISO della lingua (`it`, `en`) e la lettera della tariffa.'
  ],
  ddl: `PRAGMA foreign_keys = ON;

CREATE TABLE lingua (
  codice  TEXT PRIMARY KEY CHECK (length(codice) = 2),   -- ISO 639-1
  nome    TEXT NOT NULL UNIQUE
);

CREATE TABLE poi (
  id_poi       INTEGER PRIMARY KEY,
  nome         TEXT NOT NULL UNIQUE,
  tipo         TEXT NOT NULL CHECK (tipo IN ('monumentale', 'artistico')),
  indirizzo    TEXT NOT NULL,
  latitudine   REAL NOT NULL CHECK (latitudine BETWEEN -90 AND 90),
  longitudine  REAL NOT NULL CHECK (longitudine BETWEEN -180 AND 180)
);

CREATE TABLE video (
  id_video       INTEGER PRIMARY KEY,
  file           TEXT NOT NULL,
  durata_sec     INTEGER NOT NULL CHECK (durata_sec > 0),
  livello        TEXT NOT NULL CHECK (livello IN ('base', 'avanzato')),
  id_poi         INTEGER NOT NULL REFERENCES poi(id_poi) ON DELETE CASCADE,
  codice_lingua  TEXT NOT NULL REFERENCES lingua(codice)          -- lingua dell'audio
);

CREATE TABLE sottotitoli (
  id_video       INTEGER NOT NULL REFERENCES video(id_video) ON DELETE CASCADE,
  codice_lingua  TEXT NOT NULL REFERENCES lingua(codice),
  PRIMARY KEY (id_video, codice_lingua)
);

CREATE TABLE immagine (
  id_immagine  INTEGER PRIMARY KEY,
  file         TEXT NOT NULL,
  livello      TEXT NOT NULL CHECK (livello IN ('base', 'avanzato')),
  id_poi       INTEGER NOT NULL REFERENCES poi(id_poi) ON DELETE CASCADE
);

CREATE TABLE descrizione (
  id_immagine    INTEGER NOT NULL REFERENCES immagine(id_immagine) ON DELETE CASCADE,
  codice_lingua  TEXT NOT NULL REFERENCES lingua(codice),
  testo          TEXT NOT NULL,
  PRIMARY KEY (id_immagine, codice_lingua)
);

CREATE TABLE tariffa (
  codice  TEXT PRIMARY KEY CHECK (codice IN ('B', 'I', 'P')),
  nome    TEXT NOT NULL UNIQUE,
  prezzo  REAL NOT NULL CHECK (prezzo >= 0)
);

CREATE TABLE infopoint (
  id_infopoint  INTEGER PRIMARY KEY,
  nome          TEXT NOT NULL,
  indirizzo     TEXT NOT NULL
);

CREATE TABLE tablet (
  id_tablet  INTEGER PRIMARY KEY,
  seriale    TEXT NOT NULL UNIQUE
);

CREATE TABLE biglietto (
  id_biglietto    INTEGER PRIMARY KEY,
  data            TEXT NOT NULL,                     -- 'AAAA-MM-GG'
  password_hash   TEXT NOT NULL,
  tipo_garanzia   TEXT NOT NULL CHECK (tipo_garanzia IN ('documento', 'carta')),
  rif_garanzia    TEXT NOT NULL,                     -- numero del documento o codice di autorizzazione
  restituito      INTEGER NOT NULL DEFAULT 0 CHECK (restituito IN (0, 1)),
  codice_tariffa  TEXT NOT NULL REFERENCES tariffa(codice),
  id_infopoint    INTEGER NOT NULL REFERENCES infopoint(id_infopoint),
  id_tablet       INTEGER NOT NULL REFERENCES tablet(id_tablet),
  codice_lingua   TEXT REFERENCES lingua(codice),     -- NULL per la tariffa base
  CHECK ((codice_tariffa = 'B') = (codice_lingua IS NULL))
);

CREATE TABLE poi_scelti (
  id_biglietto  INTEGER NOT NULL REFERENCES biglietto(id_biglietto) ON DELETE CASCADE,
  id_poi        INTEGER NOT NULL REFERENCES poi(id_poi),
  PRIMARY KEY (id_biglietto, id_poi)
);

CREATE INDEX idx_video_poi ON video(id_poi);
CREATE INDEX idx_immagine_poi ON immagine(id_poi);
CREATE INDEX idx_biglietto_data ON biglietto(data);`,
  mysql: `CREATE TABLE lingua (
  codice  CHAR(2) PRIMARY KEY,
  nome    VARCHAR(40) NOT NULL UNIQUE
);

CREATE TABLE poi (
  id_poi       INT AUTO_INCREMENT PRIMARY KEY,
  nome         VARCHAR(100) NOT NULL UNIQUE,
  tipo         ENUM('monumentale', 'artistico') NOT NULL,
  indirizzo    VARCHAR(150) NOT NULL,
  latitudine   DECIMAL(9,6) NOT NULL CHECK (latitudine BETWEEN -90 AND 90),
  longitudine  DECIMAL(9,6) NOT NULL CHECK (longitudine BETWEEN -180 AND 180)
);

CREATE TABLE video (
  id_video       INT AUTO_INCREMENT PRIMARY KEY,
  file           VARCHAR(255) NOT NULL,
  durata_sec     INT NOT NULL CHECK (durata_sec > 0),
  livello        ENUM('base', 'avanzato') NOT NULL,
  id_poi         INT NOT NULL,
  codice_lingua  CHAR(2) NOT NULL,
  FOREIGN KEY (id_poi) REFERENCES poi(id_poi) ON DELETE CASCADE,
  FOREIGN KEY (codice_lingua) REFERENCES lingua(codice)
);

CREATE TABLE sottotitoli (
  id_video       INT NOT NULL,
  codice_lingua  CHAR(2) NOT NULL,
  PRIMARY KEY (id_video, codice_lingua),
  FOREIGN KEY (id_video) REFERENCES video(id_video) ON DELETE CASCADE,
  FOREIGN KEY (codice_lingua) REFERENCES lingua(codice)
);

CREATE TABLE immagine (
  id_immagine  INT AUTO_INCREMENT PRIMARY KEY,
  file         VARCHAR(255) NOT NULL,
  livello      ENUM('base', 'avanzato') NOT NULL,
  id_poi       INT NOT NULL,
  FOREIGN KEY (id_poi) REFERENCES poi(id_poi) ON DELETE CASCADE
);

CREATE TABLE descrizione (
  id_immagine    INT NOT NULL,
  codice_lingua  CHAR(2) NOT NULL,
  testo          TEXT NOT NULL,
  PRIMARY KEY (id_immagine, codice_lingua),
  FOREIGN KEY (id_immagine) REFERENCES immagine(id_immagine) ON DELETE CASCADE,
  FOREIGN KEY (codice_lingua) REFERENCES lingua(codice)
);

CREATE TABLE tariffa (
  codice  CHAR(1) PRIMARY KEY CHECK (codice IN ('B', 'I', 'P')),
  nome    VARCHAR(20) NOT NULL UNIQUE,
  prezzo  DECIMAL(6,2) NOT NULL CHECK (prezzo >= 0)
);

CREATE TABLE infopoint (
  id_infopoint  INT AUTO_INCREMENT PRIMARY KEY,
  nome          VARCHAR(80) NOT NULL,
  indirizzo     VARCHAR(150) NOT NULL
);

CREATE TABLE tablet (
  id_tablet  INT AUTO_INCREMENT PRIMARY KEY,
  seriale    VARCHAR(40) NOT NULL UNIQUE
);

CREATE TABLE biglietto (
  id_biglietto    INT AUTO_INCREMENT PRIMARY KEY,
  data            DATE NOT NULL,
  password_hash   VARCHAR(255) NOT NULL,
  tipo_garanzia   ENUM('documento', 'carta') NOT NULL,
  rif_garanzia    VARCHAR(40) NOT NULL,
  restituito      BOOLEAN NOT NULL DEFAULT FALSE,
  codice_tariffa  CHAR(1) NOT NULL,
  id_infopoint    INT NOT NULL,
  id_tablet       INT NOT NULL,
  codice_lingua   CHAR(2) NULL,
  CHECK ((codice_tariffa = 'B') = (codice_lingua IS NULL)),
  INDEX idx_biglietto_data (data),
  FOREIGN KEY (codice_tariffa) REFERENCES tariffa(codice),
  FOREIGN KEY (id_infopoint) REFERENCES infopoint(id_infopoint),
  FOREIGN KEY (id_tablet) REFERENCES tablet(id_tablet),
  FOREIGN KEY (codice_lingua) REFERENCES lingua(codice)
);

CREATE TABLE poi_scelti (
  id_biglietto  INT NOT NULL,
  id_poi        INT NOT NULL,
  PRIMARY KEY (id_biglietto, id_poi),
  FOREIGN KEY (id_biglietto) REFERENCES biglietto(id_biglietto) ON DELETE CASCADE,
  FOREIGN KEY (id_poi) REFERENCES poi(id_poi)
);`,
  dati: `INSERT INTO lingua (codice, nome) VALUES
  ('it', 'italiano'), ('en', 'inglese'), ('fr', 'francese'), ('de', 'tedesco'),
  ('es', 'spagnolo'), ('zh', 'cinese'), ('ja', 'giapponese');

INSERT INTO poi (id_poi, nome, tipo, indirizzo, latitudine, longitudine) VALUES
  (1, 'Arco d''Augusto', 'monumentale', 'Corso d''Augusto 1', 44.0563, 12.5730),
  (2, 'Ponte di Tiberio', 'monumentale', 'Corso d''Augusto 245', 44.0627, 12.5627),
  (3, 'Tempio Malatestiano', 'artistico', 'Via IV Novembre 35', 44.0597, 12.5689),
  (4, 'Castel Sismondo', 'monumentale', 'Piazza Malatesta', 44.0605, 12.5633);

INSERT INTO video (id_video, file, durata_sec, livello, id_poi, codice_lingua) VALUES
  (1, 'video/arco-base.mp4', 90, 'base', 1, 'it'),
  (2, 'video/ponte-base.mp4', 85, 'base', 2, 'it'),
  (3, 'video/tempio-base.mp4', 100, 'base', 3, 'it'),
  (4, 'video/castel-base.mp4', 95, 'base', 4, 'it'),
  (5, 'video/arco-avanzato-it.mp4', 600, 'avanzato', 1, 'it'),
  (6, 'video/arco-avanzato-en.mp4', 600, 'avanzato', 1, 'en'),
  (7, 'video/tempio-avanzato-de.mp4', 720, 'avanzato', 3, 'de'),
  (8, 'video/tempio-avanzato-it.mp4', 720, 'avanzato', 3, 'it');

INSERT INTO sottotitoli (id_video, codice_lingua) VALUES
  (1, 'en'), (2, 'en'), (3, 'en'), (4, 'en'), (5, 'en'), (8, 'fr');

INSERT INTO immagine (id_immagine, file, livello, id_poi) VALUES
  (1, 'img/arco-1.jpg', 'base', 1), (2, 'img/arco-2.jpg', 'base', 1), (3, 'img/arco-3.jpg', 'base', 1),
  (4, 'img/ponte-1.jpg', 'base', 2), (5, 'img/tempio-1.jpg', 'base', 3), (6, 'img/tempio-2.jpg', 'base', 3),
  (7, 'img/arco-av-1.jpg', 'avanzato', 1), (8, 'img/tempio-av-1.jpg', 'avanzato', 3);

INSERT INTO descrizione (id_immagine, codice_lingua, testo) VALUES
  (1, 'it', 'L''arco visto dal corso'), (1, 'en', 'The arch from the main street'),
  (2, 'it', 'Il fregio con le divinità'), (2, 'en', 'The frieze with the gods'),
  (3, 'it', 'L''arco di notte'),
  (4, 'it', 'Il ponte sul porto canale'), (4, 'en', 'The bridge over the canal harbour'),
  (5, 'it', 'La facciata incompiuta'), (5, 'en', 'The unfinished facade'),
  (6, 'it', 'Le cappelle laterali'), (6, 'en', 'The side chapels'),
  (7, 'it', 'Particolare dei capitelli'), (7, 'en', 'Detail of the capitals'),
  (8, 'de', 'Die Fassade von Alberti'), (8, 'it', 'La facciata di Alberti');

INSERT INTO tariffa (codice, nome, prezzo) VALUES ('B', 'base', 5.00), ('I', 'intermedia', 9.00), ('P', 'piena', 14.00);

INSERT INTO infopoint (id_infopoint, nome, indirizzo) VALUES
  (1, 'InfoPoint Stazione', 'Piazzale Cesare Battisti'), (2, 'InfoPoint Marina', 'Piazzale Fellini');

INSERT INTO tablet (id_tablet, seriale) VALUES
  (1, 'TB-0001'), (2, 'TB-0002'), (3, 'TB-0003'), (4, 'TB-0004'), (5, 'TB-0005');

INSERT INTO biglietto (id_biglietto, data, password_hash, tipo_garanzia, rif_garanzia, restituito, codice_tariffa, id_infopoint, id_tablet, codice_lingua) VALUES
  (1, '2026-08-10', '$2y$10$hashdiprova01', 'documento', 'CA12345AB', 1, 'B', 1, 1, NULL),
  (2, '2026-08-10', '$2y$10$hashdiprova02', 'carta', 'AUT-778812', 1, 'I', 1, 2, 'en'),
  (3, '2026-08-10', '$2y$10$hashdiprova03', 'documento', 'X9988776', 0, 'P', 2, 3, 'de'),
  (4, '2026-08-11', '$2y$10$hashdiprova04', 'carta', 'AUT-778990', 1, 'I', 2, 1, 'it'),
  (5, '2026-08-11', '$2y$10$hashdiprova05', 'documento', 'CA55667CD', 0, 'B', 1, 2, NULL),
  (6, '2026-08-11', '$2y$10$hashdiprova06', 'documento', 'YA2233445', 1, 'P', 1, 4, 'it');

INSERT INTO poi_scelti (id_biglietto, id_poi) VALUES
  (2, 1), (2, 2), (2, 3), (4, 1), (4, 3), (4, 4);`,
  query: [
    { id: 'a', testo: 'Pagina di base di un POI: il video di base con la lingua dell\'audio e quella dei sottotitoli (esempio: Arco d\'Augusto).',
      sql: `SELECT p.nome, v.file, v.durata_sec,
       la.nome AS audio, ls.nome AS sottotitoli
FROM poi AS p
  JOIN video AS v ON v.id_poi = p.id_poi AND v.livello = 'base'
  JOIN lingua AS la ON la.codice = v.codice_lingua
  LEFT JOIN sottotitoli AS s ON s.id_video = v.id_video
  LEFT JOIN lingua AS ls ON ls.codice = s.codice_lingua
WHERE p.nome = 'Arco d''Augusto';`,
      spiegazione: ['La tabella `lingua` compare due volte, con due ruoli: lingua dell\'audio e lingua dei sottotitoli.', 'Dentro una stringa SQL l\'apostrofo si raddoppia: `\'Arco d\'\'Augusto\'`. Nel codice PHP il problema sparisce con i parametri.'] },
    { id: 'b', testo: 'Le immagini di base di un POI con la didascalia in italiano e in inglese, affiancate (esempio: Arco d\'Augusto).',
      sql: `SELECT i.file,
       dit.testo AS didascalia_it,
       den.testo AS didascalia_en
FROM immagine AS i
  JOIN poi AS p ON p.id_poi = i.id_poi
  LEFT JOIN descrizione AS dit ON dit.id_immagine = i.id_immagine
                              AND dit.codice_lingua = 'it'
  LEFT JOIN descrizione AS den ON den.id_immagine = i.id_immagine
                              AND den.codice_lingua = 'en'
WHERE p.nome = 'Arco d''Augusto'
  AND i.livello = 'base'
ORDER BY i.id_immagine;`,
      spiegazione: ['Due join sulla stessa tabella `descrizione`, uno per lingua: le righe diventano colonne. La condizione sulla lingua sta nell\'ON, non nel WHERE: così un\'immagine senza traduzione inglese compare lo stesso, con NULL (è il caso della terza immagine).'] },
    { id: 'c', testo: 'I POI di cui un biglietto può aprire le pagine avanzate, nel giorno indicato (esempio: biglietto 2, 10 agosto 2026).',
      sql: `SELECT p.id_poi, p.nome
FROM biglietto AS b
  JOIN poi AS p
WHERE b.id_biglietto = 2
  AND b.data = '2026-08-10'
  AND (b.codice_tariffa = 'P'
       OR (b.codice_tariffa = 'I'
           AND p.id_poi IN (SELECT ps.id_poi
                            FROM poi_scelti AS ps
                            WHERE ps.id_biglietto = b.id_biglietto)))
ORDER BY p.nome;`,
      spiegazione: ['Una sola query copre le tre tariffe: con la piena passano tutti i POI, con l\'intermedia solo i tre scelti, con la base nessuno. È la query che il server esegue prima di inviare una pagina avanzata al tablet.', 'Il `JOIN` senza condizione è un prodotto cartesiano voluto: un biglietto per ogni POI, poi il WHERE filtra.', 'La password è giornaliera: il biglietto vale solo nel giorno di emissione, quindi `b.data` si confronta con la data in cui arriva la richiesta (qui fissata al 10 agosto 2026; nel server si usa la data corrente). Fuori da quel giorno la query non restituisce nulla.'] },
    { id: 'd', testo: 'Per una data, il numero di biglietti venduti e l\'incasso di ogni InfoPoint, divisi per tariffa (esempio: 10 agosto 2026).',
      sql: `SELECT ip.nome AS infopoint, t.nome AS tariffa,
       COUNT(*) AS biglietti, SUM(t.prezzo) AS incasso
FROM biglietto AS b
  JOIN infopoint AS ip ON ip.id_infopoint = b.id_infopoint
  JOIN tariffa AS t ON t.codice = b.codice_tariffa
WHERE b.data = '2026-08-10'
GROUP BY ip.id_infopoint, ip.nome, t.codice, t.nome
ORDER BY ip.nome, t.nome;`,
      spiegazione: ['L\'incasso usa il prezzo attuale della tariffa. Se i prezzi cambiano nel tempo bisogna copiare il prezzo nel biglietto al momento della vendita: è una ridondanza voluta, da dichiarare.'] },
    { id: 'e', testo: 'I tablet non ancora restituiti, con il riferimento della garanzia da restituire (esempio: 11 agosto 2026).',
      sql: `SELECT t.seriale, b.id_biglietto, ip.nome AS infopoint,
       b.tipo_garanzia, b.rif_garanzia
FROM biglietto AS b
  JOIN tablet AS t ON t.id_tablet = b.id_tablet
  JOIN infopoint AS ip ON ip.id_infopoint = b.id_infopoint
WHERE b.data = '2026-08-11'
  AND b.restituito = 0;`,
      spiegazione: ['Serve agli operatori a fine giornata. In MySQL la condizione si scrive `b.restituito = FALSE`.'] }
  ],
  web: [
    'Pagina di base del POI, aperta sul tablet quando è vicino: nome, video di base con i sottotitoli (query a), immagini con didascalia nella lingua scelta (query b). Il player HTML5 carica i sottotitoli con l\'elemento `<track>`.',
    'Accesso: il tablet invia l\'identificativo del biglietto e la password; il server controlla la data e la password con `password_verify` e apre una sessione.',
    'Prima di mostrare una pagina avanzata il server controlla con la query c che il biglietto la consenta: il controllo lato client non basta.',
    'Pagine dell\'InfoPoint: vendita del biglietto (tariffa, lingua, tre POI per l\'intermedia, tablet, garanzia) e restituzione del tablet.'
  ],
  php: `<?php
// poi.php?id=1 : pagina di base, solo per biglietti validi oggi
session_start();
require 'connessione.php';
if (($_SESSION['data_biglietto'] ?? '') !== date('Y-m-d')) { http_response_code(403); exit('Biglietto non valido'); }
$st = $pdo->prepare("SELECT i.file, d.testo
                     FROM immagine i
                     LEFT JOIN descrizione d ON d.id_immagine = i.id_immagine AND d.codice_lingua = ?
                     WHERE i.id_poi = ? AND i.livello = 'base'
                     ORDER BY i.id_immagine");
$st->execute([$_SESSION['lingua'] ?? 'it', (int) ($_GET['id'] ?? 0)]);
foreach ($st as $img) {
    $alt = htmlspecialchars($img['testo'] ?? '');
    echo "<figure><img src=\\"" . htmlspecialchars($img['file']) . "\\" alt=\\"$alt\\"><figcaption>$alt</figcaption></figure>";
}`,
  secondaParte: [
    { n: 'I', testo: 'commenti e voti dei visitatori sui POI, con una pagina che mostra la media dei voti.', cenno: 'Entità COMMENTO (testo, voto da 1 a 5, data) collegata a POI e a BIGLIETTO (chi ha visitato); la media è un `AVG(voto)` con `GROUP BY` sul POI.' },
    { n: 'II', testo: 'estendere l\'uso ai dispositivi personali dei visitatori.', cenno: 'Il biglietto diventa un codice da inserire in un\'app o in una pagina web; la prossimità si controlla con la geolocalizzazione del dispositivo.' },
    { n: 'III', testo: 'utenti e permessi del DBMS per ruolo in una segreteria scolastica (GRANT, ruoli, viste).', cenno: '`CREATE ROLE`, `GRANT SELECT ON vista TO ruolo`, un utente per persona con il suo ruolo; le viste limitano righe e colonne visibili.' },
    { n: 'IV', testo: 'accesso remoto e VPN per un\'azienda con più sedi.', cenno: 'Argomento di Sistemi e reti.' }
  ],
  sfide: [
    'Per ogni POI, il numero di immagini avanzate e il numero di lingue in cui esiste un video avanzato.',
    'Le lingue che non sono mai state scelte da nessun biglietto.',
    'Per ogni POI, quante volte è stato scelto con la tariffa intermedia, compresi i POI mai scelti.'
  ]
});
