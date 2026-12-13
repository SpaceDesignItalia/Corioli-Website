"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { posthog } from "@/lib/posthog-client";
import {
  ArrowRight,
  CheckCircle2,
  Shield,
  Zap,
  LayoutDashboard,
  Clock,
  Calculator,
  Baby,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import clsx from "clsx";
import { MS_STORE_URL } from "@/lib/ms-store";

// Le FAQ della home: mostrate in pagina e dichiarate come FAQPage nei dati
// strutturati. Le due cose devono restare allineate, perche Google accetta il
// markup FAQ solo se le stesse domande e risposte sono visibili all'utente.
const homeFaqs = [
  {
    question: "Che cos'è Corioli?",
    answer:
      "Corioli è un gestionale medico per dottori e studi specialistici privati: cartella clinica elettronica, anamnesi strutturata, refertazione PDF e calcolatori clinici integrati nella visita. È un'applicazione desktop per Windows e macOS e i dati dei pazienti restano salvati in locale, sul computer dello studio.",
  },
  {
    question: "Per quali medici è pensato Corioli?",
    answer:
      "Corioli nasce per i medici specialisti che lavorano in libera professione. Le edizioni disponibili oggi sono due: ginecologia e ostetricia, con cartella ostetrica elettronica e calcolatori fetali, e cardiologia, con moduli per elettrocardiogramma, ecocardiogramma e TC coronarica. Il modulo di pediatria è ancora in sviluppo. È adatto a chi cerca un software clinico e non un gestionale amministrativo adattato alla sanità.",
  },
  {
    question: "Dove vengono salvati i dati dei pazienti?",
    answer:
      "Sul computer dello studio. Corioli è progettato secondo il principio della privacy by design: le cartelle cliniche non vengono trasmesse a server esterni e il fornitore non vi accede in alcun modo. Il medico resta l'unico titolare del trattamento e, per l'uso standard del software, non serve un DPA con noi perché non esiste un responsabile esterno del trattamento.",
  },
  {
    question: "Quanto costa Corioli?",
    answer:
      "Corioli costa 30€ al mese, tutto incluso: cartella clinica elettronica illimitata, anagrafica pazienti, refertazione PDF e calcolatori clinici avanzati, senza moduli a pagamento né costi di attivazione. La migrazione dei dati storici da Word, Excel o altri gestionali è un servizio facoltativo su preventivo.",
  },
  {
    question: "Posso provarlo prima di acquistarlo?",
    answer:
      "Sì. La prova gratuita dura 30 giorni, non richiede carta di credito e non prevede costi di attivazione né vincoli contrattuali. È pensata per essere usata nell'ambulatorio reale, così da valutare il software su un ciclo di visite completo.",
  },
  {
    question: "Corioli include agenda e fatturazione?",
    answer:
      "Non ancora: agenda e fatturazione elettronica sono in sviluppo. Oggi Corioli copre la parte clinica della visita — cartella, anamnesi, calcolatori, referti e documenti del paziente — mentre per la gestione amministrativa e per gli adempimenti fiscali serve ancora uno strumento separato.",
  },
];

const homeFaqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://corioli.it/#faq",
  mainEntity: homeFaqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

// Peso fetale mediano (g) per settimana, 20-40: stessi valori della tabella di
// Hadlock nell'app (Corioli, src/utils/fetalGrowthCentiles.ts), così il widget
// mostra quello che il medico vede davvero in visita.
const HADLOCK_P50_GRAMS: Record<number, number> = {
  20: 331, 21: 398, 22: 472, 23: 558, 24: 653, 25: 761, 26: 881, 27: 1013,
  28: 1160, 29: 1320, 30: 1493, 31: 1681, 32: 1882, 33: 2098, 34: 2327,
  35: 2570, 36: 2826, 37: 3097, 38: 3375, 39: 3657, 40: 3944,
};

// Tracciato ECG del widget di cardiologia: tre complessi PQRST in un viewBox
// 100x100 (linea isoelettrica a y=60). Il nastro animato ne affianca due copie.
const ECG_BEAT_WIDTH = 100 / 3;
const ECG_PATH = [0, 1, 2]
  .map((i) => {
    const x = (dx: number) => (i * ECG_BEAT_WIDTH + dx).toFixed(2);
    return [
      `${i === 0 ? "M" : "L"} ${x(0)},60`,
      `L ${x(4)},60 Q ${x(6.5)},51 ${x(9)},60`, // onda P
      `L ${x(12)},60 L ${x(13)},65 L ${x(15)},14 L ${x(17)},74 L ${x(18.5)},60`, // QRS
      `L ${x(21)},60 Q ${x(24.5)},46 ${x(28)},60`, // tratto ST e onda T
      `L ${x(ECG_BEAT_WIDTH)},60`,
    ].join(" ");
  })
  .join(" ");

export default function Home() {
  const [activeTab, setActiveTab] = useState<"ostetricia" | "cardiologia">(
    "ostetricia",
  );
  const [savedHours, setSavedHours] = useState(0);

  // Load active tab from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("corioli_dashboard_tab");
    if (saved === "ostetricia" || saved === "cardiologia") {
      setActiveTab(saved);
    }
  }, []);

  // Save active tab to localStorage
  useEffect(() => {
    localStorage.setItem("corioli_dashboard_tab", activeTab);
  }, [activeTab]);

  // Animate saved hours counter (time-based so the duration holds regardless of render speed)
  useEffect(() => {
    const end = 210;
    const duration = 2200;
    let raf: number;
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setSavedHours(Math.round(end * eased));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    return () => cancelAnimationFrame(raf);
  }, []);

  const [gestationalWeeks, setGestationalWeeks] = useState(20);
  const [gestationalDays, setGestationalDays] = useState(3);
  const [heartRate, setHeartRate] = useState(72);
  const [egfr, setEgfr] = useState(78);
  const [bmi, setBmi] = useState(22.4);
  const [barHeights, setBarHeights] = useState([20, 35, 55, 75, 95]);
  const [bmiGraph, setBmiGraph] = useState([20, 25, 40, 65, 85]);

  // Typewriter state
  const toolsOst = [
    "Calcolo Età Gestazionale (LMP)...",
    "Stima Peso Fetale (Hadlock)...",
    "Percentili Biometria Fetale...",
    "Calcolo BMI e Delta Peso...",
    "Flussimetria Arteria Ombelicale...",
    "Grafico Crescita Fetale...",
  ];
  // Solo indici che l'app di cardiologia calcola davvero (README di
  // CorioliGenerale, "Indici calcolati"). SCORE2 è disattivato: non va qui.
  const toolsCardio = [
    "QTc secondo Bazett...",
    "CHA2DS2-VASc e HAS-BLED...",
    "eGFR CKD-EPI 2021 e stadio KDIGO...",
    "LDL Friedewald e Colesterolo non-HDL...",
    "HOMA-IR...",
    "Fascia Agatston del Calcium Score...",
  ];
  const currentTools = activeTab === "ostetricia" ? toolsOst : toolsCardio;

  const [currentToolIndex, setCurrentToolIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Dashboard live animations
  useEffect(() => {
    const interval = setInterval(() => {
      setGestationalDays((prev) => {
        if (prev === 6) {
          setGestationalWeeks((w) => (w >= 40 ? 20 : w + 1));
          return 0;
        }
        return prev + 1;
      });

      setHeartRate((prev) => {
        let diff = Math.floor(Math.random() * 3) - 1; // -1 to +1
        let next = prev + diff;
        if (next < 68) next = 68;
        if (next > 76) next = 76;
        return next;
      });

      setEgfr((prev) => {
        let diff = Math.floor(Math.random() * 5) - 2; // -2 to +2
        let next = prev + diff;
        if (next < 52) next = 52;
        if (next > 96) next = 96;
        return next;
      });

      setBmi((prev) => {
        let diff = Math.random() * 0.2 - 0.1; // -0.1 to +0.1
        let next = prev + diff;
        if (next < 18) next = 18;
        if (next > 28) next = 28;
        return parseFloat(next.toFixed(1));
      });

      setBarHeights((prev) =>
        prev.map((h, i) => {
          const bases = [20, 35, 55, 75, 95];
          let diff = Math.floor(Math.random() * 5) - 2; // Jitter around realistic ascending curve
          return bases[i] + diff;
        }),
      );

      setBmiGraph((prev) =>
        prev.map((h, i) => {
          const bases = [20, 25, 40, 65, 85];
          let diff = Math.floor(Math.random() * 3) - 1; // Tiny jitter
          return bases[i] + diff;
        }),
      );
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  const bmiStatus =
    bmi < 18.5
      ? {
          label: "Sottopeso",
          color: "text-blue-300",
          bg: "bg-blue-500/20",
          border: "border-blue-500/30",
        }
      : bmi < 25
        ? {
            label: "Normopeso",
            color: "text-green-300",
            bg: "bg-green-500/20",
            border: "border-green-500/30",
          }
        : {
            label: "Sovrappeso",
            color: "text-orange-300",
            bg: "bg-orange-500/20",
            border: "border-orange-500/30",
          };

  // Stadi KDIGO della filtrazione glomerulare (mL/min/1,73 m²).
  const egfrStatus =
    egfr >= 90
      ? {
          label: "G1 · Normale",
          color: "text-green-300",
          bg: "bg-green-500/20",
          border: "border-green-500/30",
        }
      : egfr >= 60
        ? {
            label: "G2 · Lieve riduzione",
            color: "text-green-300",
            bg: "bg-green-500/20",
            border: "border-green-500/30",
          }
        : {
            label: "G3a · Lieve-moderata",
            color: "text-orange-300",
            bg: "bg-orange-500/20",
            border: "border-orange-500/30",
          };

  // Typewriter effect
  useEffect(() => {
    // ensure we don't go out of bounds if switching tabs
    const validIndex = currentToolIndex % currentTools.length;
    const currentString = currentTools[validIndex];
    let typingSpeed = isDeleting ? 30 : 60;

    if (!isDeleting && typedText === currentString) {
      typingSpeed = 2000; // Pause before deleting
      const timeout = setTimeout(() => setIsDeleting(true), typingSpeed);
      return () => clearTimeout(timeout);
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setCurrentToolIndex((prev) => (prev + 1) % currentTools.length);
      typingSpeed = 500; // Pause before typing next
      const timeout = setTimeout(() => {}, typingSpeed);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setTypedText(
        currentString.substring(0, typedText.length + (isDeleting ? -1 : 1)),
      );
    }, typingSpeed);

    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typedText, isDeleting, currentToolIndex]);

  // Peso fetale stimato del widget: mediana interpolata fra una settimana e
  // l'altra. Prima era una formula inventata che a 12 settimane dava 141 g.
  const nextWeekWeight =
    HADLOCK_P50_GRAMS[Math.min(gestationalWeeks + 1, 40)];
  const fetalWeight = Math.round(
    HADLOCK_P50_GRAMS[gestationalWeeks] +
      ((nextWeekWeight - HADLOCK_P50_GRAMS[gestationalWeeks]) *
        gestationalDays) /
        7,
  );
  // DPP coerente con l'epoca mostrata: oggi + i giorni che mancano a 40+0.
  const dueDate = new Date(
    Date.now() +
      (280 - (gestationalWeeks * 7 + gestationalDays)) * 24 * 60 * 60 * 1000,
  ).toLocaleDateString("it-IT", { day: "numeric", month: "short", year: "numeric" });

  // QTc secondo Bazett (QT / √RR, RR in secondi), come nell'app di cardiologia.
  const QT_MS = 380;
  const qtc = Math.round(QT_MS / Math.sqrt(60 / heartRate));

  return (
    <div className="pt-32 pb-16">
      {/* Refined Two-Column Hero */}
      <section className="relative max-w-7xl mx-auto px-6 md:px-12 pt-4 md:pt-8 pb-24 overflow-visible">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="max-w-xl">
            <div className="text-brand-700 font-bold text-[11px] md:text-xs tracking-[0.2em] uppercase mb-6 font-sans">
              SOFTWARE GESTIONALE MEDICO
            </div>
            <h1 className="font-heading text-[2rem] sm:text-5xl md:text-6xl lg:text-7xl text-gray-950 leading-[1.1] sm:leading-[1.0] mb-6 tracking-tight">
              Il gestionale medico <br />
              che rispetta <br />
              <span className="text-brand-600">il tuo tempo</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed font-sans max-w-[90%]">
              Corioli è il software gestionale medico per studi
              specialistici, con un'edizione per la ginecologia e l'ostetricia
              e una per la cardiologia. Non adattato, non generico: una
              cartella clinica elettronica pensata per come lavori davvero.
            </p>

            <ul className="flex flex-col gap-4 mb-8">
              {[
                "Cartella clinica elettronica specializzata",
                "Calcolatori clinici e strumenti nativi in visita",
                "Dati salvati nel pieno rispetto del GDPR",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 text-gray-700 font-medium text-base md:text-lg"
                >
                  <div className="flex-shrink-0 w-5 h-5 flex items-center justify-center">
                    <CheckCircle2 size={18} className="text-brand-600" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
              <Link
                href="/download"
                className="w-full sm:w-auto bg-brand-800 text-white px-8 py-4 rounded-xl font-bold hover:bg-brand-950 transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2 group text-lg"
                onClick={() => posthog.capture("hero_cta_clicked", { location: "hero" })}
              >
                Inizia la prova gratuita{" "}
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <Link
                href="/funzionalita"
                className="w-full sm:w-auto bg-white text-gray-700 border border-gray-200 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all hover:border-gray-300 flex items-center justify-center text-lg shadow-sm"
              >
                Scopri le funzionalità
              </Link>
            </div>
            <p className="text-sm text-gray-500 font-medium">
              Nessuna carta di credito richiesta &bull; Prova gratuita di 30
              giorni &bull; Disponibile su <a href={MS_STORE_URL.ginecologia} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-brand-600 transition-colors">Microsoft Store</a>
            </p>
          </div>

          {/* Right Content - Time Dial Visual */}
          <div className="relative flex justify-center">
            <div className="relative w-full max-w-[420px] aspect-square">
              {/* Soft glow */}
              {/* -inset-4 sotto sm: con -inset-10 l'alone usciva di 16px dal
                  padding della pagina e su iOS la home scorreva di lato. */}
              <div className="absolute -inset-4 sm:-inset-10 bg-brand-100/50 rounded-full blur-3xl pointer-events-none"></div>

              {/* Outer faint ring */}
              <div className="absolute -inset-4 sm:-inset-6 border border-brand-100/70 rounded-full"></div>

              {/* Watch Face */}
              <div className="absolute inset-1 sm:inset-2">
                <div className="absolute inset-0 bg-white rounded-full border border-gray-100 shadow-[0_25px_70px_-20px_rgba(16,37,37,0.25)]"></div>

                <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full">
                  <defs>
                    <linearGradient
                      id="heroArcGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#5ba6a6" />
                      <stop offset="100%" stopColor="#275858" />
                    </linearGradient>
                  </defs>

                  {/* Tick marks, flush with the rim like a watch */}
                  {Array.from({ length: 60 }).map((_, i) => {
                    const isHour = i % 5 === 0;
                    return (
                      <line
                        key={i}
                        x1="100"
                        y1={isHour ? 8 : 9.5}
                        x2="100"
                        y2={isHour ? 15 : 13}
                        stroke={isHour ? "#8cc7c7" : "#e5e7eb"}
                        strokeWidth={isHour ? 2.5 : 1}
                        strokeLinecap="round"
                        transform={`rotate(${i * 6} 100 100)`}
                      />
                    );
                  })}

                  {/* Track */}
                  <circle
                    cx="100"
                    cy="100"
                    r="74"
                    fill="none"
                    stroke="#d9eeee"
                    strokeWidth="6"
                  />
                  {/* Progress arc, fills as the hours counter runs */}
                  <circle
                    cx="100"
                    cy="100"
                    r="74"
                    fill="none"
                    stroke="url(#heroArcGradient)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray={100}
                    strokeDashoffset={100 - (savedHours / 210) * 62}
                    transform="rotate(-90 100 100)"
                  />
                  {/* Arc tip knob */}
                  {(() => {
                    const angle =
                      2 * Math.PI * ((savedHours / 210) * 0.62) - Math.PI / 2;
                    return (
                      <circle
                        cx={100 + 74 * Math.cos(angle)}
                        cy={100 + 74 * Math.sin(angle)}
                        r="5"
                        fill="#ffffff"
                        stroke="#2d6b6b"
                        strokeWidth="2.5"
                      />
                    );
                  })()}
                </svg>

                {/* Dial center */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <div className="w-10 h-10 bg-brand-50 rounded-full border border-brand-100 flex items-center justify-center text-brand-600 mb-4">
                    <Clock size={18} />
                  </div>
                  <div className="text-6xl sm:text-7xl font-black text-gray-950 leading-none tracking-tight">
                    {savedHours}
                    <span className="text-3xl sm:text-4xl font-bold text-brand-500">
                      h
                    </span>
                  </div>
                  <div className="text-[11px] text-gray-500 font-bold uppercase tracking-[0.15em] mt-3">
                    Restituite ogni anno
                  </div>
                </div>
              </div>

              {/* Floating Badge - Stats */}
              <div className="absolute -bottom-4 -left-2 sm:-left-6 bg-white rounded-2xl shadow-card border border-gray-100 px-6 py-5 animate-float z-20">
                <div className="text-3xl font-black text-brand-800 leading-none">
                  18.000+
                </div>
                <div className="text-[11px] text-gray-500 font-bold uppercase tracking-wider mt-1.5">
                  Pazienti gestiti
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props Grid */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Progettato per la pratica clinica
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ogni funzionalità è stata studiata osservando il lavoro quotidiano
            dei medici, per eliminare clic inutili e frizioni amministrative.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-soft hover:shadow-card transition-shadow">
            <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 mb-6">
              <LayoutDashboard size={24} />
            </div>
            <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">
              Interfaccia Intuitiva
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Design pulito e reattivo che riduce il carico cognitivo. Trova le
              informazioni del paziente in una frazione del tempo.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-soft hover:shadow-card transition-shadow">
            <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 mb-6">
              <Zap size={24} />
            </div>
            <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">
              Refertazione Rapida
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Genera PDF impeccabili con un clic. I template precompilati si
              adattano al tuo stile di scrittura e alla tua specializzazione.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-soft hover:shadow-card transition-shadow">
            <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 mb-6">
              <Shield size={24} />
            </div>
            <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">
              Sicurezza Dati (GDPR)
            </h3>
            <p className="text-gray-600 leading-relaxed">
              I dati restano nel tuo studio: archiviazione locale, nessuna
              trasmissione a server esterni e nessun accesso del fornitore
              alle cartelle cliniche.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Highlight - Interactive Calcolo Datazione */}
      <section className="py-16 sm:py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-1 gap-y-10 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-10 lg:items-center [grid-template-areas:'intro'_'cards'_'mockup'_'link'] lg:[grid-template-areas:'intro_mockup'_'cards_mockup'_'link_mockup']">
          <div className="[grid-area:intro]">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-wider mb-6">
              <Calculator size={14} /> Strumenti Integrati
            </div>
            <h2 className="font-heading text-2xl min-[400px]:text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              <span className="block">
                Ottimizza il tempo:
              </span>
              <span className="block">
                la tua risorsa più preziosa.
              </span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              I medici italiani perdono molto tempo in operazioni ripetitive.
              Corioli può restituirti fino a 210 ore l&apos;anno grazie a
              calcolatori integrati che si aggiornano in tempo reale.
            </p>
          </div>

          <div className="[grid-area:cards]">
            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <div className="text-sm text-gray-500 mb-1">
                  Tempo risparmiato
                </div>
                <div className="text-3xl font-bold text-brand-600">
                  {savedHours}h
                  <span className="text-lg font-normal text-gray-500">
                    /anno
                  </span>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <div className="text-sm text-gray-500 mb-1">Visite</div>
                <div className="text-3xl font-bold text-brand-600 mt-1">
                  +2
                  <span className="text-lg font-normal text-gray-500">
                    /sessione
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="[grid-area:mockup] relative w-full max-w-lg mx-auto lg:max-w-none">
            {/* Visual Interactive Element - Dashboard Mockup */}
            <div className="bg-brand-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 relative overflow-hidden flex flex-col shadow-2xl w-full min-h-0 h-auto lg:aspect-square">
              <div className="absolute top-0 right-0 w-80 h-80 bg-brand-600 rounded-full blur-[100px] opacity-30 -translate-y-1/2 translate-x-1/3"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-800 rounded-full blur-[80px] opacity-40 translate-y-1/2 -translate-x-1/3"></div>

              {/* Dashboard Navigation Tabs */}
              <div className="relative z-20 flex bg-brand-950 p-1 rounded-xl mb-4 border border-brand-800 shadow-inner">
                <button
                  onClick={() => { setActiveTab("ostetricia"); posthog.capture("dashboard_tab_switched", { tab: "ostetricia" }); }}
                  className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold tracking-wider uppercase transition-all duration-300 ${activeTab === "ostetricia" ? "bg-brand-600 text-white shadow-md" : "text-brand-400 hover:text-brand-200"}`}
                >
                  Ginecologia & Ostetricia
                </button>
                <button
                  onClick={() => { setActiveTab("cardiologia"); posthog.capture("dashboard_tab_switched", { tab: "cardiologia" }); }}
                  className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold tracking-wider uppercase transition-all duration-300 ${activeTab === "cardiologia" ? "bg-brand-600 text-white shadow-md" : "text-brand-400 hover:text-brand-200"}`}
                >
                  Cardiologia
                </button>
              </div>

              {/* Terminal/Search Header */}
              <div className="relative z-10 w-full bg-brand-950 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 border border-brand-800 shadow-inner flex items-center gap-2 sm:gap-3 min-w-0">
                <div className="text-brand-400 shrink-0">
                  <svg
                    className="w-4 h-4 sm:w-[18px] sm:h-[18px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                </div>
                <div className="font-mono text-brand-100 text-xs sm:text-sm md:text-base flex-1 flex items-center min-w-0">
                  <span className="opacity-50 mr-1.5 sm:mr-2 shrink-0">&gt;</span>
                  <span className="truncate">{typedText}</span>
                  <span className="inline-block w-2 h-3.5 sm:h-4 bg-brand-400 ml-1 shrink-0 animate-pulse"></span>
                </div>
              </div>

              {/* Calculators Grid: 1 col su mobile per evitare grafici schiacciati */}
              <div className="relative z-10 flex-1 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 min-h-0">
                {activeTab === "ostetricia" ? (
                  <>
                    {/* Calc 1 */}
                    <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 sm:p-5 border border-white/10 flex flex-col justify-center">
                      <div className="text-brand-100 text-xs font-bold uppercase tracking-wider mb-2">
                        Datazione
                      </div>
                      <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                        {gestationalWeeks}
                        <span className="text-base sm:text-lg text-brand-300 font-normal">
                          w
                        </span>{" "}
                        +{gestationalDays}
                        <span className="text-base sm:text-lg text-brand-300 font-normal">
                          d
                        </span>
                      </div>
                      {/* La data dipende dal giorno in cui si apre la pagina: il
                          prerender statico e il client possono non coincidere. */}
                      <div className="text-[11px] text-brand-300" suppressHydrationWarning>
                        DPP: {dueDate}
                      </div>
                    </div>

                    {/* Calc 2 - Graph with Growing Fetus */}
                    <div className="bg-white rounded-xl p-4 sm:p-5 shadow-card flex flex-col justify-between sm:row-span-2 relative overflow-hidden">
                      <div className="relative z-10 flex justify-between items-start gap-2">
                        <div className="min-w-0">
                          <div className="text-gray-500 text-[11px] font-bold uppercase tracking-wider mb-1">
                            Peso fetale (Hadlock)
                          </div>
                          <div className="text-xl sm:text-2xl font-bold text-gray-900 transition-all duration-300">
                            {fetalWeight.toLocaleString("it-IT")}
                            <span className="text-sm text-gray-500 font-normal">
                              g
                            </span>
                          </div>
                          <div className="text-xs text-brand-600 font-semibold mt-1">
                            a {gestationalWeeks} settimane
                          </div>
                        </div>
                      </div>

                      {/* Graph with Fetus */}
                      <div className="w-full flex-1 min-h-[11rem] sm:min-h-[9.5rem] lg:min-h-[140px] mt-4 sm:mt-6 relative z-10 border-l-2 border-b-2 border-gray-100">
                        {/* Graph Grid Lines */}
                        <div className="absolute inset-0 flex flex-col justify-between opacity-40 pointer-events-none">
                          <div className="w-full h-px bg-gray-200"></div>
                          <div className="w-full h-px bg-gray-200"></div>
                          <div className="w-full h-px bg-gray-200"></div>
                        </div>
                        <div className="absolute inset-0 flex justify-between opacity-40 pointer-events-none">
                          <div className="h-full w-px bg-gray-200"></div>
                          <div className="h-full w-px bg-gray-200"></div>
                          <div className="h-full w-px bg-gray-200"></div>
                          <div className="h-full w-px bg-gray-200"></div>
                        </div>

                        {/* Percentile Curves */}
                        <svg
                          className="absolute inset-0 w-full h-full touch-none"
                          preserveAspectRatio="none"
                          viewBox="0 0 100 100"
                        >
                          {/* 95th Percentile */}
                          <path
                            d="M 0,100 Q 40,80 100,10"
                            fill="none"
                            stroke="#e2e8f0"
                            strokeWidth="2"
                            strokeDasharray="4 4"
                          />
                          {/* 50th Percentile (Median Growth) */}
                          <path
                            d="M 0,100 Q 60,90 100,30"
                            fill="none"
                            stroke="#14b8a6"
                            strokeWidth="3"
                            className="opacity-60"
                          />
                          {/* 5th Percentile */}
                          <path
                            d="M 0,100 Q 80,95 100,50"
                            fill="none"
                            stroke="#e2e8f0"
                            strokeWidth="2"
                            strokeDasharray="4 4"
                          />
                        </svg>

                        {/* Moving and Scaling Fetus Icon exactly tracking the median curve */}
                        {(() => {
                          const t = (gestationalWeeks - 20) / 20;
                          const left = 120 * t - 20 * t * t;
                          const bottom = 50 * t * t + 20 * t;
                          return (
                            <div
                              className="absolute transition-all duration-700 ease-out flex items-center justify-center shadow-md bg-white rounded-full border-2 border-brand-300 z-20 overflow-hidden"
                              style={{
                                left: `calc(${left}% - 16px)`,
                                bottom: `calc(${bottom}% - 16px)`,
                                width: `${24 + t * 24}px`,
                                height: `${24 + t * 24}px`,
                              }}
                            >
                              {/* Fetus silhouette colored via CSS mask */}
                              <div
                                className="w-[75%] h-[75%] bg-brand-600"
                                style={{
                                  WebkitMaskImage: "url(/feto.png)",
                                  WebkitMaskSize: "contain",
                                  WebkitMaskRepeat: "no-repeat",
                                  WebkitMaskPosition: "center",
                                  maskImage: "url(/feto.png)",
                                  maskSize: "contain",
                                  maskRepeat: "no-repeat",
                                  maskPosition: "center",
                                }}
                              ></div>
                            </div>
                          );
                        })()}
                      </div>
                    </div>

                    {/* Calc 3 */}
                    <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 sm:p-5 border border-white/10 flex flex-col justify-center relative overflow-hidden group">
                      <div className="text-brand-100 text-xs font-bold uppercase tracking-wider mb-2 relative z-10">
                        BMI & Delta Peso
                      </div>
                      <div className="flex items-end gap-2 mb-2 relative z-10 flex-wrap">
                        <div className="text-xl sm:text-2xl font-bold text-white transition-all duration-300">
                          {bmi.toFixed(1)}{" "}
                          <span className="text-sm font-normal text-brand-300">
                            kg/m²
                          </span>
                        </div>
                        <div className="text-xs font-bold text-brand-300 transition-all duration-300 mb-1.5">
                          +{((bmi - 18) * 1.5).toFixed(1)} kg
                        </div>
                      </div>
                      <div
                        className={`relative z-10 inline-flex px-2 py-0.5 rounded-full ${bmiStatus.bg} ${bmiStatus.color} text-[11px] font-bold w-fit border ${bmiStatus.border} transition-colors duration-300`}
                      >
                        {bmiStatus.label}
                      </div>

                      {/* Background mini sparkline graph for weight */}
                      <svg
                        className="absolute bottom-0 left-0 w-full h-16 opacity-20 pointer-events-none"
                        preserveAspectRatio="none"
                        viewBox="0 0 100 100"
                      >
                        <path
                          d={`M 0,${100 - bmiGraph[0]} L 25,${100 - bmiGraph[1]} L 50,${100 - bmiGraph[2]} L 75,${100 - bmiGraph[3]} L 100,${100 - bmiGraph[4]}`}
                          fill="none"
                          stroke="#fff"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ transition: "d 0.7s ease-out" }}
                        />
                      </svg>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Cardio Calc 1 - CHA2DS2-VASc */}
                    <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 sm:p-5 border border-white/10 flex flex-col justify-center relative overflow-hidden group">
                      <div className="text-brand-100 text-xs font-bold tracking-wider mb-2 relative z-10">
                        CHA2DS2-VASc
                      </div>
                      <div className="flex items-end gap-2 mb-2 relative z-10 flex-wrap">
                        <div className="text-2xl sm:text-3xl font-bold text-white">
                          3
                          <span className="text-base sm:text-lg font-normal text-brand-300">
                            {" "}punti
                          </span>
                        </div>
                        <div className="text-xs font-bold text-brand-300 mb-1.5">
                          HAS-BLED 1
                        </div>
                      </div>
                      <div className="text-[11px] text-brand-300 relative z-10">
                        Fibrillazione atriale
                      </div>
                    </div>

                    {/* Cardio Calc 2 - ECG */}
                    <div className="bg-white rounded-xl p-4 sm:p-5 shadow-card flex flex-col justify-between sm:row-span-2 relative overflow-hidden">
                      <div className="relative z-10 flex justify-between items-start gap-2">
                        <div className="min-w-0">
                          <div className="text-gray-500 text-[11px] font-bold uppercase tracking-wider mb-1">
                            Elettrocardiogramma
                          </div>
                          <div className="text-xl sm:text-2xl font-bold text-gray-900 transition-all duration-300">
                            {heartRate}
                            <span className="text-sm text-gray-500 font-normal">
                              {" "}bpm
                            </span>
                          </div>
                          <div className="text-xs text-brand-600 font-semibold mt-1">
                            QTc {qtc} ms (Bazett)
                          </div>
                        </div>
                      </div>

                      {/* Graph - ECG trace scrolling on grid paper */}
                      <div className="w-full flex-1 min-h-[11rem] sm:min-h-[9.5rem] lg:min-h-[140px] mt-4 sm:mt-6 relative z-10 border-l-2 border-b-2 border-gray-100">
                        <div className="absolute inset-0 flex flex-col justify-between opacity-40 pointer-events-none">
                          <div className="w-full h-px bg-gray-200"></div>
                          <div className="w-full h-px bg-gray-200"></div>
                          <div className="w-full h-px bg-gray-200"></div>
                        </div>
                        <div className="absolute inset-0 flex justify-between opacity-40 pointer-events-none">
                          <div className="h-full w-px bg-gray-200"></div>
                          <div className="h-full w-px bg-gray-200"></div>
                          <div className="h-full w-px bg-gray-200"></div>
                          <div className="h-full w-px bg-gray-200"></div>
                        </div>

                        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
                          <div className="flex h-full w-[200%] animate-ecg-scroll motion-reduce:animate-none">
                            {[0, 1].map((copy) => (
                              <svg
                                key={copy}
                                className="h-full w-1/2 shrink-0"
                                preserveAspectRatio="none"
                                viewBox="0 0 100 100"
                              >
                                <path
                                  d={ECG_PATH}
                                  fill="none"
                                  stroke="#14b8a6"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  vectorEffect="non-scaling-stroke"
                                />
                              </svg>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Cardio Calc 3 - eGFR with Sparkline */}
                    <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 sm:p-5 border border-white/10 flex flex-col justify-center relative overflow-hidden group">
                      <div className="text-brand-100 text-xs font-bold tracking-wider mb-2 relative z-10">
                        eGFR (CKD-EPI 2021)
                      </div>
                      <div className="flex items-end gap-2 mb-2 relative z-10 flex-wrap">
                        <div className="text-xl sm:text-2xl font-bold text-white transition-all duration-300">
                          {egfr}{" "}
                          <span className="text-sm font-normal text-brand-300">
                            mL/min/1,73 m²
                          </span>
                        </div>
                      </div>
                      <div
                        className={`relative z-10 inline-flex px-2 py-0.5 rounded-full ${egfrStatus.bg} ${egfrStatus.color} text-[11px] font-bold w-fit border ${egfrStatus.border} transition-colors duration-300`}
                      >
                        {egfrStatus.label}
                      </div>

                      {/* Mini animated chart background */}
                      <svg
                        className="absolute bottom-0 left-0 w-full h-16 opacity-20 pointer-events-none"
                        preserveAspectRatio="none"
                        viewBox="0 0 100 100"
                      >
                        <path
                          d={`M 0,${100 - bmiGraph[0]} L 25,${100 - bmiGraph[1]} L 50,${100 - bmiGraph[2]} L 75,${100 - bmiGraph[3]} L 100,${100 - bmiGraph[4]}`}
                          fill="none"
                          stroke="#fff"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ transition: "d 0.7s ease-out" }}
                        />
                      </svg>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="[grid-area:link]">
            <Link
              href="/funzionalita"
              className="text-brand-700 font-bold inline-flex items-center gap-2 hover:gap-3 transition-all"
            >
              Scopri tutti i calcolatori <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="py-24 bg-brand-50/40 border-y border-brand-100/60">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="text-brand-700 font-bold text-xs tracking-[0.2em] uppercase mb-5">
              Gestionale medico per specialisti
            </div>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
              Perché un dottore dovrebbe scegliere Corioli?
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Se stai cercando un gestionale medico per il tuo studio, Corioli
              nasce per aiutarti a seguire pazienti, visite, referti e dati
              clinici senza perdere tempo in strumenti generici.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-7 border border-brand-100 shadow-soft">
              <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">
                Software per dottori, non per uffici generici
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Corioli organizza anamnesi, diario clinico, referti PDF e
                storico paziente in un workflow pensato per l&apos;ambulatorio
                medico specialistico.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-7 border border-brand-100 shadow-soft">
              <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">
                Cartella clinica elettronica
              </h3>
              <p className="text-gray-600 leading-relaxed">
                I dati del paziente sono sempre ordinati, accessibili e
                protetti nel tuo studio, sotto il tuo controllo e con
                attenzione alla conformità GDPR per informazioni sanitarie
                sensibili.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-7 border border-brand-100 shadow-soft">
              <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">
                Ideale per ginecologia, ostetricia e cardiologia
              </h3>
              <p className="text-gray-600 leading-relaxed">
                I moduli verticali includono strumenti clinici come datazione,
                curve di crescita, percentili, Hadlock, QTc, eGFR e refertazione
                specializzata.{" "}
                <Link
                  href="/ginecologia"
                  className="text-brand-600 font-medium hover:text-brand-700 underline underline-offset-2 decoration-brand-300"
                >
                  Gestionale per ginecologi
                </Link>{" "}
                ·{" "}
                <Link
                  href="/cardiologia"
                  className="text-brand-600 font-medium hover:text-brand-700 underline underline-offset-2 decoration-brand-300"
                >
                  gestionale per cardiologi
                </Link>
                .
              </p>
            </div>
            <div className="bg-white rounded-2xl p-7 border border-brand-100 shadow-soft">
              <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">
                Alternativa moderna a Word, Excel e carta
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Un gestionale studio medico riduce copia-incolla, errori,
                archivi dispersi e lavoro amministrativo, lasciando più spazio
                alla relazione clinica.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ — stesso pattern accordion di /prezzi: le risposte restano nel DOM
          anche da chiuse, quindi i dati strutturati FAQPage restano validi. */}
      <section className="py-24">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(homeFaqStructuredData).replace(/</g, "\\u003c"),
          }}
        />
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Domande frequenti su Corioli
            </h2>
            <p className="text-lg text-gray-600">
              Quello che i medici ci chiedono più spesso prima di scegliere un
              gestionale medico.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
            {homeFaqs.map((item) => (
              <details
                key={item.question}
                className="group bg-white rounded-2xl border border-gray-100 shadow-soft px-6 py-5 open:shadow-card transition-shadow"
                onToggle={(e) => {
                  if ((e.target as HTMLDetailsElement).open) {
                    posthog.capture("home_faq_opened", {
                      question: item.question,
                    });
                  }
                }}
              >
                <summary className="font-bold text-gray-900 cursor-pointer list-none flex items-center justify-between gap-4">
                  {item.question}
                  <span className="text-brand-600 shrink-0 transition-transform group-open:rotate-90">
                    <ArrowRight size={18} />
                  </span>
                </summary>
                <p className="text-gray-600 leading-relaxed mt-3 text-sm md:text-base">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="bg-brand-900 rounded-3xl p-10 md:p-16 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600 rounded-full blur-[80px] opacity-50 transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="relative z-10">
               <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-6">
                 Pronto a ottimizzare il tuo studio?
               </h2>
               <p className="text-brand-100 text-lg mb-10 max-w-2xl mx-auto">
                 Unisciti ai professionisti che hanno già scelto la semplicità e la sicurezza di Corioli per la loro pratica quotidiana.
               </p>
               <div className="flex flex-col sm:flex-row justify-center gap-4">
                 <Link href="/contatti" className="bg-white text-brand-900 px-8 py-4 rounded-xl font-bold hover:bg-brand-50 transition-colors shadow-lg">
                   Richiedi Demo Gratuita
                 </Link>
               </div>
               <div className="flex items-center justify-center gap-2 mt-6 text-sm text-brand-300 font-medium">
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="w-4 h-4 opacity-70">
                   <rect x="1" y="1" width="10" height="10" fill="#F25022"/>
                   <rect x="13" y="1" width="10" height="10" fill="#7FBA00"/>
                   <rect x="1" y="13" width="10" height="10" fill="#00A4EF"/>
                   <rect x="13" y="13" width="10" height="10" fill="#FFB900"/>
                 </svg>
                 <span>Disponibile su <a href={MS_STORE_URL.ginecologia} target="_blank" rel="noopener noreferrer" className="text-brand-200 hover:text-white transition-colors underline underline-offset-2 decoration-brand-400/50">Microsoft Store</a></span>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
