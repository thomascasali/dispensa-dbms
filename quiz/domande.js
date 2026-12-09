/* ==========================================================================
   quiz/domande.js — registro delle domande del quiz (dispensa DBMS). JS puro, funziona da file://.

   Caricato PRIMA dei file quiz/domande-NN.js. Ogni file di modulo chiama:

     QUIZ.registra(N, [
       { question: 'Testo della domanda?',
         options: ['risposta A', 'risposta B', 'risposta C', 'risposta D'],
         correct: 1,                       // indice 0-based della risposta giusta (o lettera 'B')
         explanation: 'Perché B è giusta.' // facoltativa, mostrata dopo la risposta in allenamento
       }
     ]);

   Sono accettati anche i nomi di slide: domanda, opzioni, corretta, spiegazione.
   Una domanda con formato errato viene scartata e segnalata nella pagina (non in console).
   Un file mancante non rompe nulla: il modulo compare come «domande in preparazione».
   ========================================================================== */
(function () {
  'use strict';

  var TITOLI = {
    1: { titolo: 'Sistemi informativi e dati', slug: 'modulo-01-sistemi-informativi' },
    2: { titolo: 'Il DBMS', slug: 'modulo-02-dbms' },
    3: { titolo: 'Modelli dei dati e transazioni', slug: 'modulo-03-modelli-transazioni' },
    4: { titolo: 'Progettare una base di dati', slug: 'modulo-04-metodologia' },
    5: { titolo: 'Il modello E/R: i costrutti base', slug: 'modulo-05-er-base' },
    6: { titolo: 'Il modello E/R: costrutti avanzati', slug: 'modulo-06-er-avanzato' },
    7: { titolo: 'Progettazione concettuale guidata', slug: 'modulo-07-progettazione-concettuale' },
    8: { titolo: 'Il modello relazionale', slug: 'modulo-08-modello-relazionale' },
    9: { titolo: 'Progettazione logica: la ristrutturazione', slug: 'modulo-09-ristrutturazione' },
    10: { titolo: 'Progettazione logica: la traduzione', slug: 'modulo-10-traduzione' },
    11: { titolo: 'Normalizzazione', slug: 'modulo-11-normalizzazione' },
    12: { titolo: 'Algebra relazionale', slug: 'modulo-12-algebra-relazionale' },
    13: { titolo: 'Progettazione fisica', slug: 'modulo-13-progettazione-fisica' },
    14: { titolo: 'Basi di dati nel web e sicurezza', slug: 'modulo-14-web-sicurezza' },
    15: { titolo: 'La seconda prova', slug: 'modulo-15-seconda-prova' }
  };

  var registro = {};
  var scartate = [];

  function lettera(x) {
    if (typeof x !== 'string' || x.length !== 1) return -1;
    return 'ABCDEF'.indexOf(x.toUpperCase());
  }

  // Restituisce la domanda normalizzata oppure null (e la segnala in scartate).
  function normalizza(n, d, i) {
    var testo = d && (d.question || d.domanda);
    var opzioni = d && (d.options || d.opzioni);
    var corretta = d && (d.correct !== undefined ? d.correct : d.corretta);
    var spiegazione = d && (d.explanation !== undefined ? d.explanation : d.spiegazione);
    var motivo = null;
    if (typeof testo !== 'string' || !testo.trim()) motivo = 'testo mancante';
    else if (!Array.isArray(opzioni) || opzioni.length < 2) motivo = 'servono almeno due opzioni';
    if (!motivo && typeof corretta === 'string') corretta = lettera(corretta);
    if (!motivo && (typeof corretta !== 'number' || corretta % 1 !== 0 || corretta < 0 || corretta >= opzioni.length)) motivo = 'indice della risposta corretta non valido';
    if (!motivo && spiegazione !== undefined && spiegazione !== null && typeof spiegazione !== 'string' && !Array.isArray(spiegazione)) motivo = 'spiegazione non testuale';
    if (motivo) {
      scartate.push({ modulo: n, posizione: i + 1, motivo: motivo });
      return null;
    }
    return {
      testo: testo.trim(),
      opzioni: opzioni.map(String),
      corretta: corretta,
      spiegazione: spiegazione ? spiegazione : null
    };
  }

  window.QUIZ = {
    corso: 'dbms',
    moduli: 15,
    titoli: TITOLI,

    // Chiamata da ogni quiz/domande-NN.js. Sostituisce le domande già registrate per quel modulo.
    registra: function (n, lista) {
      n = Number(n);
      if (!TITOLI[n] || !Array.isArray(lista)) { scartate.push({ modulo: n, posizione: 0, motivo: 'modulo o lista non validi' }); return; }
      var pulite = [];
      lista.forEach(function (d, i) {
        var q = normalizza(n, d, i);
        if (q) pulite.push(q);
      });
      registro[n] = pulite;
    },

    domande: function (n) { return registro[Number(n)] || []; },

    // Moduli (numeri) che hanno almeno una domanda valida, in ordine.
    disponibili: function () {
      var out = [];
      for (var m = 1; m <= this.moduli; m++) if (this.domande(m).length) out.push(m);
      return out;
    },

    scartate: function () { return scartate.slice(); }
  };
})();
