/* Simulazione 2023 ordinaria — piattaforma di giochi educativi (A038). Dati della pagina simulazioni/2023-giochi-educativi.html. */
SIM.aggiungi({
  slug: '2023-giochi-educativi',
  anno: 2023, sessione: 'ordinaria', codice: 'A038', disciplina: 'Informatica',
  titolo: 'Piattaforma di giochi educativi',
  fonte: 'https://www.istruzione.it/esame_di_stato/202223/Istituti%20tecnici/Ordinaria/A038_ORD23.pdf',
  copia: 'https://toghiri.github.io/media/pdf/scuola/simulazioni_esame/2023/testo_prova_di_stato_2023.pdf',
  sintesi: [
    'Una scuola realizza una piattaforma di videogiochi didattici. Il docente registrato crea classi virtuali, ciascuna con un nome e una materia (per esempio «3B matematica»), e invita gli studenti con un codice di iscrizione, da condividere come link o QR code.',
    'Il catalogo dei giochi è classificato per argomenti stabiliti in partenza. Ogni gioco ha titolo, una descrizione breve di al più 160 caratteri, una descrizione estesa, il numero di monete virtuali che si possono ottenere e fino a tre immagini. Il docente sceglie quali giochi proporre a una classe.',
    'Lo studente si iscrive alle classi e gioca, raccogliendo monete. Con le monete si costruiscono la classifica di un gioco e la classifica generale della classe.'
  ],
  richieste: [
    'analisi e schema concettuale, con le ipotesi aggiuntive;',
    'schema logico;',
    'definizione in SQL di un sottoinsieme delle tabelle, con i vincoli;',
    'tre interrogazioni (query a, b, c);',
    'progetto dell\'applicazione web e codice di una parte, lato client e lato server.'
  ],
  analisi: [
    { titolo: 'Docenti e studenti', testo: ['Entrambi si registrano con nome, cognome, email e password, ma fanno cose diverse: il docente crea classi, lo studente si iscrive e gioca. Si potrebbe disegnare una generalizzazione UTENTE con due figlie senza attributi propri; qui scegliamo due entità separate, perché non c\'è nessuna relazione comune ai due.'] },
    { titolo: 'Classe, gioco, argomento', testo: ['La classe virtuale propone più giochi e lo stesso gioco è proposto a più classi: relazione N:N PROPOSTO. Un gioco può riguardare più argomenti: N:N CLASSIFICATO.'] },
    { titolo: 'Le immagini', testo: ['«Fino a tre immagini» è un attributo multivalore `(0,3)`. Si trasforma subito in un\'entità IMMAGINE identificata dal numero (1, 2 o 3) e dal gioco: un identificatore esterno.'] },
    { titolo: 'Dove stanno le monete', testo: ['Le monete non appartengono allo studente né al gioco: dipendono da studente, gioco e classe insieme, perché lo stesso gioco può essere proposto in due classi dello stesso studente e le classifiche sono per classe.', 'Serve quindi una relazione ternaria RACCOLTA tra STUDENTE, CLASSE e GIOCO, con l\'attributo `monete`. Nello schema logico la ternaria diventa una tabella le cui chiavi esterne puntano a ISCRIZIONE e a PROPOSTA: così il DBMS garantisce che lo studente sia iscritto alla classe e che il gioco sia proposto in quella classe.'] },
    { titolo: 'Le query', testo: ['La query a è un filtro con ordinamento, la b una classifica (ORDER BY decrescente), la c un conteggio che deve includere i giochi mai usati: LEFT JOIN e `COUNT` su una colonna, non `COUNT(*)`.'] }
  ],
  ipotesi: [
    'Una classe virtuale è creata da un solo docente; il codice di iscrizione è unico.',
    'Un gioco si può rigiocare: per ogni studente, classe e gioco si conserva il numero di monete raccolte, che non supera le monete ottenibili nel gioco.',
    'Lo storico delle singole partite non serve alle classifiche e non si memorizza.',
    'Le immagini sono file sul server, numerate da 1 a 3 per gioco.',
    'Docenti e studenti hanno email diverse tra loro; nessuno è insieme docente e studente.',
    'Gli argomenti sono un elenco fisso caricato dall\'amministratore della piattaforma.'
  ],
  er: {
    caption: 'Giochi educativi: schema E/R',
    model: {
      entita: [
        { id: 'docente', nome: 'DOCENTE', x: 150, y: 110, lato: 'n', attributi: [
          { id: 'docente.id_docente', nome: 'id_docente', card: '1,1', id_interno: true },
          { id: 'docente.nome', nome: 'nome', card: '1,1' }, { id: 'docente.cognome', nome: 'cognome', card: '1,1' },
          { id: 'docente.email', nome: 'email', card: '1,1' }, { id: 'docente.password_hash', nome: 'password_hash', card: '1,1' }],
          identificatore: { attributi: ['docente.id_docente'] } },
        { id: 'studente', nome: 'STUDENTE', x: 150, y: 470, lato: 'w', attributi: [
          { id: 'studente.id_studente', nome: 'id_studente', card: '1,1', id_interno: true },
          { id: 'studente.nome', nome: 'nome', card: '1,1' }, { id: 'studente.cognome', nome: 'cognome', card: '1,1' },
          { id: 'studente.email', nome: 'email', card: '1,1' }, { id: 'studente.password_hash', nome: 'password_hash', card: '1,1' }],
          identificatore: { attributi: ['studente.id_studente'] } },
        { id: 'classe', nome: 'CLASSE', x: 640, y: 470, lato: 'n', attributi: [
          { id: 'classe.id_classe', nome: 'id_classe', card: '1,1', id_interno: true },
          { id: 'classe.nome', nome: 'nome', card: '1,1' }, { id: 'classe.materia', nome: 'materia', card: '1,1' },
          { id: 'classe.codice_iscrizione', nome: 'codice_iscrizione', card: '1,1' }],
          identificatore: { attributi: ['classe.id_classe'] } },
        { id: 'gioco', nome: 'GIOCO', x: 1130, y: 470, lato: 'e', attributi: [
          { id: 'gioco.id_gioco', nome: 'id_gioco', card: '1,1', id_interno: true },
          { id: 'gioco.titolo', nome: 'titolo', card: '1,1' },
          { id: 'gioco.descrizione_breve', nome: 'descrizione_breve', card: '1,1' },
          { id: 'gioco.descrizione_estesa', nome: 'descrizione_estesa', card: '1,1' },
          { id: 'gioco.monete_max', nome: 'monete_max', card: '1,1' }],
          identificatore: { attributi: ['gioco.id_gioco'] } },
        { id: 'argomento', nome: 'ARGOMENTO', x: 1130, y: 110, lato: 'e', attributi: [
          { id: 'argomento.id_argomento', nome: 'id_argomento', card: '1,1', id_interno: true },
          { id: 'argomento.nome', nome: 'nome', card: '1,1' }],
          identificatore: { attributi: ['argomento.id_argomento'] } },
        { id: 'immagine', nome: 'IMMAGINE', x: 1000, y: 860, lato: 'e', attributi: [
          { id: 'immagine.numero', nome: 'numero', card: '1,1', id_interno: true },
          { id: 'immagine.file', nome: 'file', card: '1,1' }],
          identificatore: { attributi: ['immagine.numero'], esterni: ['raffigura'] } }
      ],
      relazioni: [
        { id: 'crea', nome: 'CREA', x: 300, y: 290, attributi: [], rami: [
          { entita: 'docente', min: 0, max: 'N' }, { entita: 'classe', min: 1, max: 1 }] },
        { id: 'iscrizione', nome: 'ISCRIZIONE', x: 400, y: 470, lato: 's', attributi: [
          { id: 'iscrizione.data', nome: 'data', card: '1,1' }], rami: [
          { entita: 'studente', min: 0, max: 'N' }, { entita: 'classe', min: 0, max: 'N' }] },
        { id: 'proposta', nome: 'PROPOSTA', x: 890, y: 470, attributi: [], rami: [
          { entita: 'classe', min: 0, max: 'N' }, { entita: 'gioco', min: 0, max: 'N' }] },
        { id: 'classificato', nome: 'CLASSIFICATO', x: 1130, y: 290, attributi: [], rami: [
          { entita: 'gioco', min: 1, max: 'N' }, { entita: 'argomento', min: 0, max: 'N' }] },
        { id: 'raccolta', nome: 'RACCOLTA', x: 640, y: 760, lato: 's', attributi: [
          { id: 'raccolta.monete', nome: 'monete', card: '1,1' }], rami: [
          { entita: 'studente', min: 0, max: 'N' }, { entita: 'classe', min: 0, max: 'N' }, { entita: 'gioco', min: 0, max: 'N' }] },
        { id: 'raffigura', nome: 'RAFFIGURA', x: 1130, y: 680, attributi: [], rami: [
          { entita: 'immagine', min: 1, max: 1 }, { entita: 'gioco', min: 0, max: 3 }] }
      ],
      generalizzazioni: [],
      vincoli: []
    },
    steps: [
      ['docente', 'docente.*', 'classe', 'classe.*', 'crea'],
      ['studente', 'studente.*', 'iscrizione', 'iscrizione.*'],
      ['gioco', 'gioco.*', 'proposta', 'argomento', 'argomento.*', 'classificato'],
      ['immagine', 'immagine.*', 'raffigura'],
      ['raccolta', 'raccolta.*']
    ]
  },
  vincoli: [
    'Uno studente raccoglie monete in una classe solo se è iscritto alla classe e solo nei giochi proposti in quella classe (nello schema logico lo garantiscono le chiavi esterne di `raccolta`).',
    'Le monete raccolte non superano `monete_max` del gioco (nel DDL lo controlla un trigger).',
    'La descrizione breve ha al più 160 caratteri; le monete non sono negative (CHECK).',
    'Il numero dell\'immagine è 1, 2 o 3 (CHECK).'
  ],
  ristrutturazione: [
    'Le N:N ISCRIZIONE, PROPOSTA e CLASSIFICATO diventano tabelle con chiave composta.',
    'La ternaria RACCOLTA diventa una tabella con chiave (`id_studente`, `id_classe`, `id_gioco`). Le chiavi esterne non puntano alle tre entità ma alle due tabelle `iscrizione` e `proposta`: è una scelta più restrittiva, che trasforma due vincoli esterni in vincoli di integrità referenziale.',
    'IMMAGINE ha l\'identificatore esterno: chiave primaria (`id_gioco`, `numero`).'
  ],
  ddl: `PRAGMA foreign_keys = ON;

CREATE TABLE docente (
  id_docente     INTEGER PRIMARY KEY,
  nome           TEXT NOT NULL,
  cognome        TEXT NOT NULL,
  email          TEXT NOT NULL UNIQUE,
  password_hash  TEXT NOT NULL
);

CREATE TABLE studente (
  id_studente    INTEGER PRIMARY KEY,
  nome           TEXT NOT NULL,
  cognome        TEXT NOT NULL,
  email          TEXT NOT NULL UNIQUE,
  password_hash  TEXT NOT NULL
);

CREATE TABLE classe (
  id_classe          INTEGER PRIMARY KEY,
  nome               TEXT NOT NULL,
  materia            TEXT NOT NULL,
  codice_iscrizione  TEXT NOT NULL UNIQUE,
  id_docente         INTEGER NOT NULL REFERENCES docente(id_docente)
);

CREATE TABLE argomento (
  id_argomento  INTEGER PRIMARY KEY,
  nome          TEXT NOT NULL UNIQUE
);

CREATE TABLE gioco (
  id_gioco            INTEGER PRIMARY KEY,
  titolo              TEXT NOT NULL,
  descrizione_breve   TEXT NOT NULL CHECK (length(descrizione_breve) <= 160),
  descrizione_estesa  TEXT NOT NULL,
  monete_max          INTEGER NOT NULL CHECK (monete_max > 0)
);

CREATE TABLE immagine (
  id_gioco  INTEGER NOT NULL REFERENCES gioco(id_gioco) ON DELETE CASCADE,
  numero    INTEGER NOT NULL CHECK (numero BETWEEN 1 AND 3),
  file      TEXT NOT NULL,
  PRIMARY KEY (id_gioco, numero)
);

CREATE TABLE classificato (
  id_gioco      INTEGER NOT NULL REFERENCES gioco(id_gioco) ON DELETE CASCADE,
  id_argomento  INTEGER NOT NULL REFERENCES argomento(id_argomento),
  PRIMARY KEY (id_gioco, id_argomento)
);

CREATE TABLE iscrizione (
  id_studente  INTEGER NOT NULL REFERENCES studente(id_studente) ON DELETE CASCADE,
  id_classe    INTEGER NOT NULL REFERENCES classe(id_classe) ON DELETE CASCADE,
  data         TEXT NOT NULL,
  PRIMARY KEY (id_studente, id_classe)
);

CREATE TABLE proposta (
  id_classe  INTEGER NOT NULL REFERENCES classe(id_classe) ON DELETE CASCADE,
  id_gioco   INTEGER NOT NULL REFERENCES gioco(id_gioco),
  PRIMARY KEY (id_classe, id_gioco)
);

CREATE TABLE raccolta (
  id_studente  INTEGER NOT NULL,
  id_classe    INTEGER NOT NULL,
  id_gioco     INTEGER NOT NULL,
  monete       INTEGER NOT NULL DEFAULT 0 CHECK (monete >= 0),
  PRIMARY KEY (id_studente, id_classe, id_gioco),
  FOREIGN KEY (id_studente, id_classe) REFERENCES iscrizione(id_studente, id_classe) ON DELETE CASCADE,
  FOREIGN KEY (id_classe, id_gioco) REFERENCES proposta(id_classe, id_gioco) ON DELETE CASCADE
);

-- Vincolo che un CHECK non può esprimere: guarda un'altra tabella
CREATE TRIGGER raccolta_max_ins BEFORE INSERT ON raccolta
WHEN NEW.monete > (SELECT monete_max FROM gioco WHERE id_gioco = NEW.id_gioco)
BEGIN
  SELECT RAISE(ABORT, 'monete oltre il massimo del gioco');
END;

CREATE TRIGGER raccolta_max_upd BEFORE UPDATE OF monete ON raccolta
WHEN NEW.monete > (SELECT monete_max FROM gioco WHERE id_gioco = NEW.id_gioco)
BEGIN
  SELECT RAISE(ABORT, 'monete oltre il massimo del gioco');
END;

CREATE INDEX idx_raccolta_classe_gioco ON raccolta(id_classe, id_gioco);`,
  mysql: `CREATE TABLE docente (
  id_docente     INT AUTO_INCREMENT PRIMARY KEY,
  nome           VARCHAR(60) NOT NULL,
  cognome        VARCHAR(60) NOT NULL,
  email          VARCHAR(120) NOT NULL UNIQUE,
  password_hash  VARCHAR(255) NOT NULL
);

CREATE TABLE studente (
  id_studente    INT AUTO_INCREMENT PRIMARY KEY,
  nome           VARCHAR(60) NOT NULL,
  cognome        VARCHAR(60) NOT NULL,
  email          VARCHAR(120) NOT NULL UNIQUE,
  password_hash  VARCHAR(255) NOT NULL
);

CREATE TABLE classe (
  id_classe          INT AUTO_INCREMENT PRIMARY KEY,
  nome               VARCHAR(40) NOT NULL,
  materia            VARCHAR(40) NOT NULL,
  codice_iscrizione  CHAR(8) NOT NULL UNIQUE,
  id_docente         INT NOT NULL,
  FOREIGN KEY (id_docente) REFERENCES docente(id_docente)
);

CREATE TABLE argomento (
  id_argomento  INT AUTO_INCREMENT PRIMARY KEY,
  nome          VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE gioco (
  id_gioco            INT AUTO_INCREMENT PRIMARY KEY,
  titolo              VARCHAR(100) NOT NULL,
  descrizione_breve   VARCHAR(160) NOT NULL,
  descrizione_estesa  TEXT NOT NULL,
  monete_max          INT NOT NULL CHECK (monete_max > 0)
);

CREATE TABLE immagine (
  id_gioco  INT NOT NULL,
  numero    TINYINT NOT NULL CHECK (numero BETWEEN 1 AND 3),
  file      VARCHAR(255) NOT NULL,
  PRIMARY KEY (id_gioco, numero),
  FOREIGN KEY (id_gioco) REFERENCES gioco(id_gioco) ON DELETE CASCADE
);

CREATE TABLE classificato (
  id_gioco      INT NOT NULL,
  id_argomento  INT NOT NULL,
  PRIMARY KEY (id_gioco, id_argomento),
  FOREIGN KEY (id_gioco) REFERENCES gioco(id_gioco) ON DELETE CASCADE,
  FOREIGN KEY (id_argomento) REFERENCES argomento(id_argomento)
);

CREATE TABLE iscrizione (
  id_studente  INT NOT NULL,
  id_classe    INT NOT NULL,
  data         DATE NOT NULL,
  PRIMARY KEY (id_studente, id_classe),
  FOREIGN KEY (id_studente) REFERENCES studente(id_studente) ON DELETE CASCADE,
  FOREIGN KEY (id_classe) REFERENCES classe(id_classe) ON DELETE CASCADE
);

CREATE TABLE proposta (
  id_classe  INT NOT NULL,
  id_gioco   INT NOT NULL,
  PRIMARY KEY (id_classe, id_gioco),
  FOREIGN KEY (id_classe) REFERENCES classe(id_classe) ON DELETE CASCADE,
  FOREIGN KEY (id_gioco) REFERENCES gioco(id_gioco)
);

CREATE TABLE raccolta (
  id_studente  INT NOT NULL,
  id_classe    INT NOT NULL,
  id_gioco     INT NOT NULL,
  monete       INT NOT NULL DEFAULT 0 CHECK (monete >= 0),
  PRIMARY KEY (id_studente, id_classe, id_gioco),
  INDEX idx_raccolta_classe_gioco (id_classe, id_gioco),
  FOREIGN KEY (id_studente, id_classe) REFERENCES iscrizione(id_studente, id_classe) ON DELETE CASCADE,
  FOREIGN KEY (id_classe, id_gioco) REFERENCES proposta(id_classe, id_gioco) ON DELETE CASCADE
);

DELIMITER //
CREATE TRIGGER raccolta_max_ins BEFORE INSERT ON raccolta FOR EACH ROW
BEGIN
  IF NEW.monete > (SELECT monete_max FROM gioco WHERE id_gioco = NEW.id_gioco) THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'monete oltre il massimo del gioco';
  END IF;
END //
CREATE TRIGGER raccolta_max_upd BEFORE UPDATE ON raccolta FOR EACH ROW
BEGIN
  IF NEW.monete > (SELECT monete_max FROM gioco WHERE id_gioco = NEW.id_gioco) THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'monete oltre il massimo del gioco';
  END IF;
END //
DELIMITER ;`,
  dati: `INSERT INTO docente (id_docente, nome, cognome, email, password_hash) VALUES
  (1, 'Laura', 'Pazzaglia', 'laura.pazzaglia@scuola.esempio.it', '$2y$10$hashdiprova01'),
  (2, 'Davide', 'Morri', 'davide.morri@scuola.esempio.it', '$2y$10$hashdiprova02'),
  (3, 'Chiara', 'Semprini', 'chiara.semprini@scuola.esempio.it', '$2y$10$hashdiprova03');

INSERT INTO studente (id_studente, nome, cognome, email, password_hash) VALUES
  (1, 'Alice', 'Rinaldi', 'alice.r@studenti.esempio.it', '$2y$10$hashdiprova11'),
  (2, 'Bruno', 'Casadei', 'bruno.c@studenti.esempio.it', '$2y$10$hashdiprova12'),
  (3, 'Carla', 'Gennari', 'carla.g@studenti.esempio.it', '$2y$10$hashdiprova13'),
  (4, 'Dario', 'Magnani', 'dario.m@studenti.esempio.it', '$2y$10$hashdiprova14'),
  (5, 'Elisa', 'Pari', 'elisa.p@studenti.esempio.it', '$2y$10$hashdiprova15'),
  (6, 'Fabio', 'Venturi', 'fabio.v@studenti.esempio.it', '$2y$10$hashdiprova16'),
  (7, 'Giada', 'Bertozzi', 'giada.b@studenti.esempio.it', '$2y$10$hashdiprova17'),
  (8, 'Hamid', 'Ouali', 'hamid.o@studenti.esempio.it', '$2y$10$hashdiprova18');

INSERT INTO classe (id_classe, nome, materia, codice_iscrizione, id_docente) VALUES
  (1, '3B', 'matematica', 'K7M2Q9TX', 1),
  (2, '3B', 'italiano', 'P4R8W1ZD', 2),
  (3, '4A', 'matematica', 'H3J6N5VB', 1),
  (4, '2C', 'storia', 'A9S2D7FG', 3);

INSERT INTO argomento (id_argomento, nome) VALUES
  (1, 'frazioni'), (2, 'geometria piana'), (3, 'grammatica'), (4, 'storia antica'), (5, 'equazioni');

INSERT INTO gioco (id_gioco, titolo, descrizione_breve, descrizione_estesa, monete_max) VALUES
  (1, 'Pizza in frazioni', 'Dividi le pizze nelle parti giuste prima che si raffreddino.', 'Il giocatore taglia pizze in parti uguali e confronta frazioni equivalenti.', 100),
  (2, 'Caccia al perimetro', 'Calcola perimetri e aree per aprire le porte del labirinto.', 'Ogni porta chiede il perimetro o l''area di una figura piana.', 150),
  (3, 'Analisi lampo', 'Riconosci soggetto, verbo e complementi a tempo.', 'Frasi sempre più lunghe da analizzare prima che scada il tempo.', 120),
  (4, 'Viaggio a Roma antica', 'Rispondi alle domande per attraversare la Roma dei Cesari.', 'Quiz a tappe sulla storia di Roma, dalla monarchia all''impero.', 200),
  (5, 'Bilancia magica', 'Tieni in equilibrio la bilancia risolvendo equazioni.', 'Equazioni di primo grado rappresentate come pesi su una bilancia.', 100),
  (6, 'Mappa delle frazioni', 'Colora la mappa usando le frazioni indicate.', 'Esercizi di rappresentazione grafica delle frazioni.', 80);

INSERT INTO immagine (id_gioco, numero, file) VALUES
  (1, 1, 'img/g1-1.png'), (1, 2, 'img/g1-2.png'), (2, 1, 'img/g2-1.png'),
  (3, 1, 'img/g3-1.png'), (4, 1, 'img/g4-1.png'), (4, 2, 'img/g4-2.png'), (4, 3, 'img/g4-3.png');

INSERT INTO classificato (id_gioco, id_argomento) VALUES
  (1, 1), (2, 2), (3, 3), (4, 4), (5, 5), (6, 1), (6, 2);

INSERT INTO iscrizione (id_studente, id_classe, data) VALUES
  (1, 1, '2026-09-20'), (2, 1, '2026-09-20'), (3, 1, '2026-09-21'), (4, 1, '2026-09-22'), (5, 1, '2026-09-25'),
  (1, 2, '2026-09-21'), (2, 2, '2026-09-21'), (3, 2, '2026-09-23'),
  (6, 3, '2026-10-01'), (7, 3, '2026-10-01'), (8, 3, '2026-10-02'),
  (8, 4, '2026-10-05');

INSERT INTO proposta (id_classe, id_gioco) VALUES
  (1, 1), (1, 2), (1, 6), (2, 3), (3, 5), (3, 2), (4, 4);

INSERT INTO raccolta (id_studente, id_classe, id_gioco, monete) VALUES
  (1, 1, 1, 90), (2, 1, 1, 100), (3, 1, 1, 45), (4, 1, 1, 70),
  (1, 1, 2, 120), (2, 1, 2, 60), (5, 1, 2, 150),
  (1, 1, 6, 30), (3, 1, 6, 80),
  (1, 2, 3, 110), (3, 2, 3, 95),
  (6, 3, 5, 40), (7, 3, 5, 100), (6, 3, 2, 75),
  (8, 4, 4, 180);`,
  query: [
    { id: 'a', testo: 'Elencare in ordine alfabetico i giochi di un argomento (esempio: frazioni).',
      sql: `SELECT g.titolo, g.descrizione_breve, g.monete_max
FROM gioco AS g
  JOIN classificato AS c ON c.id_gioco = g.id_gioco
  JOIN argomento AS a ON a.id_argomento = c.id_argomento
WHERE a.nome = 'frazioni'
ORDER BY g.titolo;`,
      spiegazione: ['Il filtro è sul nome dell\'argomento, che l\'utente sceglie da un elenco: nella pagina conviene passare direttamente `id_argomento` e risparmiare un join.'] },
    { id: 'b', testo: 'La classifica degli studenti di una classe per un gioco, in base alle monete raccolte (esempio: classe 1, gioco «Pizza in frazioni»).',
      sql: `SELECT s.cognome, s.nome, r.monete,
       RANK() OVER (ORDER BY r.monete DESC) AS posizione
FROM raccolta AS r
  JOIN studente AS s ON s.id_studente = r.id_studente
WHERE r.id_classe = 1
  AND r.id_gioco = 1
ORDER BY r.monete DESC, s.cognome;`,
      spiegazione: ['Basterebbe `ORDER BY r.monete DESC`. La colonna `posizione` usa una funzione finestra: `RANK()` dà lo stesso posto a chi ha le stesse monete. Funziona in SQLite (dalla 3.25) e in MySQL 8; se non la si conosce si può lasciare la numerazione alla pagina web.', 'Uno studente iscritto che non ha mai giocato non compare: per mostrarlo con zero monete si parte da `iscrizione` con un LEFT JOIN (vedi la query d).'] },
    { id: 'c', testo: 'Per ogni gioco del catalogo, il numero di classi in cui è proposto.',
      sql: `SELECT g.titolo, COUNT(p.id_classe) AS n_classi
FROM gioco AS g
  LEFT JOIN proposta AS p ON p.id_gioco = g.id_gioco
GROUP BY g.id_gioco, g.titolo
ORDER BY n_classi DESC, g.titolo;`,
      spiegazione: ['«Ciascun gioco del catalogo» vuol dire anche quelli mai proposti: per questo LEFT JOIN e `COUNT(p.id_classe)`, che vale 0 quando non c\'è nessuna proposta. Con `COUNT(*)` quei giochi conterebbero 1.'] },
    { id: 'd', testo: 'Dalla seconda parte (quesito I): la classifica generale di una classe, sommando le monete di tutti i giochi (esempio: classe 1).',
      sql: `SELECT s.cognome, s.nome,
       COALESCE(SUM(r.monete), 0) AS monete_totali
FROM iscrizione AS i
  JOIN studente AS s ON s.id_studente = i.id_studente
  LEFT JOIN raccolta AS r ON r.id_studente = i.id_studente
                         AND r.id_classe = i.id_classe
WHERE i.id_classe = 1
GROUP BY s.id_studente, s.cognome, s.nome
ORDER BY monete_totali DESC, s.cognome;`,
      spiegazione: ['Si parte dagli iscritti, così compare anche chi non ha ancora giocato. `COALESCE` trasforma in 0 la somma NULL di chi non ha righe in `raccolta`.'] }
  ],
  web: [
    'Area del docente: le sue classi, creazione di una classe con generazione del codice di iscrizione (link e QR code), scelta dei giochi dal catalogo filtrato per argomento (query a), classifiche (query b e d).',
    'Area dello studente: iscrizione con il codice, elenco delle sue classi e dei giochi proposti, classifiche.',
    'Il gioco, al termine, invia le monete al server con una richiesta POST; il server controlla che lo studente sia iscritto e aggiorna `raccolta` con un UPSERT, tenendo il valore più alto.',
    'Il codice di iscrizione si genera lato server con caratteri casuali (`random_bytes`), mai con un contatore prevedibile.'
  ],
  php: `<?php
// salva_monete.php: chiamato dal gioco con POST id_classe, id_gioco, monete
session_start();
require 'connessione.php';
$studente = $_SESSION['id_studente'] ?? null;
if (!$studente) { http_response_code(401); exit; }
$classe = (int) ($_POST['id_classe'] ?? 0);
$gioco = (int) ($_POST['id_gioco'] ?? 0);
$monete = max(0, (int) ($_POST['monete'] ?? 0));
try {
    // tiene il risultato migliore; le FK verso iscrizione e proposta rifiutano i dati incoerenti
    $st = $pdo->prepare('INSERT INTO raccolta (id_studente, id_classe, id_gioco, monete)
                         VALUES (?, ?, ?, ?) AS nuovo
                         ON DUPLICATE KEY UPDATE monete = GREATEST(raccolta.monete, nuovo.monete)');
    $st->execute([$studente, $classe, $gioco, $monete]);
    echo json_encode(['ok' => true]);
} catch (PDOException $e) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'errore' => 'Dati non validi']);
}`,
  client: {
    titolo: 'Il gioco invia le monete (lato client)',
    lang: 'js',
    code: `// gioco.js: alla fine della partita il gioco comunica le monete raccolte
function fineGioco(idClasse, idGioco, monete) {
  fetch('salva_monete.php', {
    method: 'POST',
    body: new URLSearchParams({ id_classe: idClasse, id_gioco: idGioco, monete: monete })
  })
    .then((r) => r.json())
    .then((esito) => {
      document.querySelector('#messaggio').textContent =
        esito.ok ? 'Monete salvate!' : 'Non è stato possibile salvare il punteggio.';
    });
}`
  },
  secondaParte: [
    { n: 'I', testo: 'codice della pagina con la classifica generale della classe, su tutti i giochi.', cenno: 'È la query d dentro una pagina PHP che legge `id_classe`, controlla che la classe sia del docente collegato e stampa una tabella.' },
    { n: 'II', testo: 'feedback degli studenti sui giochi (punteggio da 1 a 5, testo di al più 160 caratteri): modifiche al database e pagine.', cenno: 'Tabella `feedback(id_studente, id_gioco, punteggio, testo, data)` con CHECK sul punteggio e sulla lunghezza; chiave (`id_studente`, `id_gioco`) se se ne ammette uno per gioco.' },
    { n: 'III', testo: 'raggruppamento, funzioni di aggregazione e HAVING, con esempi.', cenno: 'Le query c e d sono già esempi; per HAVING: le classi con più di tre giochi proposti.' },
    { n: 'IV', testo: 'una tabella di progetti e tutor da verificare e portare in terza forma normale, con il DDL.', cenno: 'Si cercano le dipendenze parziali e transitive e si scompone; esercizio del modulo 11.' }
  ],
  sfide: [
    'Gli studenti iscritti alla classe 3 che non hanno raccolto monete in nessun gioco.',
    'Le classi con più di due giochi proposti, con il nome del docente.',
    'Per ogni gioco, la media delle monete raccolte in percentuale rispetto a `monete_max`.'
  ]
});
