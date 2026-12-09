/* Simulazione 2025 ordinaria — etichettatura di un dataset di news (A038). Dati della pagina simulazioni/2025-fake-news.html. */
SIM.aggiungi({
  slug: '2025-fake-news',
  anno: 2025, sessione: 'ordinaria', codice: 'A038', disciplina: 'Informatica',
  titolo: 'Etichettare un dataset di news contro le fake news',
  fonte: 'https://www.istruzione.it/esame_di_stato/202425/Istituti%20tecnici/Ordinaria/A038_ORD25.pdf',
  sintesi: [
    'La traccia spiega che cos\'è un dataset e perché, per addestrare un modello di apprendimento supervisionato, va etichettato. Una società sviluppa una piattaforma web per etichettare un grande dataset di news.',
    'Ogni news ha una fonte (tipologia e nome, oppure dominio), un URL, la data di pubblicazione, titolo e autore quando ci sono, il testo, eventuali contenuti multimediali e commenti. Riceve due etichette: il Topic, scelto da un elenco, e il Result (Fake, Vera, Dubbia); se è fake si indica anche una delle sette motivazioni previste e una nota.',
    'Esperti junior fanno un\'etichettatura provvisoria, esperti senior la validano o la correggono: ogni news è quindi non etichettata, provvisoria o validata. Sui dati etichettati si fanno poi delle analisi.'
  ],
  richieste: [
    'schema concettuale, con le ipotesi aggiuntive;',
    'schema logico;',
    'definizione in SQL di un sottoinsieme delle tabelle, con i vincoli;',
    'quattro interrogazioni (query a, b, c, d);',
    'progetto dell\'applicazione con le risorse hardware e software, e codice di una funzionalità a scelta tra tre (scheda della news da etichettare, grafico delle fake per argomento, ricerca per argomento e periodo).'
  ],
  analisi: [
    { titolo: 'Il cuore è l\'etichettatura', testo: ['La stessa news viene etichettata due volte, da persone diverse e in momenti diversi. Se mettessimo topic e result come attributi di NEWS, la validazione cancellerebbe la proposta del junior, e il quesito II della seconda parte (tenere traccia delle correzioni) diventerebbe impossibile.', 'Facciamo quindi un\'entità ETICHETTATURA, identificata dalla news e dalla fase (provvisoria o validazione): per costruzione, al più due etichettature per news.'] },
    { titolo: 'Elenchi chiusi', testo: ['Topic e motivazioni sono elenchi fissati in partenza e usati come filtro nelle query: entità TOPIC e MOTIVAZIONE, non testo libero. La tipologia della fonte è un insieme piccolo e stabile: un attributo con CHECK basta.'] },
    { titolo: 'Junior e senior', testo: ['Gli esperti differiscono solo per il livello e per la fase che possono svolgere. Una generalizzazione non aggiungerebbe attributi propri: basta l\'attributo `livello`, più un vincolo esterno sulla fase.'] },
    { titolo: 'Lo stato della news', testo: ['«Non etichettata, provvisoria, validata» si ricava dalle etichettature presenti. Memorizzarlo in NEWS sarebbe una ridondanza da tenere allineata a ogni inserimento: lo calcoliamo con una vista.'] },
    { titolo: 'Le query', testo: ['Tutte le analisi usano l\'etichetta definitiva, cioè quella della fase di validazione. Le query a e d hanno un filtro relativo alla data corrente («ultimo anno», «ultimo mese»).'] }
  ],
  ipotesi: [
    'Le analisi si fanno solo sulle news validate: il result che conta è quello della validazione.',
    'Ogni news ha al più un\'etichettatura provvisoria e una di validazione; un senior che corregge riscrive topic e result nella propria etichettatura.',
    'La motivazione e la nota sono obbligatorie se e solo se il result è Fake.',
    'I valori di topic e motivazioni nei dati di prova sono esempi inventati: nella piattaforma si caricano quelli elencati dalla traccia.',
    'I commenti e i contenuti multimediali sono quelli pubblicati con la news (fanno parte del dataset), non commenti degli esperti.',
    '«Ultimo anno» e «ultimo mese» si contano a ritroso dalla data corrente: l\'anno sulla data di pubblicazione della news, il mese sulla data della validazione.'
  ],
  er: {
    caption: 'Fake news: schema E/R',
    model: {
      entita: [
        { id: 'fonte', nome: 'FONTE', x: 120, y: 330, lato: 'w', attributi: [
          { id: 'fonte.id_fonte', nome: 'id_fonte', card: '1,1', id_interno: true },
          { id: 'fonte.nome', nome: 'nome', card: '1,1' }, { id: 'fonte.dominio', nome: 'dominio', card: '0,1' },
          { id: 'fonte.tipologia', nome: 'tipologia', card: '1,1' }],
          identificatore: { attributi: ['fonte.id_fonte'] } },
        { id: 'news', nome: 'NEWS', x: 560, y: 330, lato: 'n', attributi: [
          { id: 'news.id_news', nome: 'id_news', card: '1,1', id_interno: true },
          { id: 'news.url', nome: 'url', card: '1,1' }, { id: 'news.data_pubblicazione', nome: 'data_pubblicazione', card: '1,1' },
          { id: 'news.titolo', nome: 'titolo', card: '0,1' }, { id: 'news.autore', nome: 'autore', card: '0,1' },
          { id: 'news.testo', nome: 'testo', card: '1,1' }],
          identificatore: { attributi: ['news.id_news'] } },
        { id: 'contenuto', nome: 'CONTENUTO', x: 110, y: 570, lato: 's', attributi: [
          { id: 'contenuto.id_contenuto', nome: 'id_contenuto', card: '1,1', id_interno: true },
          { id: 'contenuto.tipo', nome: 'tipo', card: '1,1' }, { id: 'contenuto.url', nome: 'url', card: '1,1' }],
          identificatore: { attributi: ['contenuto.id_contenuto'] } },
        { id: 'commento', nome: 'COMMENTO', x: 560, y: 800, lato: 's', attributi: [
          { id: 'commento.id_commento', nome: 'id_commento', card: '1,1', id_interno: true },
          { id: 'commento.autore', nome: 'autore', card: '1,1' }, { id: 'commento.testo', nome: 'testo', card: '1,1' },
          { id: 'commento.data', nome: 'data', card: '1,1' }],
          identificatore: { attributi: ['commento.id_commento'] } },
        { id: 'etichettatura', nome: 'ETICHETTATURA', x: 1040, y: 330, lato: 'n', attributi: [
          { id: 'etichettatura.fase', nome: 'fase', card: '1,1', id_interno: true },
          { id: 'etichettatura.result', nome: 'result', card: '1,1' },
          { id: 'etichettatura.nota', nome: 'nota', card: '0,1' },
          { id: 'etichettatura.data_ora', nome: 'data_ora', card: '1,1' }],
          identificatore: { attributi: ['etichettatura.fase'], esterni: ['etichetta'] } },
        { id: 'esperto', nome: 'ESPERTO', x: 800, y: 800, lato: 's', attributi: [
          { id: 'esperto.id_esperto', nome: 'id_esperto', card: '1,1', id_interno: true },
          { id: 'esperto.nome', nome: 'nome', card: '1,1' }, { id: 'esperto.cognome', nome: 'cognome', card: '1,1' },
          { id: 'esperto.email', nome: 'email', card: '1,1' }, { id: 'esperto.livello', nome: 'livello', card: '1,1' }],
          identificatore: { attributi: ['esperto.id_esperto'] } },
        { id: 'topic', nome: 'TOPIC', x: 1040, y: 800, lato: 's', attributi: [
          { id: 'topic.id_topic', nome: 'id_topic', card: '1,1', id_interno: true },
          { id: 'topic.nome', nome: 'nome', card: '1,1' }],
          identificatore: { attributi: ['topic.id_topic'] } },
        { id: 'motivazione', nome: 'MOTIVAZIONE', x: 1290, y: 800, lato: 's', attributi: [
          { id: 'motivazione.id_motivazione', nome: 'id_motivazione', card: '1,1', id_interno: true },
          { id: 'motivazione.descrizione', nome: 'descrizione', card: '1,1' }],
          identificatore: { attributi: ['motivazione.id_motivazione'] } }
      ],
      relazioni: [
        { id: 'pubblicata', nome: 'PUBBLICATA', x: 330, y: 330, attributi: [], rami: [
          { entita: 'fonte', min: 0, max: 'N' }, { entita: 'news', min: 1, max: 1 }] },
        { id: 'allegato', nome: 'ALLEGATO', x: 330, y: 570, attributi: [], rami: [
          { entita: 'contenuto', min: 1, max: 1 }, { entita: 'news', min: 0, max: 'N' }] },
        { id: 'commenta', nome: 'COMMENTA', x: 560, y: 570, attributi: [], rami: [
          { entita: 'news', min: 0, max: 'N' }, { entita: 'commento', min: 1, max: 1 }] },
        { id: 'etichetta', nome: 'ETICHETTA', x: 800, y: 330, attributi: [], rami: [
          { entita: 'news', min: 0, max: 2 }, { entita: 'etichettatura', min: 1, max: 1 }] },
        { id: 'eseguita', nome: 'ESEGUITA', x: 800, y: 570, attributi: [], rami: [
          { entita: 'etichettatura', min: 1, max: 1 }, { entita: 'esperto', min: 0, max: 'N' }] },
        { id: 'con_topic', nome: 'CON_TOPIC', x: 1040, y: 570, attributi: [], rami: [
          { entita: 'etichettatura', min: 1, max: 1 }, { entita: 'topic', min: 0, max: 'N' }] },
        { id: 'con_motivazione', nome: 'CON_MOTIVAZIONE', x: 1290, y: 570, attributi: [], rami: [
          { entita: 'etichettatura', min: 0, max: 1 }, { entita: 'motivazione', min: 0, max: 'N' }] }
      ],
      generalizzazioni: [],
      vincoli: []
    },
    steps: [
      ['news', 'news.*', 'fonte', 'fonte.*', 'pubblicata'],
      ['contenuto', 'contenuto.*', 'allegato', 'commento', 'commento.*', 'commenta'],
      ['etichettatura', 'etichettatura.*', 'etichetta'],
      ['esperto', 'esperto.*', 'eseguita'],
      ['topic', 'topic.*', 'con_topic', 'motivazione', 'motivazione.*', 'con_motivazione']
    ]
  },
  vincoli: [
    'L\'etichettatura provvisoria la esegue un esperto junior, quella di validazione un senior.',
    'La validazione di una news esiste solo se esiste già l\'etichettatura provvisoria.',
    'Motivazione e nota sono presenti se e solo se il result è Fake (nel DDL: un CHECK su più colonne).',
    'Il senior che valida non è lo stesso esperto che ha fatto l\'etichettatura provvisoria (vale da sé, visti i livelli diversi).'
  ],
  ristrutturazione: [
    'Nessuna generalizzazione: il livello dell\'esperto è una colonna con CHECK.',
    'ETICHETTATURA ha l\'identificatore esterno: chiave primaria (`id_news`, `fase`). Così il DBMS stesso impedisce una terza etichettatura della stessa news.',
    'CON_MOTIVAZIONE ha partecipazione facoltativa: `id_motivazione` può essere NULL.',
    'Lo stato della news non diventa una colonna: è la vista `stato_news`, scritta alla fine del DDL.'
  ],
  ddl: `PRAGMA foreign_keys = ON;

CREATE TABLE fonte (
  id_fonte   INTEGER PRIMARY KEY,
  nome       TEXT NOT NULL,
  dominio    TEXT UNIQUE,
  tipologia  TEXT NOT NULL CHECK (tipologia IN ('testata', 'blog', 'social', 'agenzia', 'altro'))
);

CREATE TABLE news (
  id_news             INTEGER PRIMARY KEY,
  url                 TEXT NOT NULL UNIQUE,
  data_pubblicazione  TEXT NOT NULL,          -- 'AAAA-MM-GG'
  titolo              TEXT,
  autore              TEXT,
  testo               TEXT NOT NULL,
  id_fonte            INTEGER NOT NULL REFERENCES fonte(id_fonte)
);

CREATE TABLE contenuto (
  id_contenuto  INTEGER PRIMARY KEY,
  tipo          TEXT NOT NULL CHECK (tipo IN ('immagine', 'video', 'audio')),
  url           TEXT NOT NULL,
  id_news       INTEGER NOT NULL REFERENCES news(id_news) ON DELETE CASCADE
);

CREATE TABLE commento (
  id_commento  INTEGER PRIMARY KEY,
  autore       TEXT NOT NULL,
  testo        TEXT NOT NULL,
  data         TEXT NOT NULL,
  id_news      INTEGER NOT NULL REFERENCES news(id_news) ON DELETE CASCADE
);

CREATE TABLE topic (
  id_topic  INTEGER PRIMARY KEY,
  nome      TEXT NOT NULL UNIQUE
);

CREATE TABLE motivazione (
  id_motivazione  INTEGER PRIMARY KEY,
  descrizione     TEXT NOT NULL UNIQUE
);

CREATE TABLE esperto (
  id_esperto  INTEGER PRIMARY KEY,
  nome        TEXT NOT NULL,
  cognome     TEXT NOT NULL,
  email       TEXT NOT NULL UNIQUE,
  livello     TEXT NOT NULL CHECK (livello IN ('junior', 'senior'))
);

CREATE TABLE etichettatura (
  id_news         INTEGER NOT NULL REFERENCES news(id_news) ON DELETE CASCADE,
  fase            TEXT NOT NULL CHECK (fase IN ('provvisoria', 'validazione')),
  result          TEXT NOT NULL CHECK (result IN ('Fake', 'Vera', 'Dubbia')),
  nota            TEXT,
  data_ora        TEXT NOT NULL,              -- 'AAAA-MM-GG hh:mm'
  id_esperto      INTEGER NOT NULL REFERENCES esperto(id_esperto),
  id_topic        INTEGER NOT NULL REFERENCES topic(id_topic),
  id_motivazione  INTEGER REFERENCES motivazione(id_motivazione),
  PRIMARY KEY (id_news, fase),
  CHECK ((result = 'Fake' AND id_motivazione IS NOT NULL AND nota IS NOT NULL)
      OR (result <> 'Fake' AND id_motivazione IS NULL AND nota IS NULL))
);

CREATE INDEX idx_news_data ON news(data_pubblicazione);
CREATE INDEX idx_etichettatura_esperto ON etichettatura(id_esperto);

-- Lo stato non si memorizza: si ricava dalle etichettature presenti
CREATE VIEW stato_news AS
SELECT n.id_news,
       CASE
         WHEN EXISTS (SELECT * FROM etichettatura e WHERE e.id_news = n.id_news AND e.fase = 'validazione') THEN 'validata'
         WHEN EXISTS (SELECT * FROM etichettatura e WHERE e.id_news = n.id_news) THEN 'provvisoria'
         ELSE 'non etichettata'
       END AS stato
FROM news AS n;`,
  mysql: `CREATE TABLE fonte (
  id_fonte   INT AUTO_INCREMENT PRIMARY KEY,
  nome       VARCHAR(100) NOT NULL,
  dominio    VARCHAR(100) UNIQUE,
  tipologia  ENUM('testata', 'blog', 'social', 'agenzia', 'altro') NOT NULL
);

CREATE TABLE news (
  id_news             INT AUTO_INCREMENT PRIMARY KEY,
  url                 VARCHAR(500) NOT NULL UNIQUE,
  data_pubblicazione  DATE NOT NULL,
  titolo              VARCHAR(300),
  autore              VARCHAR(100),
  testo               MEDIUMTEXT NOT NULL,
  id_fonte            INT NOT NULL,
  INDEX idx_news_data (data_pubblicazione),
  FOREIGN KEY (id_fonte) REFERENCES fonte(id_fonte)
);

CREATE TABLE contenuto (
  id_contenuto  INT AUTO_INCREMENT PRIMARY KEY,
  tipo          ENUM('immagine', 'video', 'audio') NOT NULL,
  url           VARCHAR(500) NOT NULL,
  id_news       INT NOT NULL,
  FOREIGN KEY (id_news) REFERENCES news(id_news) ON DELETE CASCADE
);

CREATE TABLE commento (
  id_commento  INT AUTO_INCREMENT PRIMARY KEY,
  autore       VARCHAR(100) NOT NULL,
  testo        TEXT NOT NULL,
  data         DATE NOT NULL,
  id_news      INT NOT NULL,
  FOREIGN KEY (id_news) REFERENCES news(id_news) ON DELETE CASCADE
);

CREATE TABLE topic (
  id_topic  INT AUTO_INCREMENT PRIMARY KEY,
  nome      VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE motivazione (
  id_motivazione  INT AUTO_INCREMENT PRIMARY KEY,
  descrizione     VARCHAR(150) NOT NULL UNIQUE
);

CREATE TABLE esperto (
  id_esperto  INT AUTO_INCREMENT PRIMARY KEY,
  nome        VARCHAR(60) NOT NULL,
  cognome     VARCHAR(60) NOT NULL,
  email       VARCHAR(120) NOT NULL UNIQUE,
  livello     ENUM('junior', 'senior') NOT NULL
);

CREATE TABLE etichettatura (
  id_news         INT NOT NULL,
  fase            ENUM('provvisoria', 'validazione') NOT NULL,
  result          ENUM('Fake', 'Vera', 'Dubbia') NOT NULL,
  nota            TEXT,
  data_ora        DATETIME NOT NULL,
  id_esperto      INT NOT NULL,
  id_topic        INT NOT NULL,
  id_motivazione  INT NULL,
  PRIMARY KEY (id_news, fase),
  CHECK ((result = 'Fake' AND id_motivazione IS NOT NULL AND nota IS NOT NULL)
      OR (result <> 'Fake' AND id_motivazione IS NULL AND nota IS NULL)),
  FOREIGN KEY (id_news) REFERENCES news(id_news) ON DELETE CASCADE,
  FOREIGN KEY (id_esperto) REFERENCES esperto(id_esperto),
  FOREIGN KEY (id_topic) REFERENCES topic(id_topic),
  FOREIGN KEY (id_motivazione) REFERENCES motivazione(id_motivazione)
);

CREATE VIEW stato_news AS
SELECT n.id_news,
       CASE
         WHEN EXISTS (SELECT * FROM etichettatura e WHERE e.id_news = n.id_news AND e.fase = 'validazione') THEN 'validata'
         WHEN EXISTS (SELECT * FROM etichettatura e WHERE e.id_news = n.id_news) THEN 'provvisoria'
         ELSE 'non etichettata'
       END AS stato
FROM news AS n;`,
  dati: `INSERT INTO fonte (id_fonte, nome, dominio, tipologia) VALUES
  (1, 'Gazzetta della Riviera', 'gazzettariviera.example', 'testata'),
  (2, 'Il blog del dubbio', 'blogdeldubbio.example', 'blog'),
  (3, 'Pagina «Verità nascoste»', NULL, 'social'),
  (4, 'Agenzia Notizie Adriatiche', 'ana.example', 'agenzia');

INSERT INTO news (id_news, url, data_pubblicazione, titolo, autore, testo, id_fonte) VALUES
  (1, 'https://gazzettariviera.example/porto-nuovo', '2026-03-12', 'Approvato il progetto del nuovo porto', 'M. Neri', 'Il consiglio comunale ha approvato...', 1),
  (2, 'https://blogdeldubbio.example/acqua-magica', '2026-05-02', 'L''acqua che cura tutto', NULL, 'Un rimedio miracoloso...', 2),
  (3, 'https://social.example/p/123', '2026-06-18', NULL, NULL, 'Condividete prima che lo cancellino...', 3),
  (4, 'https://ana.example/borsa-giugno', '2026-06-30', 'Borsa in rialzo a fine semestre', 'Redazione', 'Gli indici chiudono in positivo...', 4),
  (5, 'https://blogdeldubbio.example/vaccini-chip', '2026-08-09', 'Il chip nascosto', NULL, 'Secondo fonti anonime...', 2),
  (6, 'https://social.example/p/456', '2026-09-21', NULL, NULL, 'Foto del ponte crollato...', 3),
  (7, 'https://gazzettariviera.example/derby', '2026-10-05', 'Derby combattuto, finisce in parità', 'L. Gori', 'Novanta minuti di equilibrio...', 1),
  (8, 'https://blogdeldubbio.example/tasse', '2026-10-28', 'Nuova tassa sulle biciclette', NULL, 'Dal mese prossimo...', 2),
  (9, 'https://ana.example/vaccino-influenza', '2026-11-03', 'Al via la campagna antinfluenzale', 'Redazione', 'Le dosi sono disponibili...', 4),
  (10, 'https://social.example/p/789', '2026-11-20', NULL, NULL, 'Il sindaco ha venduto la spiaggia...', 3),
  (11, 'https://gazzettariviera.example/meteo', '2026-11-25', 'Allerta meteo nel fine settimana', 'A. Valli', 'La protezione civile...', 1),
  (12, 'https://blogdeldubbio.example/luna', '2025-07-20', 'Lo sbarco sulla luna? Un set', NULL, 'Le ombre non tornano...', 2);

INSERT INTO contenuto (id_contenuto, tipo, url, id_news) VALUES
  (1, 'immagine', 'https://social.example/img/ponte.jpg', 6),
  (2, 'video', 'https://social.example/v/spiaggia.mp4', 10),
  (3, 'immagine', 'https://gazzettariviera.example/img/porto.jpg', 1),
  (4, 'audio', 'https://blogdeldubbio.example/a/intervista.mp3', 5),
  (5, 'immagine', 'https://blogdeldubbio.example/img/luna.jpg', 12);

INSERT INTO commento (id_commento, autore, testo, data, id_news) VALUES
  (1, 'utente_77', 'Lo sapevo!', '2026-05-03', 2),
  (2, 'mare_blu', 'Fonte?', '2026-09-22', 6),
  (3, 'gino58', 'Vergogna', '2026-11-21', 10),
  (4, 'lettrice_r', 'Finalmente', '2026-03-13', 1),
  (5, 'anonimo', 'Condivido', '2026-08-10', 5);

INSERT INTO topic (id_topic, nome) VALUES
  (1, 'politica'), (2, 'salute'), (3, 'economia'), (4, 'scienza'), (5, 'sport'), (6, 'cronaca');

INSERT INTO motivazione (id_motivazione, descrizione) VALUES
  (1, 'fonte inattendibile'), (2, 'contenuto inventato'), (3, 'immagine manipolata'),
  (4, 'titolo ingannevole'), (5, 'contesto falso'), (6, 'satira scambiata per notizia'), (7, 'dati distorti');

INSERT INTO esperto (id_esperto, nome, cognome, email, livello) VALUES
  (1, 'Sofia', 'Amadori', 'sofia.amadori@etichette.example', 'junior'),
  (2, 'Tommaso', 'Bucci', 'tommaso.bucci@etichette.example', 'junior'),
  (3, 'Irene', 'Cola', 'irene.cola@etichette.example', 'junior'),
  (4, 'Paolo', 'Dellamore', 'paolo.dellamore@etichette.example', 'senior'),
  (5, 'Marta', 'Ferri', 'marta.ferri@etichette.example', 'senior'),
  (6, 'Giorgio', 'Lunedei', 'giorgio.lunedei@etichette.example', 'senior');

INSERT INTO etichettatura (id_news, fase, result, nota, data_ora, id_esperto, id_topic, id_motivazione) VALUES
  (1, 'provvisoria', 'Vera', NULL, '2026-03-20 10:00', 1, 1, NULL),
  (1, 'validazione', 'Vera', NULL, '2026-03-22 09:00', 4, 1, NULL),
  (2, 'provvisoria', 'Fake', 'Nessuna prova scientifica', '2026-05-10 11:00', 2, 2, 2),
  (2, 'validazione', 'Fake', 'Nessuna prova scientifica', '2026-05-12 15:00', 4, 2, 2),
  (3, 'provvisoria', 'Dubbia', NULL, '2026-06-20 08:30', 3, 6, NULL),
  (3, 'validazione', 'Fake', 'Account creato il giorno stesso', '2026-06-25 16:00', 5, 6, 1),
  (4, 'provvisoria', 'Vera', NULL, '2026-07-02 12:00', 1, 3, NULL),
  (5, 'provvisoria', 'Fake', 'Nessuna fonte verificabile', '2026-08-15 10:00', 2, 2, 1),
  (5, 'validazione', 'Fake', 'Tesi già smentita', '2026-11-18 10:00', 6, 4, 2),
  (6, 'provvisoria', 'Fake', 'Foto di un altro ponte', '2026-09-25 09:00', 3, 6, 3),
  (6, 'validazione', 'Fake', 'Foto di un altro ponte, anno 2011', '2026-11-20 11:00', 5, 6, 5),
  (7, 'provvisoria', 'Vera', NULL, '2026-10-06 18:00', 1, 5, NULL),
  (7, 'validazione', 'Vera', NULL, '2026-10-07 09:30', 6, 5, NULL),
  (8, 'provvisoria', 'Fake', 'Nessuna norma corrispondente', '2026-11-02 14:00', 2, 1, 2),
  (8, 'validazione', 'Fake', 'Nessuna norma corrispondente', '2026-12-01 10:00', 5, 3, 2),
  (10, 'provvisoria', 'Fake', 'Video montato', '2026-11-22 17:00', 3, 1, 3),
  (10, 'validazione', 'Fake', 'Video montato da due clip', '2026-12-03 12:00', 5, 1, 3),
  (12, 'provvisoria', 'Fake', 'Teoria del complotto nota', '2025-08-01 10:00', 1, 4, 5),
  (12, 'validazione', 'Fake', 'Teoria del complotto nota', '2025-08-03 10:00', 4, 4, 5);`,
  query: [
    { id: 'a', dipendeDaOggi: true, testo: 'Il numero di news fake per ogni Topic, tra le news pubblicate nell\'ultimo anno.',
      sql: `SELECT t.nome AS topic, COUNT(*) AS n_fake
FROM etichettatura AS e
  JOIN news AS n ON n.id_news = e.id_news
  JOIN topic AS t ON t.id_topic = e.id_topic
WHERE e.fase = 'validazione'
  AND e.result = 'Fake'
  AND n.data_pubblicazione >= date('now', '-1 year')
GROUP BY t.id_topic, t.nome
ORDER BY n_fake DESC, t.nome;`,
      spiegazione: ['Il filtro `e.fase = \'validazione\'` applica l\'ipotesi 1: conta l\'etichetta definitiva. Senza, una news fake sarebbe contata due volte.', 'La news del 2025 sullo sbarco sulla luna resta fuori: è più vecchia di un anno.'],
      mysql: 'la data si scrive `CURDATE() - INTERVAL 1 YEAR`.' },
    { id: 'b', testo: 'Il numero di news analizzate da un esperto senior dato per nome e cognome (esempio: Marta Ferri).',
      sql: `SELECT COUNT(*) AS n_news
FROM etichettatura AS e
  JOIN esperto AS x ON x.id_esperto = e.id_esperto
WHERE x.nome = 'Marta'
  AND x.cognome = 'Ferri'
  AND e.fase = 'validazione';`,
      spiegazione: ['Per la chiave (`id_news`, `fase`) ogni riga di validazione è una news diversa: `COUNT(*)` basta, senza `DISTINCT`.', 'Due esperti con lo stesso nome e cognome verrebbero sommati: nella pagina conviene far scegliere l\'esperto da un elenco e passare `id_esperto`.'] },
    { id: 'c', testo: 'Per un Topic e un periodo, il numero di fake per ciascuna motivazione (esempio: politica, dal 1° gennaio al 31 dicembre 2026).',
      sql: `SELECT m.descrizione AS motivazione, COUNT(n.id_news) AS n_fake
FROM motivazione AS m
  LEFT JOIN etichettatura AS e ON e.id_motivazione = m.id_motivazione
                             AND e.fase = 'validazione'
                             AND e.id_topic = (SELECT id_topic FROM topic WHERE nome = 'politica')
  LEFT JOIN news AS n ON n.id_news = e.id_news
                     AND n.data_pubblicazione BETWEEN '2026-01-01' AND '2026-12-31'
GROUP BY m.id_motivazione, m.descrizione
ORDER BY n_fake DESC, m.descrizione;`,
      spiegazione: ['Si parte da `motivazione` con LEFT JOIN, così compaiono tutte e sette, anche con zero. Per questo le condizioni stanno nell\'ON: nel WHERE eliminerebbero le righe con NULL e il LEFT JOIN tornerebbe un join normale.', 'Si conta `n.id_news`, che è NULL quando la news non cade nel periodo.', 'Se bastano le motivazioni presenti, la versione con JOIN e WHERE è più corta e ugualmente corretta: va detto quale delle due si sceglie.'] },
    { id: 'd', dipendeDaOggi: true, testo: 'L\'esperto senior che nell\'ultimo mese ha validato più news come fake.',
      sql: `WITH conteggi AS (
  SELECT x.id_esperto, x.nome, x.cognome, COUNT(*) AS n_validazioni
  FROM etichettatura AS e
    JOIN esperto AS x ON x.id_esperto = e.id_esperto
  WHERE e.fase = 'validazione'
    AND e.result = 'Fake'
    AND e.data_ora >= datetime('now', '-1 month')
  GROUP BY x.id_esperto, x.nome, x.cognome
)
SELECT nome, cognome, n_validazioni
FROM conteggi
WHERE n_validazioni = (SELECT MAX(n_validazioni) FROM conteggi);`,
      spiegazione: ['La CTE (`WITH`) dà un nome al conteggio e lo riusa due volte: per il massimo e per il filtro. In caso di pari merito escono tutti.', 'Su carta va bene anche la forma con `HAVING COUNT(*) >= ALL (SELECT ...)` o la sottoquery nel FROM, come nella simulazione 2015.'],
      mysql: 'la data si scrive `NOW() - INTERVAL 1 MONTH`; `WITH` è disponibile da MySQL 8.0.' }
  ],
  web: [
    'Architettura: server web con PHP (o un altro linguaggio lato server) e MySQL; il dataset di news è grande, quindi servono indici sulle colonne di filtro (data, topic) e paginazione degli elenchi.',
    'Esperto junior: coda delle news non etichettate (dalla vista `stato_news`), scheda della news con fonte, testo, contenuti e commenti, form con topic, result, motivazione e nota (motivazione e nota compaiono solo se si sceglie Fake).',
    'Esperto senior: coda delle news provvisorie, stessa scheda con la proposta del junior già compilata, pulsanti «conferma» e «correggi».',
    'Due junior non devono prendere la stessa news: l\'assegnazione si fa in una transazione (è il tema del quesito IV).',
    'Funzionalità codificata qui sotto: il modulo di ricerca per argomento e periodo (modulo HTML e script PHP). Delle altre due, il grafico delle fake per topic chiede al server i dati della query a in JSON e li disegna con una libreria JavaScript.'
  ],
  php: `<?php
// ricerca.php: modulo di ricerca delle news validate per argomento e periodo
require 'connessione.php';            // crea $pdo con PDO::ERRMODE_EXCEPTION
$topic = filter_input(INPUT_GET, 'topic', FILTER_VALIDATE_INT);
$dal = $_GET['dal'] ?? '';
$al = $_GET['al'] ?? '';
$valida = fn($d) => DateTime::createFromFormat('Y-m-d', $d) !== false;
if (!$topic || !$valida($dal) || !$valida($al)) { http_response_code(400); exit('Parametri non validi'); }
$st = $pdo->prepare("SELECT n.id_news, n.data_pubblicazione, n.titolo, e.result
                     FROM etichettatura e
                       JOIN news n ON n.id_news = e.id_news
                     WHERE e.fase = 'validazione' AND e.id_topic = ?
                       AND n.data_pubblicazione BETWEEN ? AND ?
                     ORDER BY n.data_pubblicazione");
$st->execute([$topic, $dal, $al]);
foreach ($st as $r) {
    $titolo = htmlspecialchars($r['titolo'] ?? '(senza titolo)');
    echo "<li>{$r['data_pubblicazione']} · $titolo · {$r['result']}</li>";
}`,
  client: {
    titolo: 'Il modulo di ricerca (lato client)',
    lang: 'html',
    code: `<!-- ricerca.html: il modulo invia i tre parametri a ricerca.php con GET -->
<form action="ricerca.php" method="get">
  <label>Argomento
    <select name="topic" required>
      <option value="1">politica</option>
      <option value="2">salute</option>
      <!-- le altre opzioni si generano dalla tabella topic -->
    </select>
  </label>
  <label>Dal <input type="date" name="dal" required></label>
  <label>Al <input type="date" name="al" required></label>
  <button type="submit">Cerca</button>
</form>`
  },
  secondaParte: [
    { n: 'I', testo: 'monitorare le due fasi: news etichettate al giorno da ogni esperto e tempo totale per gruppo.', cenno: 'Il conteggio per giorno è un `GROUP BY x.id_esperto, date(e.data_ora)`. Per il tempo servono inizio e fine del lavoro: si aggiunge `data_ora_inizio` all\'etichettatura.' },
    { n: 'II', testo: 'tenere traccia delle correzioni dei senior rispetto ai junior.', cenno: 'Con questo schema c\'è già: basta confrontare le due righe della stessa news (self-join su `etichettatura` con fase diversa) e contare dove result o topic cambiano.' },
    { n: 'III', testo: 'tabella degli utenti per l\'autenticazione a due fattori e passi del codice lato server.', cenno: 'Colonne per l\'hash della password, il segreto TOTP cifrato e i codici di recupero; prima password, poi codice a tempo, poi sessione.' },
    { n: 'IV', testo: 'accesso concorrente: problemi di integrità e consistenza, rimedi.', cenno: 'Due junior sulla stessa news, due senior sulla stessa validazione: transazioni, lock delle righe (`SELECT ... FOR UPDATE`), livelli di isolamento. La chiave (`id_news`, `fase`) impedisce comunque una doppia validazione.' }
  ],
  sfide: [
    'Per ogni esperto junior, quante sue etichettature provvisorie sono state corrette dal senior (result diverso).',
    'Le news ancora non etichettate, dalla più vecchia alla più recente, con il nome della fonte.',
    'Per ogni tipologia di fonte, la percentuale di news validate come fake.'
  ]
});
