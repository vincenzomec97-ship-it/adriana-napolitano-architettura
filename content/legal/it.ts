import type { LegalContent } from "./types";

export const legalContentIt = {
  privacy: {
    eyebrow: "Informazioni legali",
    title: "Privacy, in modo trasparente.",
    description:
      "Questa pagina descrive lo stato dimostrativo del sito e raccoglie gli elementi da completare prima di attivare un trattamento reale tramite il modulo.",
    updatedLabel: "Bozza aggiornata il 31 luglio 2026",
    notice: {
      title: "Bozza dimostrativa",
      description:
        "Questo testo non costituisce consulenza legale e non è un’informativa definitiva. Dati mancanti, fornitori, basi giuridiche e tempi di conservazione devono essere verificati da un professionista prima della pubblicazione reale.",
    },
    sections: [
      {
        title: "1. Stato attuale del progetto",
        paragraphs: [
          "Il modulo presente nella versione locale e dimostrativa simula caricamento e conferma, ma non trasmette né salva i dati inseriti quando non è configurato un endpoint.",
          "Analytics, profilazione, newsletter e remarketing non sono attivi. I contatti diretti tramite e-mail, telefono o LinkedIn avvengono invece attraverso servizi esterni scelti dall’utente e devono essere valutati nel contesto reale.",
        ],
      },
      {
        title: "2. Titolare del trattamento",
        paragraphs: [
          "Titolare previsto: Adriana Napolitano. Contatto: napolitano.adriana@virgilio.it.",
          "Indirizzo professionale o domicilio del titolare: DA COMPLETARE prima del lancio. L’eventuale Responsabile della protezione dei dati dovrà essere indicato soltanto se nominato e applicabile.",
        ],
      },
      {
        title: "3. Dati che potranno essere raccolti",
        paragraphs: [
          "Quando l’invio reale verrà attivato, il modulo potrà raccogliere nome, e-mail, telefono facoltativo, località, tipo e fase del progetto, budget facoltativo, tempistica, messaggio e consenso.",
          "Hosting, sicurezza e log tecnici possono comportare il trattamento di indirizzo IP, data, ora, dispositivo e informazioni necessarie alla protezione del servizio. Fornitore e dettagli devono essere aggiunti dopo la scelta dell’hosting.",
        ],
      },
      {
        title: "4. Finalità e basi giuridiche da verificare",
        paragraphs: [
          "La finalità principale prevista è leggere e rispondere a richieste di informazioni, consulenza o collaborazione e svolgere attività precontrattuali richieste dall’interessato.",
          "Sicurezza, prevenzione degli abusi e gestione tecnica potranno basarsi sugli obblighi applicabili o su un interesse legittimo correttamente valutato. La formulazione definitiva deve essere verificata sul servizio reale.",
        ],
      },
      {
        title: "5. Conferimento dei dati",
        paragraphs: [
          "Nome, e-mail, tipo di richiesta, località, fase, tempistica, messaggio e presa visione dell’informativa sono previsti come necessari per inviare il modulo. Telefono e budget sono facoltativi.",
          "Il mancato inserimento dei campi necessari impedisce l’invio. Nessuna decisione automatizzata o profilazione è prevista nella configurazione attuale.",
        ],
      },
      {
        title: "6. Destinatari, fornitori e trasferimenti",
        paragraphs: [
          "Hosting, servizio form, posta elettronica e possibili fornitori tecnici non sono ancora definiti. Questa sezione dovrà elencare categorie di destinatari, responsabili del trattamento e possibili trasferimenti fuori dallo Spazio economico europeo.",
          "Nessun servizio deve essere attivato prima di avere verificato contratto, misure di sicurezza, localizzazione e condizioni sul trattamento dei dati.",
        ],
      },
      {
        title: "7. Conservazione",
        paragraphs: [
          "I tempi di conservazione non sono ancora stabiliti. Dovranno essere proporzionati alla gestione della richiesta, agli eventuali rapporti professionali e agli obblighi applicabili.",
          "Prima del lancio dovranno essere definite cancellazione, archiviazione, accessi autorizzati e gestione delle richieste non pertinenti.",
        ],
      },
      {
        title: "8. Diritti dell’interessato",
        paragraphs: [
          "Nei casi previsti, l’interessato può chiedere accesso, rettifica, cancellazione, limitazione, portabilità e opposizione, oltre a revocare un consenso senza pregiudicare i trattamenti già effettuati.",
          "Le richieste potranno essere inviate al contatto del titolare. Resta possibile proporre reclamo al Garante per la protezione dei dati personali.",
        ],
      },
      {
        title: "9. Aggiornamenti necessari",
        paragraphs: [
          "Questa bozza deve essere aggiornata quando vengono scelti dominio, hosting, endpoint del modulo, analytics, strumenti antispam, eventuali contenuti incorporati e fornitori esterni.",
          "La versione pubblica dovrà indicare una data di aggiornamento reale e restare facilmente raggiungibile dal modulo e dal footer.",
        ],
      },
    ],
    sources: [
      {
        label: "Regolamento UE 2016/679, articolo 13",
        href: "https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=it",
      },
      {
        label: "Garante Privacy, doveri nel trattamento dei dati",
        href: "https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/8981258",
      },
      {
        label: "Garante Privacy, esercizio dei diritti",
        href: "https://www.garanteprivacy.it/home/diritti/come-agire-per-tutelare-i-tuoi-dati-personali",
      },
    ],
  },
  cookie: {
    eyebrow: "Informazioni legali",
    title: "Cookie e strumenti di tracciamento.",
    description:
      "La policy fotografa la configurazione corrente e indica quali verifiche ripetere quando il sito verrà pubblicato o integrato con nuovi servizi.",
    updatedLabel: "Bozza aggiornata il 31 luglio 2026",
    notice: {
      title: "Configurazione da ricontrollare al lancio",
      description:
        "Questo testo è dimostrativo e non sostituisce un audit legale e tecnico. Cookie, log e strumenti possono cambiare in base a hosting, dominio, endpoint, analytics e contenuti incorporati.",
    },
    sections: [
      {
        title: "1. Cosa sono",
        paragraphs: [
          "I cookie sono informazioni che un sito o una terza parte può memorizzare nel dispositivo dell’utente. Tecnologie diverse, come identificatori locali o fingerprinting, possono svolgere funzioni analoghe.",
          "Alcuni strumenti sono tecnici e necessari al servizio; altri possono misurare comportamenti, personalizzare contenuti o creare profili e richiedono una valutazione diversa.",
        ],
      },
      {
        title: "2. Configurazione attuale",
        paragraphs: [
          "La versione corrente non attiva intenzionalmente analytics, pubblicità, profilazione, remarketing, newsletter o contenuti incorporati che richiedano strumenti non essenziali.",
          "Il modulo demo mantiene i dati soltanto nello stato temporaneo della pagina e li elimina alla conferma. Non usa cookie o local storage per conservarli.",
        ],
        items: [
          "Font distribuiti insieme al sito, senza chiamate a servizi font esterni.",
          "Nessuna piattaforma analytics attiva.",
          "Nessun video, mappa o feed social incorporato.",
          "Link esterni aperti soltanto su azione dell’utente.",
          "Endpoint reale del modulo non configurato.",
        ],
      },
      {
        title: "3. Hosting e funzioni tecniche",
        paragraphs: [
          "Il server o la piattaforma di hosting potranno generare log tecnici e usare strumenti necessari a sicurezza, distribuzione e funzionamento. La configurazione definitiva dovrà essere verificata dopo il deploy.",
          "La presenza di strumenti strettamente tecnici non autorizza automaticamente usi ulteriori dei dati. Fornitore, durata e finalità dovranno essere documentati.",
        ],
      },
      {
        title: "4. Perché non compare un banner",
        paragraphs: [
          "Nella configurazione dimostrativa non vengono attivati strumenti non essenziali per i quali raccogliere una preferenza. Un banner privo di scopo aggiungerebbe confusione e simulerebbe un trattamento inesistente.",
          "Questa scelta deve essere rivalutata prima del lancio e ogni volta che vengono aggiunti analytics, marketing, profilazione, mappe, video o altri servizi di terze parti.",
        ],
      },
      {
        title: "5. Servizi futuri",
        paragraphs: [
          "Se verranno attivati strumenti che richiedono consenso, dovranno restare bloccati fino alla scelta dell’utente. Accettazione e rifiuto dovranno essere ugualmente comprensibili e la preferenza dovrà poter essere modificata.",
          "La policy dovrà elencare nome, fornitore, finalità, durata, categoria e collegamento alle informazioni del soggetto coinvolto.",
        ],
      },
      {
        title: "6. Gestione dal browser",
        paragraphs: [
          "I browser permettono di visualizzare, limitare o eliminare cookie e dati dei siti. La disattivazione di strumenti tecnici può compromettere alcune funzioni.",
          "Le istruzioni dipendono dal browser e devono essere consultate nella relativa documentazione aggiornata.",
        ],
      },
      {
        title: "7. Contatti e aggiornamenti",
        paragraphs: [
          "Per domande sulla configurazione prevista è possibile scrivere a napolitano.adriana@virgilio.it.",
          "La policy dovrà essere aggiornata dopo il deploy pubblico, dopo ogni integrazione e durante il controllo periodico annuale.",
        ],
      },
    ],
    sources: [
      {
        label: "Garante Privacy, linee guida su cookie e tracciamento",
        href: "https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/9677876",
      },
      {
        label: "Garante Privacy, pagina tematica Cookie",
        href: "https://www.garanteprivacy.it/temi/cookie",
      },
      {
        label: "Garante Privacy, FAQ Cookie",
        href: "https://garanteprivacy.it/faq/cookie",
      },
    ],
  },
} satisfies LegalContent;
