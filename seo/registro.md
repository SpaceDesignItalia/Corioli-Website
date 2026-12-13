# Registro del lavoro SEO e GEO

Una voce per giro, la più recente in fondo.

## 2 novembre 2026

**Problema segnalato da Pablo.** ChatGPT, alla domanda "consigliami un gestionale
per specialisti privati ginecologico", mette Corioli al primo posto ma con due
errori: il logo è quello di Corilus (corilus.be, software house belga per medici
di base, nome quasi uguale) e il prezzo è quello del listino vecchio ("da 15
€/mese, calcolatori avanzati opzionali").

- Causa del logo: per le ricerche sul marchio, Bing e gli altri motori associano
  "Corioli" a Corilus, che è un'entità molto più forte. Il sito dichiarava il
  logo solo come `logo_short.png`, un nome di file senza marchio.
- Causa del prezzo: il sito online non ha più il listino vecchio (controllato).
  ChatGPT usa una copia vecchia delle pagine; in più l'articolo sui gestionali per
  ginecologi aveva "fascia utile tra 15€ e 50€" a poche righe da "moduli extra per
  calcolatori clinici avanzati".

**Modifiche (da pubblicare):**
- `public/corioli-logo.png`, copia del logo con il marchio nel nome.
- `src/app/layout.tsx`: Organization con logo `ImageObject`, `alternateName` e
  `disambiguatingDescription` che dice che Corioli non è Corilus; il
  SoftwareApplication generale punta allo stesso logo.
- `llms.txt`: sezione "Identita" (logo, sede, app sullo Store, distinzione da
  Corilus) e nota che il listino in vigore è dal 22/9/2026. Stesse due note in
  `llms-full.txt`.
- Articolo `gestionale-per-ginecologi-cosa-cercare`: tolta la fascia "15€-50€".
- IndexNow: chiave in `public/b3bee3fbcf84431fa3ce4b72bde1a1f1.txt` e script
  `seo/indexnow.mjs`.

**Articolo nuovo:** `cambiare-gestionale-medico-migrazione-dati` (Gestione
Studio). Query: "cambiare gestionale medico senza perdere i dati". Porta al
modulo contatti per il preventivo di migrazione. Fonti: GDPR artt. 20, 28, 30,
32 (testo verificato) e linee guida EDPB 07/2020. Claim sull'import verificati in
`CsvImportService.ts` di entrambe le app: CSV pazienti + appuntamenti con
tracciato fisso, annullati saltati, doppioni per codice fiscale o
nome+cognome+nascita, nessuna sovrascrittura (tranne il codice fiscale
nell'import Doctolib), visite non duplicate. Il backup automatico pre-import
vale solo per l'import del backup JSON, non per il CSV: nell'articolo c'è il
consiglio del backup manuale.
Glossario: la voce "Migrazione dei dati" ora porta al nuovo articolo.

**Da fare per Pablo:** pubblicare il sito, poi `node seo/indexnow.mjs`; Bing
Webmaster Tools; scheda Store.

### Secondo giro, stesso giorno: "c'è altro da migliorare?"

**Controllo da telefono (360px) di tutte le pagine principali:** home,
ginecologia, cardiologia, prezzi, download, contatti, funzionalità,
specializzazioni, GDPR, chi siamo, blog, glossario, articoli. Nessuna pagina
esce dallo schermo, niente testo sotto gli 11px. Unico problema: le voci
dell'indice "In questo articolo" erano alte 19px, difficili da toccare.
Corrette in `src/app/blog/[slug]/page.tsx`: ora sono alte 34px o più.

**Controllo SEO di 56 URL:** title, description, canonical, H1, og:image.
- 21 description di articoli (più quella della categoria Normativa) superavano
  i 160 caratteri: accorciate senza cambiarne il contenuto.
- `/lp/ginecologia` risponde 404: la cartella in `src/app/lp/ginecologia` è
  vuota. Non è linkata da nessuna parte; segnalato, non toccato.

**Link interni negli articoli.** Prima il testo degli articoli non poteva
contenere link: l'unico invito era il riquadro finale. Ora il body accetta
`[testo](/percorso)` (helper `LINK_INTERNO`, `parseLinkInterno`, `bodyInTesto`
in `posts.ts`); `llms-full.txt` li scrive con l'URL completo, il tempo di
lettura li ignora. Aggiunti 28 link: il paragrafo su Corioli di ogni articolo
clinico porta a `/cardiologia` o `/ginecologia`, gli altri a `/prezzi`, `/gdpr`,
`/funzionalita`, `/download`, `/contatti?richiesta=migrazione`.

**Claim falsi trovati e corretti negli articoli vecchi:**
- `percentili-crescita-pediatrici-oms-guida`: diceva che il modulo pediatrico
  "include" percentili OMS, target genetico e grafici, anche nella FAQ ("Sì").
  La pediatria è in sviluppo: ora lo dice.
- `calcolo-eta-gestazionale-settimane-gravidanza`: "datazione" fra i calcolatori
  e "una volta stabilita la datazione". Ora: età gestazionale e data presunta
  del parto dall'ultima mestruazione (280 giorni), verificato in `AddVisit.tsx`.
- `fse-2-0-obbligo-studi-privati-cosa-fare`: "i dati storici si importano anche
  da Word ed Excel" → servizio di migrazione su preventivo; aggiunto che Corioli
  non invia al FSE.
- `gestionale-per-ginecologi-cosa-cercare`: "include tutti gli strumenti elencati
  sopra" comprendeva la gestione del consenso informato (non c'è); "un'ora e
  mezza in meno al giorno" senza fonte; FAQ con "software datati come Gynobase"
  e "molti ginecologi in pochi giorni". Tutto tolto o riscritto; la sezione su
  Corioli ora elenca solo funzioni verificate.
- `come-sostituire-word-excel-studio-medico`: "due ore al giorno recuperate"
  senza fonte, tolto.
- `migliori-software-gestionali-medici-italia`: "datazione" → "età gestazionale".

**Articoli portati allo standard (secondo giro):** `gestionale-per-ginecologi-cosa-cercare`
(lead, keyPoints, fonti Hadlock 1984/1985/1991 e FMF 2019 con DOI verificati su
Crossref) e `come-sostituire-word-excel-studio-medico` (riscritto: 5 sezioni,
keyPoints, 4 FAQ, fonte GDPR). Data di aggiornamento 2/11/2026 su questi due e
sui tre corretti sopra.

### Terzo giro, stesso giorno: navbar di /download e dati di Search Console

**Navbar.** Su `/download` il pulsante "Inizia la prova gratuita" (e "Inizia ora"
nella pillola dopo lo scroll, "Inizia la prova" nel menu da telefono) portava
alla pagina stessa, sopra al suo "Scarica Corioli": tolto solo lì
(`showTrialCta` in `src/components/Header.tsx`). Sulle altre pagine resta.

**Search Console (ultimi 28 giorni, letti da Pablo il 2/11/2026).** 85 clic
(+39%), 4.350 impressioni (−5%). Pagine con più clic: home 18,
`conservazione-cartella-clinica-studio-privato` 17 (+143%),
`stima-peso-fetale-hadlock-guida-pratica` 9 (−36%),
`superammortamento-2026-medici-centri-medici` 7 (prima 0),
`egfr-ckd-epi-cockcroft-gault-doac` 5 (+67%, impressioni +197%). Query: "corioli"
14 clic, "studio medico privato" 1. Ricerca immagini: 3 clic.

**Cosa ne ho fatto:**
- `conservazione-cartella-clinica-studio-privato`: lead che risponde subito,
  keyPoints, sezione "Cosa scrivere nell'informativa", spiegazione dei dieci anni
  con la legge Gelli-Bianco (art. 7: libero professionista con rapporto
  contrattuale → prescrizione ordinaria di 10 anni, art. 2946 c.c.), link a GDPR,
  backup e Corioli, FAQ sull'informativa, 4 fonti (Garante provv. n. 55 del
  7/3/2019, GDPR artt. 5 e 13, L. 24/2017 art. 7, c.c. artt. 2946-2947).
- `stima-peso-fetale-hadlock-guida-pratica`: tabella con le quattro formule di
  Hadlock 1985 (coefficienti verificati sui codici LOINC 11751-5, 11735-8,
  11746-5, 11732-5), esempio di calcolo, errore reale dallo studio FMF
  (Hammami 2018: HC-AC-FL entro il 10% del peso alla nascita nell'80% di 5.163
  gravidanze), avviso che i software numerano le formule in modo diverso, claim
  su Corioli allineati all'app, 4 fonti con DOI. Voce di glossario allineata.

**Da segnalare all'app (non al sito):** in `Desktop\Corioli\src\utils\fetalWeightUtils.ts`
la formula BPD-AC-FL (che l'app chiama Hadlock I) usa 0,162 per FL; il
coefficiente pubblicato è 0,1623. Differenza piccola (circa 0,5% sul peso con FL
di 7 cm), ma va corretta. Nell'app la numerazione è I = BPD-AC-FL, II = HC-AC-FL,
III = AC-FL, IV = tutte e quattro: altri calcolatori numerano diversamente.

**Prossimi candidati dai dati:** `egfr-ckd-epi-cockcroft-gault-doac` ha molte più
impressioni ma pochi clic: per lavorare sul titolo servono le query di quella
pagina (Search Console → Rendimento → filtro Pagina → Query).

**Correzione nell'app fatta (2/11/2026, su richiesta di Pablo).** In
`Desktop\Corioli\src\utils\fetalWeightUtils.ts` il coefficiente di FL della
formula BPD-AC-FL ora è 0,1623. Aggiunto in `fetalWeightUtils.test.ts` un test a
valore fisso: BPD 90, AC 340, FL 70 mm → 3163 g (con 0,162 erano 3148 g).
Tutti i 174 test dell'app e `tsc` passano. Non committato: arriva ai medici
con la prossima release sul Microsoft Store.

### Quarto giro, stesso giorno: "solo 1 articolo? non c'è altro di utile?"

**Tre articoli nuovi**, uno per area, scelti anche sui dati di Search Console
(gli articoli normativi e quelli con formule e soglie sono quelli che portano
clic):
- `holter-pressorio-valori-normali-calo-notturno` (Cardiologia). Soglie della
  tabella 5 delle linee guida ESC 2024 (letta sul testo), validità della
  registrazione (70%, ≥27 letture, intervalli), dipper >10% e cause del calo
  assente dalle ESC/ESH 2018. La soglia del 20% per il calo "estremo" non l'ho
  trovata su una fonte primaria: non è scritta. Claim sull'app verificati in
  `CorioliGenerale` (`HolterPressorioData`, calo calcolato dalle medie
  sistoliche, il PDF stampa quello dell'apparecchio se c'è).
- `biometria-fetale-bpd-hc-ac-fl` (Ostetricia). Criteri di qualità, ellisse,
  definizioni SGA/LGA, intervallo di 3 settimane ed errore della stima dal testo
  della linea guida ISUOG 2019 (PDF letto). Percentili Hadlock 1984 14-40
  settimane verificati in `biometryCentiles.ts`.
- `informativa-privacy-studio-medico-modello` (Normativa). Elementi dell'art. 13
  GDPR, consenso non necessario per la cura, casi in cui serve, DPO e registro
  dal provvedimento del Garante n. 55/2019. Contiene un modello da adattare.

Glossario: nuove voci "Monitoraggio pressorio delle 24 ore" e "Informativa
privacy"; la voce "Biometria fetale" ora porta all'articolo. `llms.txt`: cinque
query nuove.

**Tabelle da telefono.** Tutte le tabelle degli articoli avevano una larghezza
minima di 560px, quindi da telefono si scorrevano di lato anche quelle a due
colonne. Ora la larghezza minima vale solo da tre colonne in su: le tabelle a due
colonne (informativa, formule di Hadlock) stanno nello schermo a 360px.

**Proposto per il prossimo giro:** "Aprire uno studio medico privato: cosa
serve" (la query "studio medico privato" arriva già su Search Console), da
verificare Regione per Regione.

## 16/11/2026

**Un articolo nuovo:** `homa-ir-come-si-calcola-e-si-interpreta` (Ginecologia).
Formula di Matthews e conversione mg/dL e mmol/L, esempio numerico, condizioni
di validità, soglie non universali. Claim sull'app verificati in
`Corioli/src/utils/metabolicIndices.ts` (fasce 2/2,5/5) e in
`CorioliGenerale/src/utils/rangeClinici.ts` (`FASCE_HOMA_IR`). DOI di Matthews
1985 e Wallace 2004 non riaperti in questa sessione: da controllare. Voce
"HOMA-IR" del glossario ora porta all'articolo.

**Stenosi aortica: rimandata.** Le soglie di gravità del testo ESC/EACTS 2025
(area indicizzata, intervento) non sono state lette sulla fonte primaria
(doi 10.1093/eurheartj/ehaf194): solo riassunti. Da fare con il PDF alla mano.

**Altri 4 articoli, stesso giorno** (query a intento alto, tutte verificabili):
`quanto-costa-gestionale-studio-medico` (Guide; nessun prezzo di concorrenti,
solo listino Corioli), `calcolo-superficie-corporea-mosteller-dubois` e
`ldl-calcolato-friedewald-quando-non-fidarsi` (Cardiologia; claim app verificati
in `cardioCalcs.ts`), `aumento-di-peso-in-gravidanza-bmi-pregravidico`
(Ostetricia; intervalli IOM 2009). **Da fare:** aprire i DOI delle fonti (scritti
a memoria) e controllare la tabella IOM sul testo; poi `node seo/indexnow.mjs`
dopo la pubblicazione.

## 30/11/2026

**Problema segnalato da Pablo.** Meno lead nelle ultime settimane. Poi uno
screenshot di Google per "gestionale medico cardiologico": 1° Cuorum (GEA
soluzioni), 2° ArzaMed con la sua pagina `/cardiologia/`, 3° la nostra **home**
(non `/cardiologia`), 4° un confronto di Appuntoo ("I 6 migliori software per
cardiologi"). Nella risposta IA di Google le fonti a destra sono Cardio Manager
e Cuorum.

**Percorso dei lead, controllato sul sito online:**
- `/api/contact` risponde (400 se mancano i campi). L'invio vero via SMTP non
  l'ho provato perché manda un'email a info@corioli.it: va fatto a mano. La
  casella Gmail collegata a Claude non riceve quelle email, quindi i lead non
  li ho potuti contare.
- Schede Store: entrambe pubblicate (aggiornate il 29-30/11), 0 recensioni.
  Ginecologia ancora intitolata solo "Corioli", con il sito verso la home;
  Cardiologia verso `https://www.corioli.it/`. Nessun cambio dal 9/10.
- Demo online (`/login`, "Prova Corioli", pubblicata il 7/11): nessun link dal
  sito. Si raggiunge solo conoscendo l'indirizzo.
- Video in cima a `/ginecologia` e `/cardiologia` (dal 3-4/11): da telefono
  (375×812) il pulsante della prova sta al bordo inferiore del primo schermo,
  sotto titolo e video. LCP 0,45 s e CLS 0 misurati senza rallentamento;
  PageSpeed Insights non misurato (quota dell'API esaurita).
- Ancora nessuna conversione inviata a Google Ads (vedi 21/10).

**Confronto con ArzaMed (software-medico.it), letto il 30/11:**
- Titoli con la parola chiave in testa: "Software Cardiologia: programma studio
  cardiologico cloud ArzaMed", "Software ginecologia: programma gestionale
  ginecologia | ArzaMed". H1 "SOFTWARE CARDIOLOGIA" / "SOFTWARE GINECOLOGIA".
- H3 per funzione con la specialità nel nome (agenda cardiologo, cartella
  clinica cardiologica, referti cardiologici) e FAQ commerciali (come scegliere,
  quanto costa, dove conservo ECG ed ecografie).
- Circa 1.200 parole per pagina: le nostre ne hanno 1.700-2.200. Il vantaggio di
  ArzaMed non è il testo ma il dominio (anni, backlink, "oltre 3000 medici",
  recensioni) e il menu che collega da ogni pagina 10 specialità e 20 pagine
  di funzione.
- Prezzi: 99 €/mese fino a 2 utenti, 249 € fino a 5, 499 € fino a 15; "100%
  cloud". Il confronto nell'articolo sui gestionali per ginecologi è giusto.

**Ricerca parole chiave (suggerimenti di Google, 30/11).** Hanno suggerimenti:
"software cardiologia", "cartella clinica cardiologica", "software ginecologia",
"cartella clinica ginecologica", "cartella ostetrica" (con pdf, modello,
gravidanza, apertura, cartella clinica ostetrica), "gestionale studio medico",
"miglior gestionale studio medico", "gestionale medico gratuito/cloud/open
source". Nessun suggerimento per "gestionale cardiologico", "gestionale per
cardiologi", "software per ginecologi", "software ecografia ostetrica": sono
query rare.

**Modifiche (da pubblicare):**
- `/cardiologia`: titolo "Software Cardiologia: gestionale medico per
  cardiologi | Corioli" (64 caratteri, prima 84 e tagliato da Google),
  description e og:title nuovi; il paragrafo sotto l'hero dice "software
  gestionale per lo studio di cardiologia: cartella clinica cardiologica";
  H3 "Referto cardiologico pensato per essere letto da un collega"; due FAQ
  nuove (import dal vecchio gestionale, agenda e fatturazione), verificate in
  `CorioliGenerale` (`CsvImportService.ts` con Doctolib; nessuna agenda).
- `/ginecologia`: titolo "Software Ginecologia e Ostetricia: gestionale medico
  | Corioli" (62, prima 72); description e og:title nuovi; "cartella clinica
  ginecologica e ostetrica" nel paragrafo sotto l'hero. Tolta dalla FAQ sul
  prezzo la forbice "da 10€ a 99€-499€ al mese" dei concorrenti, senza fonte.
- `next.config.mjs`: `www.corioli.it` → `corioli.it` con redirect permanente
  (308). Provato in locale con l'header Host. Se nginx non passa l'Host
  originale la regola non scatta: dopo il deploy controllare con
  `curl -I https://www.corioli.it/cardiologia`.
- Sitemap: lastmod delle due specialità al 30/11.
- Build ok; in locale 9 FAQ per pagina, tutte presenti anche nel DOM.

**Verifiche lasciate aperte dal giro del 16/11:** i 7 DOI (Matthews 1985,
Wallace 2004, Mosteller 1987, Friedewald 1972, Martin 2013, Nordestgaard 2016,
IOM 2009) aprono su Crossref l'articolo citato, con anno, volume e pagine
giusti. La tabella IOM coincide con i valori noti della tabella S-1 del 2009, ma
il testo non l'ho potuto rileggere: NAP e NCBI bloccano la lettura automatica.

**Da fare per Pablo (fuori dal sito):**
- Dati per capire il calo: lead per settimana da settembre (email o
  `contact_form_submitted` su PostHog), download (`program_downloaded`),
  Search Console (clic e impressioni ultimi 28 giorni contro i 28 precedenti,
  query di `/cardiologia` e `/ginecologia`), Google Ads (spesa, clic,
  modifiche alle campagne a novembre) e le etichette di conversione.
- Una prova vera del modulo contatti.
- Scheda Capterra/GetApp: la categoria "Software per cartelle cliniche
  elettroniche (cardiologia)" di Capterra Italia ha 23 prodotti, tutti
  americani; né Corioli né ArzaMed ci sono. La scheda è gratuita per il
  produttore.
- Schede Store verso `/ginecologia` e `/cardiologia`, titolo "Corioli
  Ginecologia", prime recensioni; Bing Webmaster Tools; scheda Google Business.
- Chiedere ad Appuntoo di inserire Corioli nel confronto dei software per
  cardiologi, che è quarto su Google per "gestionale medico cardiologico".
- Dopo la pubblicazione: `node seo/indexnow.mjs`.

### Secondo giro, stesso giorno: "ricontrolla tutte le pagine, responsive e ottimizzato"

**Come ho controllato.** Build di produzione in locale. Tutte le 64 pagine
(sitemap più `/login`) caricate a 320, 360, 390, 768, 1024 e 1440 px, 384
combinazioni: scroll orizzontale, testo sotto gli 11 px, aree di tocco sotto i
24 px, contrasto del testo (WCAG AA), immagini, ordine dei titoli, pulsanti
senza nome. Più un crawl SEO di 65 URL (title, description, canonical, H1,
og:image, JSON-LD, link interni) e il peso di JavaScript e CSS per pagina.

**Trovato e corretto:**
- Scroll orizzontale su `superammortamento-2026-medici-centri-medici` a 320 e
  360 px: "Superammortamento" a 36 px non stava nella riga. Titolo degli
  articoli a 30 px da telefono (36 da 640 px, 48 da 768) con `hyphens-auto`,
  e in `globals.css` `overflow-wrap: break-word` su h1-h3 come rete di
  sicurezza.
- Contrasto: `text-gray-400` (2,5:1) usato per testi veri, sotto il 4,5:1
  richiesto. Passati a `text-gray-500` (4,8:1): "Senza carta di credito" su
  `/prezzi`, i sinonimi e i conteggi del glossario, i conteggi del blog e
  delle categorie, le etichette delle schede finte in home, "/anno" e
  "/sessione" in home. Restano chiari solo i numeri decorativi (01, 02…).
- Aree di tocco: i tre pallini della finestra nella galleria (12 px, a 8 px
  l'uno dall'altro) ora si toccano su 24 px, hanno l'anello di focus da
  tastiera e sono a 12 px di distanza; "Tutti gli articoli" nelle categorie
  e le voci del menu desktop (usato anche dall'iPad in orizzontale) passano
  da 20 a 36 px di area cliccabile, senza cambiare l'aspetto.
- Video in cima alle specialità: chi ha "riduci movimento" attivo nel sistema
  vede il poster e lo avvia col pulsante.
- PostHog (circa 60 KB compressi) non si carica più a ogni visita: si scarica
  solo dopo il consenso statistiche (`src/lib/posthog-client.ts`, che ora
  esporta `posthog` per le pagine). JavaScript iniziale da 255-270 KB a
  196-210 KB compressi per pagina (−23%). Provato con un server di sviluppo e
  una chiave finta, invii bloccati: prima del consenso nessuna richiesta,
  dopo il consenso pageview e clic tracciati partono.
- SEO: campo `seoTitle` negli articoli per il solo tag `<title>` (l'H1 resta
  quello lungo). Accorciati i 9 titoli oltre i 68 caratteri; 3 description di
  articoli e 3 di categorie sotto i 160; `/specializzazioni` da 68 a 57
  caratteri. Lasciati i quattro titoli da 66-68 caratteri degli articoli che
  portano già clic (Hadlock, conservazione della cartella, età gestazionale,
  percentili).

**Controllato e a posto:** nessun link interno rotto (66 distinti), nessun
H1 doppio o mancante, nessun pulsante senza nome, titoli in ordine, immagini
servite alla misura giusta (gli avvisi erano loghi SVG e `srcset`), menu da
telefono a 320 px, header a 1024 px, demo online di cardiologia da telefono.

**Da fare fuori dal sito:**
- Demo online di ginecologia da telefono: la striscia "Demo · dati non
  salvati" copre il titolo della finestra "Nuova visita". Il difetto è
  nell'app (`Desktop\Corioli\src\demo\DemoBanner.tsx`, `z-[60]` sopra le
  finestre di HeroUI): va corretto lì e la demo ricopiata in `public/demo`.
- Velocità reale da telefono: PageSpeed Insights non misurato (quota
  esaurita). Dopo la pubblicazione: pagespeed.web.dev su `/ginecologia`,
  `/cardiologia` e home.

### Terzo giro, stesso giorno: "migliora"

**Confronto dei gestionali riscritto con i dati dei siti ufficiali (consultati il
30/11/2026).** `migliori-software-gestionali-medici-italia` aveva il titolo
"Migliori software gestionali per medici (2026)" ma non nominava un solo
software: ora confronta sei prodotti in due tabelle, una per la cardiologia e
una per la ginecologia (dove stanno i dati, cosa coprono, prezzo pubblicato,
prova), con 5 FAQ e 6 fonti. Slug invariato. Dati letti:
- ArzaMed: cloud; 99 €/mese fino a 2 utenti, 249 € fino a 5, 499 € fino a 15.
- Cuorum (GEA soluzioni, Torino): installato nello studio, anche in rete e su
  tablet; prezzo su preventivo.
- Cardio Manager (cardiomanager.it): web, server in Italia; 1.990 €/anno + IVA
  e 499 € di setup (Advanced 3.990 € + 699 €); ricetta dematerializzata SSN,
  FSE 2.0, medicina dello sport.
- Gynobase: web con versione Portable; 129 €/anno IVA inclusa, primo mese
  gratuito.
- WindDoctor: cloud, gestionale fiscale (fatture, Sistema TS, appuntamenti):
  gratis fino a 12 documenti/anno, poi da 10 €/mese. Il sito non cita una
  cartella clinica.

**Errori corretti nel confronto della ginecologia** (`gestionale-per-ginecologi-cosa-cercare`
e tabella in `blog/[slug]/page.tsx`): il prezzo di Gynobase era "su
richiesta" ed è pubblicato (129 €/anno); a WindDoctor attribuivamo "cartelle
cliniche digitali" che il suo sito non cita; giudizi come "calcolatori
limitati" o "interfaccia" sostituiti da "non citati sul sito".

**Ostetricia allineata alla linea guida ISS-SNLG Gravidanza fisiologica**
(parte 2, SNLG 1/2025 rivista il 30/7/2026; parte 3, SNLG 1/2026 del 4/3/2026,
lette sui PDF):
- `aumento-di-peso-in-gravidanza-bmi-pregravidico` diceva di leggere il peso
  "a ogni visita": la linea guida raccomanda il BMI a tutte al primo bilancio
  e di non pesare a ogni bilancio le normopeso (BMI 18,5-24,9). Nuova sezione,
  keyPoint, FAQ e fonte.
- `calcolo-eta-gestazionale-settimane-gravidanza`: datazione ecografica
  riscritta con ISS 2026 (ecografia del primo trimestre a tutte, idealmente
  11+0-13+6, CRL fino a 84 mm, oltre con HC o HC+FL, PMA esclusa) e soglie
  ACOG CO 700 lette sul testo integrale (5 giorni prima di 9+0, 7 fino a
  13+6). Aggiunti keyPoints e le prime fonti dell'articolo.
- `biometria-fetale-bpd-hc-ac-fl`: nuova sezione su quando si fa (11+0-13+6,
  19+0-21+0, niente ecografia di crescita di routine nel terzo trimestre,
  lunghezza fondo-sinfisi dopo 24 settimane).
- Glossario, voce "Datazione della gravidanza", allineata.

**Datazione dalla CRL nell'app: corretta.** In `Desktop\Corioli` la formula
lineare sbagliata è stata sostituita il 7/11 da Robinson e Fleming 1975
(GA = 8,052 × √CRL + 23,73, 3-84 mm) con le soglie ACOG e un test; la
correzione è nella 1.5.1 del 29/11. Gli articoli ora la citano.

**Articolo nuovo:** `cartella-ostetrica-cosa-contiene` (Ostetricia), sulla query
clinica con più suggerimenti di Google ("cartella ostetrica" e 7 varianti).
Cosa registrare al primo bilancio, a ogni controllo e alle ecografie, con una
tabella di 12 righe e la forza di ogni raccomandazione ISS. La sezione su
Corioli elenca solo campi verificati in `AddVisit.tsx`; dice cosa non ha un
campo (fondo-sinfisi, domande di Whooley).

**Altro:** casella privacy del modulo contatti da 16 a 20 px; `llms.txt` con
tre query nuove. Build ok, 66 pagine senza link rotti, dati strutturati e FAQ
controllati sulle sei pagine toccate.

**Da segnalare a Pablo (prodotto, non sito):**
- Ricetta bianca elettronica: l'OMCeO di Pordenone (2/3/2026) scrive che
  l'obbligo "dovrebbe" partire nel 2026, che le farmacie accettano ancora la
  carta e che le associazioni chiedono l'esenzione per i liberi
  professionisti. Corioli stampa ricette in PDF: da seguire.
- La linea guida ISS chiede di consegnare alla donna una copia integrale
  della documentazione elettronica e di riportare la lunghezza fondo-sinfisi
  su un grafico: oggi l'app produce il referto PDF di ogni visita, ma non ha
  né l'esportazione di tutta la gravidanza né il campo fondo-sinfisi.

**Rimandato al prossimo giro:** "Aprire uno studio medico privato" (ha
suggerimenti: requisiti, quanto costa), da fare con le fonti normative lette.

**Tabelle da telefono (stesso giro).** Le tabelle da tre colonne in su
tenevano 560-640 px e da telefono si scorrevano di lato, con le ultime colonne
(per esempio la forza della raccomandazione o il prezzo) fuori schermo e
nessun segnale. Ora sotto i 640 px diventano schede, una per riga, con il nome
della colonna davanti a ogni valore (`TabellaInSchede` in
`src/app/blog/[slug]/page.tsx`); da 640 px in su resta la tabella. Vale anche
per il confronto della ginecologia, la cui nota diceva ancora "consultate ad
agosto 2026". Controllo su tutti gli articoli a 320, 390 e 768 px: nessuno
scroll laterale, 13 tabelle in schede da telefono, 15 tabelle da tablet.

**Demo online di ginecologia, corretta (stesso giorno, sessione a parte).** La
striscia "Demo · dati non salvati" passa da `z-[60]` a `z-40` in
`src/demo/DemoBanner.tsx` (in `Desktop\Corioli`, ramo develop, e in
`Desktop\Corioli-demo`, ramo `demo-web`, da cui si costruisce la demo). Nuova
build in `public/demo/ginecologia/`, ottimizzata con `scripts/ottimizza-demo.py`.
Verificato a 375×812: il titolo e la X della finestra "Nuova visita" si vedono;
prima, nell'anteprima a schermo intero la X era coperta e da telefono quella
finestra non si chiudeva. Niente commit.

**Link alla demo online (stesso giorno, richiesto da Pablo).** Su `/ginecologia`
e `/cardiologia`, accanto al pulsante principale, c'è "Prova la demo nel
browser" (stile secondario, come "Guarda cosa contiene"): porta direttamente a
`/demo/<specialità>/` in una nuova scheda e manda a PostHog l'evento
`demo_online_opened` con edizione e posizione (`DemoLink` in
`src/components/DownloadLinks.tsx`). Da telefono è l'unico modo di provare
Corioli subito, perché l'app si installa solo su Windows. Verificato a 375,
640-768 (su cardiologia i tre pulsanti vanno su due righe), 1024 e 1280 px:
nessuno scroll laterale; il link è alto 48 px con testo a 16 px.

### Pubblicazione, sera del 30/11: controllo sul sito online

Pubblicato da Pablo e verificato su `https://corioli.it`:
- Le 64 URL della sitemap rispondono 200, ognuna con il canonical giusto e
  senza titoli doppi. `cartella-ostetrica-cosa-contiene` è online e in sitemap.
- Titoli nuovi online: "Software Cardiologia: gestionale medico per
  cardiologi", "Software Ginecologia e Ostetricia: gestionale medico",
  "Migliori gestionali medici in Italia: confronto 2026". Misurati in Arial
  20 px, il carattere dei titoli di Google: il più lungo è 593 px, nessuno
  supera i circa 600 px della riga.
- `https://www.corioli.it/...` risponde 308 verso `https://corioli.it/...`:
  nginx passa l'Host e il redirect di `next.config.mjs` funziona.
  `http://www` fa due salti (301 verso https://www, poi 308), che va bene.
- Demo di ginecologia e cardiologia: l'`index.html` online è identico alla
  copia in `public/demo/` e i file JS e CSS rispondono 200. Il link "Prova la
  demo nel browser" c'è su tutte e due le pagine.
- FAQPage con 9 domande su /cardiologia e /ginecologia e 5 sull'articolo
  nuovo. Lastmod delle specialità al 30/11. `llms.txt` e `llms-full.txt`
  aggiornati, robots invariato.

**IndexNow lanciato la sera stessa**, con l'ok di Pablo: "202 Accepted, 64 URL
inviati". 202 vuol dire ricevuto, con la chiave ancora in verifica.

**Resta a Pablo:**
- Search Console: sitemap e "Richiedi indicizzazione" per /cardiologia,
  /ginecologia, il confronto e la cartella ostetrica;
- Bing Webmaster Tools;
- prova da Safari su iPhone.
