import type { Metadata } from "next";
import Image from "next/image";
import { pageOpenGraph } from "@/lib/seo";
import { MS_STORE_URL } from "@/lib/ms-store";
import Link from "next/link";
import ScreenshotGallery, { type Screenshot } from "@/components/ScreenshotGallery";
import VideoDemo from "@/components/VideoDemo";
import FaqList from "@/components/FaqList";
import { DemoLink, MacRequestLink, RicordaEdizione, StoreLink } from "@/components/DownloadLinks";
import {
  Activity,
  AlertTriangle,
  Apple,
  ArrowRight,
  Calculator,
  Check,
  Clock,
  FileText,
  HeartPulse,
  Lock,
  MonitorPlay,
  Users,
} from "lucide-react";

// Titolo con la query più cercata in testa ("software cardiologia", l'unica
// delle varianti con suggerimenti di Google al 30/11/2026, come fa ArzaMed) e
// sotto i ~600px che Google mostra: il vecchio da 84 caratteri veniva tagliato.
export const metadata: Metadata = {
  title: {
    absolute: "Software Cardiologia: gestionale medico per cardiologi | Corioli",
  },
  description:
    "Software di cardiologia per lo studio: cartella clinica cardiologica, referti di ECG, ecocardiogramma, Holter e TC coronarica. Prova gratuita di 30 giorni.",
  keywords: [
    "gestionale per cardiologi",
    "gestionale cardiologico",
    "gestionale medico cardiologico",
    "software cardiologia",
    "software per cardiologi",
    "programma per cardiologi",
    "software gestionale cardiologo",
    "cartella clinica cardiologica",
    "refertazione ECG",
    "referto ecocardiogramma software",
    "software ambulatorio cardiologico",
    "gestionale studio cardiologico",
    "calcolo QTc",
    "CHA2DS2-VASc software",
    "HAS-BLED calcolatore",
    "calcium score Agatston CAD-RADS",
    "eGFR CKD-EPI referto",
    "gestionale cardiologia offline",
  ],
  alternates: {
    canonical: "/cardiologia",
  },
  openGraph: {
    ...pageOpenGraph,
    title: "Software Cardiologia: gestionale medico per cardiologi | Corioli",
    description:
      "Cartella clinica cardiologica, referto ECG ed ecocardiogramma, TC coronarica e indici calcolati in un unico software desktop. Disponibile sul Microsoft Store, con 30 giorni di prova.",
    url: "https://corioli.it/cardiologia",
    // Esplicita: l'immagine di pageOpenGraph (quella generica del sito)
    // vinceva su opengraph-image.tsx di questa cartella.
    images: [
      {
        url: "/cardiologia/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Corioli Cardiologia — Il gestionale per cardiologi",
      },
    ],
  },
  // Senza, la card di Twitter/X ereditava titolo e descrizione della home.
  // L'immagine viene da opengraph-image.tsx e twitter-image.tsx accanto.
  twitter: {
    card: "summary_large_image",
    title: "Gestionale per cardiologi | Corioli Cardiologia",
    description:
      "ECG, ecocardiogramma e TC coronarica in campi strutturati, indici con la formula in chiaro e referti PDF. Prova gratuita di 30 giorni.",
  },
};

// @id distinto: il layout dichiara gia un SoftwareApplication per Corioli
// (#software) e /ginecologia ne dichiara uno per il modulo ginecologico. Senza
// un id proprio i tre nodi sarebbero la stessa entita descritta tre volte.
const softwareStructuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://corioli.it/cardiologia#software-cardiologia",
  name: "Corioli Cardiologia — Gestionale per Cardiologi",
  url: "https://corioli.it/cardiologia",
  applicationCategory: "MedicalBusinessSoftware",
  applicationSubCategory: "Cartella clinica elettronica per cardiologia",
  operatingSystem: "Windows 10, Windows 11, macOS 10.13+",
  inLanguage: "it-IT",
  // La scheda Store e il download vero: /download e solo la pagina che la
  // presenta insieme a quella della ginecologia.
  downloadUrl: MS_STORE_URL.cardiologia,
  offers: {
    "@type": "Offer",
    price: "30",
    priceCurrency: "EUR",
    url: "https://corioli.it/prezzi",
    availability: "https://schema.org/InStock",
    description: "Prova gratuita di 30 giorni, senza carta di credito",
  },
  description:
    "Gestionale per cardiologi con cartella clinica cardiologica, moduli strumentali per elettrocardiogramma, ecocardiogramma e TC coronarica, indici calcolati di supporto e referti PDF. Applicazione desktop con i dati dei pazienti salvati in locale nello studio.",
  featureList: [
    "Cartella clinica cardiologica con anamnesi strutturata",
    "Modulo elettrocardiogramma con QTc calcolato secondo Bazett",
    "Modulo ecocardiogramma transtoracico con misure standard",
    "Modulo TC coronarica con calcium score Agatston e CAD-RADS",
    "CHA2DS2-VASc e HAS-BLED per la fibrillazione atriale",
    "Fenotipi dello scompenso cardiaco secondo ESC 2026 e classe NYHA",
    "Indici di laboratorio calcolati: LDL Friedewald, non-HDL, eGFR CKD-EPI 2021, HOMA-IR",
    "Referti PDF, ricette, certificati e richieste di esame",
    "Gruppi di ricerca per arruolare e ritrovare i pazienti di un progetto",
    "Dati salvati in locale nello studio, senza archivio pazienti sul server",
  ],
  // La scheda Store e la stessa applicazione vista da un altro sito: dirlo
  // aiuta motori e assistenti a non trattarle come due prodotti omonimi.
  sameAs: [MS_STORE_URL.cardiologia],
  // Le stesse schermate della galleria in pagina.
  screenshot: [
    "https://corioli.it/screenshots/cardiologia/2026-10/dashboard.png",
    "https://corioli.it/screenshots/cardiologia/2026-10/visita.png",
    "https://corioli.it/screenshots/cardiologia/2026-10/referto.png",
  ],
  publisher: { "@id": "https://corioli.it/#organization" },
  isPartOf: { "@id": "https://corioli.it/#software" },
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://corioli.it",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Specializzazioni",
      item: "https://corioli.it/specializzazioni",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Gestionale per cardiologi",
      item: "https://corioli.it/cardiologia",
    },
  ],
};

// Le FAQ sono mostrate in pagina e replicate come FAQPage: Google accetta il
// markup solo se le stesse domande e risposte sono visibili all'utente, quindi
// le due copie devono restare allineate.
const faqs = [
  {
    question: "Come si scarica il gestionale per cardiologi di Corioli?",
    answer:
      "Dal Microsoft Store: Corioli Cardiologia è un'applicazione per Windows 10 e Windows 11 che si installa in autonomia e si aggiorna da sola, con 30 giorni di prova gratuita senza carta di credito. Su Mac (macOS 10.13 o superiore) la installiamo insieme a te in una breve call. È un'applicazione distinta da Corioli per la ginecologia, sviluppata insieme a un team di cardiologi che ne dettano i requisiti clinici.",
  },
  {
    question: "Che cosa contiene la visita cardiologica in Corioli?",
    answer:
      "Un solo tipo di visita, come in ambulatorio. Alla prima apertura contiene l'essenziale: anamnesi, motivo della visita, esami ematochimici, terapia in atto, pressione arteriosa ed elettrocardiogramma, esame obiettivo, rischio cardiovascolare, accertamenti e conclusioni. Ecocardiogramma, TC coronarica, test ergometrico, Holter ECG e pressorio, Doppler dei tronchi sovraaortici, scompenso e fibrillazione atriale si accendono uno per uno dalle impostazioni. L'anamnesi viene prima del motivo della visita, perché la storia del paziente va letta prima della domanda che lo ha portato lì.",
  },
  {
    question: "Quali misure gestisce il modulo ecocardiogramma?",
    answer:
      "Le misure standard di un transtoracico refertato in ambulatorio: DTD e DTS, setto interventricolare, parete posteriore, frazione di eiezione, atrio sinistro, gradienti transvalvolari aortici e mitralici (medio e massimo), area valvolare aortica, radice aortica, aorta ascendente, TAPSE, PAPs e rapporto E/A, più il referto testuale. Ogni modulo strumentale ha i propri modelli di refertazione riutilizzabili, così le frasi ricorrenti non vanno riscritte a ogni visita.",
  },
  {
    question: "Corioli calcola i punteggi di rischio cardiovascolare?",
    answer:
      "Calcola CHA2DS2-VASc e HAS-BLED per la fibrillazione atriale, il QTc secondo Bazett, l'eGFR con CKD-EPI 2021 con lo stadio KDIGO, l'LDL secondo Friedewald, il colesterolo non-HDL, l'HOMA-IR e la fascia Agatston del calcium score. Ogni indice compare in un riquadro separato, riporta sempre la formula di provenienza e non viene mai scritto in automatico nei campi del referto: l'interpretazione resta del medico. Lo SCORE2 è implementato ma volutamente disattivato finché i coefficienti pubblicati non saranno verificati sulla fonte primaria, perché preferiamo mostrare il motivo piuttosto che un numero di rischio potenzialmente sbagliato.",
  },
  {
    question: "I dati dei pazienti dove vengono salvati?",
    answer:
      "Sul computer dello studio. Corioli Cardiologia è un'applicazione desktop con archivio locale: non esiste un archivio pazienti sui nostri server, il fornitore non vi accede e le cartelle non vengono trasmesse a terzi. Verso il server passano solo la telemetria di licenza e la chat di assistenza. L'archivio è inoltre separato da quello di Corioli per la ginecologia: le due applicazioni possono convivere sullo stesso computer senza interferire.",
  },
  {
    question: "Corioli Cardiologia è un dispositivo medico?",
    answer:
      "No. Corioli Cardiologia non è un dispositivo medico certificato e gli indici calcolati sono strumenti di supporto alla scrittura del referto: non pongono diagnosi, non propongono soglie terapeutiche e vanno letti nel contesto clinico complessivo. È una scelta esplicita, dichiarata anche dentro l'applicazione.",
  },
  {
    question: "Quanto costa Corioli Cardiologia e si può provare prima?",
    answer:
      "Il prezzo è lo stesso di tutto Corioli: 30€ al mese, tutto incluso, senza moduli a pagamento. La prova gratuita dura 30 giorni, senza carta di credito e senza vincoli contrattuali. La migrazione dei dati storici da Word, Excel o da un altro gestionale è su preventivo.",
  },
  // Verificate il 30/11/2026 in CorioliGenerale: import in
  // services/CsvImportService.ts (anche Doctolib); nessuna agenda fra le pagine.
  {
    question: "Posso importare i pazienti dal vecchio gestionale?",
    answer:
      "Sì. Pazienti e appuntamenti si importano da CSV, compreso l'elenco pazienti esportato da Doctolib, con il controllo del codice fiscale e dei doppioni. Per gli archivi in Word, Excel o in altri formati la migrazione dei dati storici è un servizio su preventivo, calcolato in base al formato e alla dimensione dell'archivio.",
  },
  {
    question: "Corioli Cardiologia gestisce anche agenda e fatturazione?",
    answer:
      "Non ancora. Corioli Cardiologia copre la parte clinica: cartella clinica cardiologica, visita, esami strumentali, indici calcolati, referti e documenti del paziente. Per appuntamenti e fatture serve ancora uno strumento separato: è un limite da considerare se cerchi un'unica soluzione per clinica e amministrazione.",
  },
];

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://corioli.it/cardiologia#faq",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

// Riquadro "in breve": risposte secche alle domande che un cardiologo — o un
// assistente conversazionale che riassume la pagina — si pone per primo.
const inBreve = [
  {
    label: "Che cos'è",
    value:
      "Un gestionale desktop per l'ambulatorio cardiologico: cartella clinica, moduli strumentali e referti PDF.",
  },
  {
    label: "Per chi",
    value:
      "Cardiologi liberi professionisti, ambulatori cardiologici e centri di diagnostica.",
  },
  {
    label: "Dove si scarica",
    value: "Dal Microsoft Store, con prova gratuita di 30 giorni.",
  },
  {
    label: "Dove stanno i dati",
    value:
      "In locale sul computer dello studio. Nessun archivio pazienti sui nostri server.",
  },
  {
    label: "Prezzo",
    value:
      "30€ al mese, tutto incluso: nessun modulo a pagamento.",
  },
  {
    label: "Sistemi supportati",
    value:
      "Windows 10 e Windows 11. Su Mac (macOS 10.13 o superiore) con installazione assistita da un nostro operatore.",
  },
];

const painPoints = [
  {
    icon: Clock,
    title: "Referti riscritti da zero a ogni visita",
    description:
      "Senza un gestionale cardiologico, misure ECG ed eco vengono ribattute a mano in un documento vuoto e le frasi ricorrenti si recuperano con il copia-incolla da un vecchio referto. Il tempo che serve alla visita finisce nella formattazione.",
  },
  {
    icon: AlertTriangle,
    title: "Punteggi calcolati fuori dal gestionale",
    description:
      "CHA2DS2-VASc, QTc, eGFR e LDL si calcolano su siti esterni o a mente, poi il risultato viene trascritto. Ogni passaggio a mano è un punto in cui il dato può sbagliarsi, e nessuno di quei calcoli resta agganciato alla visita.",
  },
  {
    icon: FileText,
    title: "Storico strumentale non confrontabile",
    description:
      "Frazione di eiezione, calcium score e valori di laboratorio finiscono in PDF separati sul disco. Sapere come è cambiato un parametro fra due controlli richiede di riaprire i vecchi referti uno per uno.",
  },
];

// La visita nell'ordine del referto, come la trova il medico alla prima
// apertura (README di CorioliGenerale, "La visita cardiologica"). Gli esami
// strumentali non sono qui: sono moduli da accendere, elencati a parte.
const sezioniVisita = [
  {
    numero: "01",
    title: "Variabili cliniche",
    description:
      "Parametri vitali, peso con BMI e fattori di rischio: cambiano a ogni controllo, e restano a vista nella colonna laterale.",
  },
  {
    numero: "02",
    title: "Anamnesi",
    description:
      "Campo unico oppure sezioni multiple configurabili — familiare, fisiologica, patologica, chirurgica, farmacologica, allergica, abitudini di vita — più le sezioni personalizzate dello studio. Sta prima del motivo della visita, sia in maschera che nel PDF.",
  },
  {
    numero: "03",
    title: "Motivo della visita",
    description:
      "La domanda che ha portato il paziente in ambulatorio, letta dopo la sua storia clinica e non prima.",
  },
  {
    numero: "04",
    title: "Esami ematochimici",
    description:
      "Raggruppati per ragionamento clinico: burden aterogeno, profilo infiammatorio, metabolismo glucidico con HOMA-IR, funzione renale con eGFR.",
  },
  {
    numero: "05",
    title: "Terapia in atto",
    description:
      "Quella che il paziente assume all'arrivo, distinta dalla terapia consigliata. Alla visita nuova arriva copiata dall'ultima: si corregge solo quello che è cambiato.",
  },
  {
    numero: "06",
    title: "Pressione arteriosa ed elettrocardiogramma",
    description:
      "Pressione in clinostatismo e ortostatismo; ECG con PR, QRS, QT, asse elettrico, QTc calcolato secondo Bazett e referto testuale, dove il ritmo lo scrivi tu.",
  },
  {
    numero: "07",
    title: "Esame obiettivo",
    description:
      "Rilievi della visita, con i modelli di refertazione riutilizzabili per le formulazioni ricorrenti. Dopo, nel referto, escono gli esami strumentali accesi, una fascia ciascuno.",
  },
  {
    numero: "08",
    title: "Inquadramento clinico",
    description:
      "Il rischio cardiovascolare, con la classe dichiarata dal medico e l'obiettivo lipidico che ne discende; scompenso e fibrillazione atriale quando i loro moduli sono accesi.",
  },
  {
    numero: "09",
    title: "Accertamenti",
    description:
      "Esami richiesti e in programma, con le richieste di esame generate come documento stampabile.",
  },
  {
    numero: "10",
    title: "Conclusioni e terapia",
    description:
      "Sintesi clinica, terapia e schemi dietetici fra i modelli di terapia: mediterranea, iposodica, ipercolesterolemia, ipertrigliceridemia, scompenso.",
  },
];

// I moduli che partono spenti e si accendono dalle impostazioni
// (utils/moduliVisita.ts di CorioliGenerale).
const moduliOpzionali = [
  {
    title: "Ecocardiogramma",
    description:
      "DTD e DTS, setto interventricolare, parete posteriore, frazione di eiezione, atrio sinistro, gradienti aortici e mitralici, area valvolare aortica, radice aortica, aorta ascendente, TAPSE, PAPs, E/A, con referto.",
  },
  {
    title: "TC coronarica",
    description:
      "Calcium score con fascia Agatston, CAD-RADS con modificatori, burden di placca, segmenti SCCT, stenosi massima, FFR-TC e sintesi del referto radiologico.",
  },
  {
    title: "Test ergometrico",
    description: "Carico, METS e frequenza raggiunta al test da sforzo.",
  },
  {
    title: "Holter ECG",
    description: "Frequenze delle 24 ore, extrasistoli e pause.",
  },
  {
    title: "Holter pressorio",
    description: "Medie delle 24 ore, diurne e notturne, e calo notturno.",
  },
  {
    title: "Doppler dei tronchi sovraaortici",
    description:
      "Spessore medio-intimale, stenosi massima con la sede, placche e assi vertebrali.",
  },
  {
    title: "Scompenso cardiaco",
    description:
      "Fenotipo per frazione di eiezione, classe NYHA e NT-proBNP. Porta con sé l'ecocardiogramma, da cui legge la FE.",
  },
  {
    title: "Fibrillazione atriale",
    description:
      "CHA2DS2-VASc, HAS-BLED e clearance della creatinina secondo Cockcroft-Gault.",
  },
];

const features = [
  {
    icon: Activity,
    title: "Moduli strumentali strutturati",
    description:
      "Elettrocardiogramma, ecocardiogramma e TC coronarica non sono campi di testo libero: sono misure con la loro unità e il loro referto. Nel PDF ogni esame ha la sua fascia, con le misure in tabella e il grassetto solo sui valori fuori dai limiti.",
  },
  {
    icon: Calculator,
    title: "Indici calcolati con la formula in chiaro",
    description:
      "QTc, eGFR, LDL, non-HDL, HOMA-IR, fascia Agatston, CHA2DS2-VASc e HAS-BLED compaiono in un riquadro a parte, con la formula di provenienza sempre riportata. Non vengono mai scritti in automatico nel referto: restano un suggerimento, non una conclusione.",
  },
  {
    icon: FileText,
    title: "Referto cardiologico pensato per essere letto da un collega",
    description:
      "Referto di visita, ricetta, certificato e richiesta di esame come documenti PDF. Le sezioni hanno un'intestazione su barra grigia e le misure stanno in tabella: con una dozzina di valori per modulo, la riga continua separata da punti era illeggibile.",
  },
  {
    icon: HeartPulse,
    title: "Scompenso e fibrillazione atriale",
    description:
      "Fenotipi dello scompenso aggiornati a ESC 2026 — dove HFmrEF non esiste più e il confine passa a una frazione di eiezione del 50% — con classe NYHA e NT-proBNP. Per la fibrillazione atriale CHA2DS2-VASc e HAS-BLED, che leggono ipertensione e diabete dal pannello dei fattori di rischio invece di richiederli di nuovo, e la clearance di Cockcroft-Gault per la dose degli anticoagulanti diretti. Sono due moduli da accendere quando servono.",
  },
  {
    icon: Users,
    title: "Gruppi di ricerca",
    description:
      "Etichetta i pazienti arruolati in un progetto e ritrovali tutti insieme, con la data di arruolamento e da quanto tempo il progetto va avanti. L'appartenenza è salvata sul paziente, quindi sopravvive a un ripristino da backup.",
  },
  {
    icon: Lock,
    title: "Archivio locale e separato",
    description:
      "I dati clinici restano sul computer dello studio, con backup automatici, scrittura atomica del database e blocco dell'applicazione con PIN, Windows Hello o Touch ID. L'archivio è distinto da quello di Corioli ginecologia: le due edizioni convivono senza interferire.",
  },
];

// Tabella degli indici: gli stessi che l'app mostra nel riquadro dei calcoli.
// I limiti dichiarati sono quelli realmente applicati dal software.
const indici = [
  {
    nome: "LDL colesterolo",
    formula: "Friedewald (totale − HDL − TG/5)",
    nota: "Non calcolato con trigliceridi ≥ 400 mg/dL",
  },
  {
    nome: "Colesterolo non-HDL",
    formula: "Totale − HDL",
    nota: "—",
  },
  {
    nome: "eGFR e stadio KDIGO",
    formula: "CKD-EPI 2021, senza coefficiente etnico",
    nota: "Richiede età e sesso",
  },
  {
    nome: "Clearance della creatinina",
    formula: "Cockcroft-Gault, con il peso corporeo",
    nota: "Nel modulo fibrillazione atriale, per la dose dei DOAC",
  },
  {
    nome: "HOMA-IR",
    formula: "(glicemia × insulinemia) / 405",
    nota: "Solo su prelievo a digiuno",
  },
  {
    nome: "QTc",
    formula: "Bazett (QT / √RR)",
    nota: "Segnalato come inaffidabile fuori da 50-100 bpm",
  },
  {
    nome: "Fascia calcium score",
    formula: "Fasce Agatston 0 / 1-99 / 100-299 / ≥ 300",
    nota: "Soglia severa impostabile a 400; descrittiva, non diagnostica",
  },
  {
    nome: "CHA2DS2-VASc",
    formula: "Punteggio per il rischio tromboembolico in fibrillazione atriale",
    nota: "Legge i fattori di rischio dalla visita",
  },
  {
    nome: "HAS-BLED",
    formula: "Punteggio per il rischio emorragico in corso di anticoagulazione",
    nota: "Nel referto esce il totale, non le singole voci",
  },
  {
    nome: "Progressione calcium score",
    formula: "Variazione assoluta e percentuale fra esami consecutivi",
    nota: "Nessuna interpolazione fra un esame e l'altro",
  },
];

// Schermate catturate dall'app vera (build del 13/10/2026) su un archivio di
// prova con tutti gli otto moduli accesi; script e istruzioni stanno in
// Corioli-Cardiologia-Store/strumenti/sito. Visita, dashboard e referto sono pagine
// intere che si scorrono dentro la finestra; laboratorio e moduli (la finestra
// "Moduli della visita" delle impostazioni, con due moduli spenti) sono
// ritagliati a 3:2 esatto. Sei schede al massimo, con le etichette corte: con
// sette l'ultima andava a capo da sola gia a 1280px. "Pazienti a rischio" e'
// stata tolta su richiesta di Pablo: quella colonna si vede gia nella dashboard.
// L'ordine e' il suo: dashboard, visita, laboratorio, moduli, referto.
const SCREENSHOT_RATIO = 3 / 2;
const screenshots: Screenshot[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    image: "/screenshots/cardiologia/2026-10/dashboard.png",
    alt: "Dashboard di Corioli Cardiologia con pazienti e visite recenti, gli esami di ogni visita, i pazienti a rischio rispetto all'obiettivo di LDL e i gruppi di ricerca",
    width: 2049,
    height: 1769,
  },
  {
    id: "visita",
    label: "Visita",
    image: "/screenshots/cardiologia/2026-10/visita.png",
    alt: "Visita cardiologica completa in un'unica pagina: variabili cliniche, laboratorio, anamnesi, ECG con QTc, ecocardiogramma con massa ventricolare, TC coronarica, test ergometrico, Holter ECG e pressorio, doppler dei tronchi sovraaortici, scompenso e fibrillazione atriale con CHA2DS2-VASc e HAS-BLED",
    width: 1708,
    height: 7299,
  },
  {
    id: "laboratorio",
    label: "Laboratorio",
    image: "/screenshots/cardiologia/2026-10/laboratorio.png",
    alt: "Esami ematochimici raggruppati per burden aterogeno, profilo infiammatorio, metabolismo glucidico e funzione renale, con il valore precedente accanto e LDL Friedewald, non-HDL, HOMA-IR ed eGFR calcolati",
    width: 2037,
    height: 1358,
  },
  {
    id: "moduli",
    label: "Moduli",
    image: "/screenshots/cardiologia/2026-10/impostazioni-moduli.png",
    alt: "Impostazioni di Corioli Cardiologia, finestra Moduli della visita: interruttori per accendere ecocardiogramma, TC coronarica, test ergometrico, Holter ECG e pressorio, doppler dei tronchi sovraaortici, scompenso cardiaco e fibrillazione atriale",
    width: 2031,
    height: 1354,
  },
  {
    id: "referto",
    label: "Referto PDF",
    image: "/screenshots/cardiologia/2026-10/referto.png",
    alt: "Referto PDF di cinque pagine della visita cardiologica, con gli esami strumentali in tabella, l'inquadramento clinico, la firma del medico e il tracciato ECG allegato",
    width: 1352,
    height: 9042,
  },
];

const genericComparison = [
  {
    feature: "Moduli ECG, ecocardiogramma e TC coronarica strutturati",
    corioli: true,
    generic: false,
  },
  {
    feature: "QTc, eGFR e LDL calcolati dentro la visita",
    corioli: true,
    generic: false,
  },
  { feature: "CHA2DS2-VASc e HAS-BLED integrati", corioli: true, generic: false },
  {
    feature: "Referto PDF con esami strumentali in tabella",
    corioli: true,
    generic: "Parziale",
  },
  {
    feature: "Modelli di refertazione per singolo modulo",
    corioli: true,
    generic: "Parziale",
  },
  { feature: "Gruppi di ricerca sui pazienti", corioli: true, generic: false },
  {
    feature: "Dati salvati in locale nello studio",
    corioli: true,
    generic: "Raro",
  },
  { feature: "Agenda e fatturazione", corioli: "In sviluppo", generic: true },
  { feature: "Prova gratuita 30 giorni", corioli: true, generic: "Variabile" },
];

function ComparisonCell({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-700">
        <Check size={14} strokeWidth={3} />
      </span>
    );
  }
  if (value === false) {
    return <span className="text-gray-300 font-bold text-lg leading-none">—</span>;
  }
  return <span className="text-xs font-medium text-gray-500">{value}</span>;
}

export default function CardiologiaPage() {
  return (
    <>
      <RicordaEdizione edizione="cardiologia" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbStructuredData).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData).replace(/</g, "\\u003c"),
        }}
      />

      <div className="pt-32 md:pt-44 pb-24 bg-background">
        {/* Il film per primo (richiesta di Pablo, 3/11/2026): questa pagina è
            il link delle campagne, e chi arriva, quasi sempre da telefono, non
            tocca le schede della galleria. Il film parte da solo e mostra i
            problemi dell'ambulatorio e la schermata che li risolve. La
            galleria resta più sotto, per chi vuole guardare ogni schermata. */}
        <section id="video" className="pb-12 md:pb-16 scroll-mt-24">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12">
            <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 px-2">
              <p className="text-brand-700 font-bold text-xs sm:text-sm tracking-[0.18em] uppercase mb-3">
                Guarda come funziona
              </p>
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight text-balance">
                Gestionale per Cardiologi
              </h1>
            </div>
            <VideoDemo
              edizione="cardiologia"
              telefono={{ src: "/video/2026-11/cardiologia-telefono.mp4", poster: "/video/2026-11/cardiologia-telefono.jpg" }}
              computer={{ src: "/video/2026-11/cardiologia-computer.mp4", poster: "/video/2026-11/cardiologia-computer.jpg" }}
              descrizione="Ripresa di Corioli Cardiologia su un archivio di prova: i pazienti sopra l'obiettivo di LDL in dashboard, una visita con pressione e valore precedente, ECG con il QTc calcolato con quattro formule, esami di laboratorio con LDL, non-HDL ed eGFR calcolati, CHA2DS2-VASc e HAS-BLED, e il referto PDF."
            />

            <div className="mt-10 sm:mt-12 flex flex-col items-center text-center px-2">
              {/* sm:flex-wrap: con tre voci, fra 640 e 768px la riga non ci sta. */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-x-4 sm:gap-y-1 w-full sm:w-auto">
                <StoreLink
                  edizione="cardiologia"
                  location="cardiologia_hero"
                  className="inline-flex items-center justify-center gap-3 bg-brand-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-brand-700 transition-colors shadow-soft hover:shadow-md text-base"
                >
                  <Image src="/ms-store-badge.svg" alt="Microsoft" width={20} height={20} />
                  Scarica per Windows
                </StoreLink>
                <DemoLink
                  edizione="cardiologia"
                  location="cardiologia_hero"
                  className="inline-flex items-center justify-center gap-2 text-brand-800 bg-white border-2 border-brand-700 px-6 py-3 sm:py-4 rounded-xl font-semibold hover:bg-brand-50 transition-colors"
                >
                  <MonitorPlay size={18} aria-hidden="true" /> Prova la demo nel browser
                </DemoLink>
                <Link
                  href="#funzionalita"
                  className="inline-flex items-center justify-center gap-2 text-brand-800 bg-white border-2 border-brand-700 px-6 py-3 sm:py-4 rounded-xl font-semibold hover:bg-brand-50 transition-colors"
                >
                  Guarda cosa contiene <ArrowRight size={18} />
                </Link>
              </div>
              <p className="text-sm text-gray-500 mt-4 flex flex-col sm:flex-row sm:justify-center gap-1 sm:gap-2">
                <span>Microsoft Store · 30 giorni di prova gratuita, senza carta di credito</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span>
                  Su Mac{" "}
                  <Link
                    href="/download#cardiologia"
                    className="text-brand-600 hover:text-brand-700 underline underline-offset-2 decoration-brand-300"
                  >
                    con installazione assistita
                  </Link>
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* In breve: risposte secche, utili a chi arriva da una ricerca o da un
            assistente conversazionale e vuole capire in dieci secondi. Il
            paragrafo sopra era il testo dell'hero. */}
        <section className="max-w-4xl mx-auto px-6 md:px-12 pt-8 md:pt-12 mb-24 md:mb-32">
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed text-center text-balance mb-10 md:mb-12">
            Corioli Cardiologia è il software gestionale per lo studio di
            cardiologia: cartella clinica cardiologica, moduli per
            elettrocardiogramma, ecocardiogramma e
            TC coronarica, indici calcolati con la formula in chiaro e referti
            PDF pronti da consegnare. I dati delle persone che segui restano nel
            tuo studio.
          </p>
          <div className="bg-white rounded-3xl border border-gray-100 shadow-card p-6 sm:p-8 md:p-10">
            <h2 className="font-heading text-xl font-bold text-gray-900 mb-6">
              Corioli Cardiologia in breve
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5">
              {inBreve.map((item) => (
                <div key={item.label} className="border-t border-gray-100 pt-4">
                  <dt className="text-xs font-bold uppercase tracking-wider text-brand-600 mb-1.5">
                    {item.label}
                  </dt>
                  <dd className="text-sm text-gray-600 leading-relaxed">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* La galleria, sotto il film: per chi vuole guardare ogni schermata
            da vicino, visita e referto interi compresi. */}
        <section id="interfaccia" className="pb-20 md:pb-28 scroll-mt-24">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12">
            <ScreenshotGallery
              screenshots={screenshots}
              frameRatio={SCREENSHOT_RATIO}
              title="Guarda ogni schermata da vicino"
              prioritaria={false}
              intro={
                <>
                  Corioli Cardiologia com&apos;è davvero, su un archivio di
                  prova con tutti i moduli accesi. Nella visita e nel referto
                  PDF{" "}
                  <strong className="text-brand-700">
                    scorri all&apos;interno della finestra
                  </strong>{" "}
                  per vederli interi.
                </>
              }
            />
          </div>
        </section>

        {/* Pain points */}
        <section className="py-20 md:py-28 bg-white border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Cosa non funziona senza un gestionale cardiologico
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Un software amministrativo o un documento di testo non conoscono
                la differenza fra una frazione di eiezione e una nota libera.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {painPoints.map((point) => (
                <div
                  key={point.title}
                  className="p-6 sm:p-8 rounded-2xl border border-gray-100 bg-gray-50/50 hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-500 mb-6">
                    <point.icon size={24} />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-gray-900 mb-3">
                    {point.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* La visita: la parte sempre presente, poi i moduli da accendere */}
        <section id="funzionalita" className="py-20 md:py-28 scroll-mt-32">
          <div className="max-w-5xl mx-auto px-6 md:px-12">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                La visita cardiologica: essenziale all'apertura, completa quando serve
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Un solo tipo di visita, come in ambulatorio, nell'ordine in cui
                esce nel referto. L'ordine e i contenuti li ha dettati un team
                di cardiologi, non la comodità del software.
              </p>
            </div>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {sezioniVisita.map((sezione) => (
                <li
                  key={sezione.numero}
                  className="bg-white rounded-2xl border border-gray-100 shadow-soft p-6 flex gap-4 sm:gap-5"
                >
                  {/* Larghezza fissa: "01" e "08" sono larghi in modo diverso
                      e i titoli partivano ognuno da un punto suo. */}
                  <span
                    aria-hidden="true"
                    className="font-heading font-bold text-brand-200 text-2xl leading-none shrink-0 pt-0.5 w-9"
                  >
                    {sezione.numero}
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-gray-900 mb-2">
                      {sezione.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">
                      {sezione.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-16">
              <h3 className="font-heading text-2xl font-bold text-gray-900 mb-3 text-center">
                Moduli da accendere quando servono
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto text-center mb-8">
                Partono spenti e si accendono uno per uno dalle impostazioni: la
                maschera resta corta per le visite che si refertano in poche
                righe. Un modulo spento ma compilato in una visita passata
                resta visibile in quella visita.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {moduliOpzionali.map((modulo) => (
                  <li
                    key={modulo.title}
                    className="bg-gray-50 rounded-2xl border border-gray-100 p-5"
                  >
                    <h4 className="font-bold text-gray-900 mb-1.5">{modulo.title}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {modulo.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-sm text-gray-500 leading-relaxed mt-10 max-w-2xl mx-auto text-center">
              Nella colonna di sinistra restano sempre a vista i parametri vitali
              (pressione arteriosa, frequenza cardiaca, fumo), il peso con il
              BMI, gli esami di laboratorio con gli indici calcolati e le
              immagini da allegare al PDF.
            </p>
          </div>
        </section>

        {/* Funzionalità */}
        <section className="py-20 md:py-28 bg-white border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Funzionalità del software di cardiologia
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Sviluppato insieme a un team di cardiologi che ne dettano i
                requisiti clinici: soglie, punteggi e struttura del referto
                arrivano da lì.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature) => (
                // Da telefono l'icona sta sopra il titolo: accanto lasciava al
                // testo una colonna di 200px.
                <div
                  key={feature.title}
                  className="flex flex-col sm:flex-row gap-4 sm:gap-6 p-6 sm:p-8 bg-white rounded-2xl border border-gray-100 shadow-card"
                >
                  <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 shrink-0">
                    <feature.icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-xl text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Indici calcolati */}
        <section className="py-20 md:py-28">
          <div className="max-w-4xl mx-auto px-6 md:px-12">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Gli indici calcolati, con formula e limiti dichiarati
              </h2>
              <p className="text-gray-600">
                Ogni valore compare in un riquadro separato e riporta la formula
                da cui nasce. Nessuno viene scritto in automatico nel referto.
              </p>
            </div>
            {/* Da telefono una scheda per indice: la tabella a tre colonne
                usciva dallo schermo e la colonna dei limiti non si vedeva. */}
            <ul className="sm:hidden flex flex-col gap-3 list-none p-0 m-0">
              {indici.map((riga) => (
                <li
                  key={riga.nome}
                  className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5"
                >
                  <p className="font-bold text-gray-900 mb-1">{riga.nome}</p>
                  <p className="text-[15px] text-gray-700 leading-relaxed">{riga.formula}</p>
                  {/* Il trattino è un segnaposto della tabella: da solo, in
                      una scheda, sembrava un errore. */}
                  {riga.nota !== "—" && (
                    <p className="text-sm text-gray-500 leading-relaxed mt-2">{riga.nota}</p>
                  )}
                </li>
              ))}
            </ul>
            <div className="hidden sm:block overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
              <table className="w-full min-w-[560px] text-sm">
                <thead>
                  <tr className="bg-brand-50 border-b border-brand-100">
                    <th className="px-6 py-4 text-left font-bold text-gray-900">
                      Indice
                    </th>
                    <th className="px-6 py-4 text-left font-bold text-gray-900">
                      Formula o fonte
                    </th>
                    <th className="px-6 py-4 text-left font-bold text-gray-900">
                      Limite applicato
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {indici.map((riga) => (
                    <tr
                      key={riga.nome}
                      className="border-b border-gray-100 even:bg-gray-50/50"
                    >
                      <td className="px-6 py-4 text-gray-900 font-semibold">
                        {riga.nome}
                      </td>
                      <td className="px-6 py-4 text-gray-600">{riga.formula}</td>
                      <td className="px-6 py-4 text-gray-500 text-xs">
                        {riga.nota}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-5 p-6 md:p-8 rounded-2xl bg-amber-50/60 border border-amber-100">
              <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <AlertTriangle size={22} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-gray-900 mb-2">
                  Cosa non troverai, e perché
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Lo SCORE2 è implementato e coperto da test, ma resta
                  disattivato: i coefficienti pubblicati stanno solo nel
                  materiale supplementare della linea guida e non è stato
                  possibile verificarli sulla fonte primaria. L'applicazione
                  mostra il motivo invece di un numero di rischio potenzialmente
                  sbagliato, e lo stesso vale per SCORE2-OP e per i percentili
                  MESA. Corioli Cardiologia, inoltre, non è un dispositivo medico
                  certificato: gli indici sono strumenti di supporto, non pongono
                  diagnosi e non propongono soglie terapeutiche.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Confronto */}
        <section className="py-20 md:py-28 bg-white border-y border-gray-100">
          <div className="max-w-4xl mx-auto px-6 md:px-12">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Corioli Cardiologia vs software generici
              </h2>
              <p className="text-gray-600">
                Perché un gestionale verticale cambia le cose rispetto a un
                software amministrativo adattato alla clinica.
              </p>
            </div>
            {/* Senza larghezza minima da telefono: con min-w-[480px] la colonna
                "Software generico" restava fuori dallo schermo e il confronto
                mostrava solo Corioli. */}
            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
              <table className="w-full sm:min-w-[480px] text-sm">
                <thead>
                  <tr className="bg-brand-50 border-b border-brand-100">
                    <th className="px-4 sm:px-6 py-4 text-left font-bold text-gray-900">
                      Funzionalità
                    </th>
                    <th className="px-2 sm:px-6 py-4 text-center font-bold text-brand-700">
                      Corioli
                    </th>
                    <th className="px-2 sm:px-6 py-4 text-center font-bold text-gray-500">
                      <span className="sm:hidden">Generico</span>
                      <span className="hidden sm:inline">Software generico</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {genericComparison.map((row) => (
                    <tr
                      key={row.feature}
                      className="border-b border-gray-100 even:bg-gray-50/50"
                    >
                      <td className="px-4 sm:px-6 py-4 text-gray-700 font-medium">
                        {row.feature}
                      </td>
                      <td className="px-2 sm:px-6 py-4 text-center">
                        <ComparisonCell value={row.corioli} />
                      </td>
                      <td className="px-2 sm:px-6 py-4 text-center">
                        <ComparisonCell value={row.generic} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Download */}
        <section className="py-20 md:py-28">
          <div className="max-w-4xl mx-auto px-6 md:px-12">
            <div className="bg-brand-900 rounded-3xl px-6 py-10 sm:p-10 md:p-14 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600 rounded-full blur-[80px] opacity-40 transform translate-x-1/2 -translate-y-1/2" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <HeartPulse size={28} className="text-white" />
                </div>
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">
                  Prova Corioli Cardiologia per 30 giorni
                </h2>
                <p className="text-brand-100 text-lg mb-2 max-w-xl mx-auto">
                  Scaricala dal Microsoft Store e usala in ambulatorio senza
                  carta di credito e senza vincoli. Su Mac la installiamo
                  insieme a te in una breve call.
                </p>
                <p className="text-brand-200 text-sm mb-10">
                  30€/mese, tutto incluso · disdici quando vuoi
                </p>
                {/* Da telefono i due pulsanti hanno la stessa larghezza. */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
                  <StoreLink
                    edizione="cardiologia"
                    location="cardiologia_cta"
                    className="inline-flex items-center justify-center gap-3 bg-white text-brand-900 px-8 py-4 rounded-xl font-bold hover:bg-brand-50 transition-colors shadow-md text-base"
                  >
                    <Image src="/ms-store-badge.svg" alt="Microsoft" width={20} height={20} />
                    Scarica per Windows
                  </StoreLink>
                  <MacRequestLink
                    edizione="cardiologia"
                    location="cardiologia_cta"
                    className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors text-base"
                  >
                    <Apple size={20} /> Richiedi per Mac
                  </MacRequestLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 md:py-28 bg-white border-y border-gray-100">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Domande frequenti sul gestionale per cardiologi
              </h2>
              <p className="text-gray-600">
                Le risposte che i cardiologi ci chiedono più spesso prima di
                provare un software per l'ambulatorio.
              </p>
            </div>
            <FaqList items={faqs} variant="muted" />
          </div>
        </section>

        {/* Link interni */}
        <section className="max-w-4xl mx-auto px-6 md:px-12 pt-8 border-t border-gray-100">
          <nav
            aria-label="Link correlati"
            className="flex flex-wrap justify-center gap-6 text-sm font-medium text-gray-500"
          >
            <Link
              href="/specializzazioni"
              className="inline-block py-1 hover:text-brand-600 transition-colors"
            >
              Tutte le specializzazioni
            </Link>
            <Link
              href="/ginecologia"
              className="inline-block py-1 hover:text-brand-600 transition-colors"
            >
              Gestionale per ginecologi
            </Link>
            <Link
              href="/funzionalita"
              className="inline-block py-1 hover:text-brand-600 transition-colors"
            >
              Funzionalità
            </Link>
            <Link href="/prezzi" className="inline-block py-1 hover:text-brand-600 transition-colors">
              Prezzi
            </Link>
            <Link
              href="/blog/gestionale-per-cardiologi-cosa-cercare"
              className="inline-block py-1 hover:text-brand-600 transition-colors"
            >
              Come scegliere un gestionale cardiologico
            </Link>
            <Link
              href="/blog/calcium-score-cad-rads-tc-coronarica"
              className="inline-block py-1 hover:text-brand-600 transition-colors"
            >
              Calcium score e CAD-RADS 2.0
            </Link>
            <Link
              href="/blog/egfr-ckd-epi-cockcroft-gault-doac"
              className="inline-block py-1 hover:text-brand-600 transition-colors"
            >
              eGFR o Cockcroft-Gault
            </Link>
            <Link href="/gdpr" className="inline-block py-1 hover:text-brand-600 transition-colors">
              Sicurezza e GDPR
            </Link>
            <Link
              href="/contatti"
              className="inline-block py-1 hover:text-brand-600 transition-colors"
            >
              Contatti
            </Link>
          </nav>
        </section>
      </div>
    </>
  );
}
