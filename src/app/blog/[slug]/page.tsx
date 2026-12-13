import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import FaqList from "@/components/FaqList";
import { RicordaEdizione } from "@/components/DownloadLinks";
import { edizioneDaCategoria, type Edizione } from "@/lib/ms-store";
import { SITE_URL, pageOpenGraph } from "@/lib/seo";
import {
  posts,
  postsBySlug,
  categorySlug,
  readingMinutes,
  slugify,
  LINK_INTERNO,
  parseLinkInterno,
} from "../posts";

// Indice "In questo articolo" solo dagli articoli con almeno quattro sezioni:
// sotto, si legge tutto con un colpo d'occhio e l'indice è solo rumore.
const MIN_SECTIONS_FOR_TOC = 4;

// Riquadro finale secondo la specialità dell'articolo: chi legge di QTc o di
// Hadlock trova la prova dell'app giusta, gli altri la demo. Prima era una
// richiesta di demo uguale per tutti, anche sotto gli articoli clinici.
const ctaPerEdizione: Record<Edizione, { titolo: string; testo: string; etichetta: string }> = {
  cardiologia: {
    titolo: "Prova Corioli Cardiologia nel tuo ambulatorio",
    testo:
      "ECG, ecocardiogramma e TC coronarica in campi strutturati, indici con la formula in chiaro e referti PDF. 30 giorni di prova gratuita, senza carta di credito.",
    etichetta: "Scarica la prova gratuita",
  },
  ginecologia: {
    titolo: "Prova Corioli per ginecologia e ostetricia",
    testo:
      "Biometria e peso fetale con Hadlock, flussimetria, cartella ostetrica e referti PDF. 30 giorni di prova gratuita, senza carta di credito.",
    etichetta: "Scarica la prova gratuita",
  },
};

type ComparisonRow = {
  name: string;
  deployment: string;
  fetalCalculators: string;
  obstetricRecord: string;
  freeTrial: string;
  price: string;
  highlight?: boolean;
};

// Riverificata sui siti ufficiali il 30/11/2026: dove il sito non dice nulla
// si scrive "non citati sul sito", non un giudizio.
const gynecologySoftwareComparison: ComparisonRow[] = [
  {
    name: "Corioli",
    deployment: "Desktop Windows — dati salvati in locale",
    fetalCalculators: "Sì — Hadlock, biometria, percentili, età gestazionale",
    obstetricRecord: "Sì — cartella ostetrica e ginecologica completa",
    freeTrial: "30 giorni, senza carta di credito",
    price: "30€/mese, tutto incluso",
    highlight: true,
  },
  {
    name: "ArzaMed",
    deployment: "Cloud",
    fetalCalculators: "Non citati sul sito",
    obstetricRecord: "Cartella clinica personalizzabile per specialità",
    freeTrial: "Demo gratuita su richiesta",
    price: "da 99€/mese (fino a 2 utenti)",
  },
  {
    name: "Gynobase",
    deployment: "Web, con versione Portable",
    // "interfaccia datata" era un giudizio, non un dato: in una pubblicità
    // comparativa si confrontano caratteristiche verificabili.
    fetalCalculators: "Non citati sul sito",
    obstetricRecord: "Sì — visite in gravidanza e ginecologia",
    freeTrial: "Primo mese gratuito e demo online",
    price: "129€/anno IVA inclusa",
  },
  {
    name: "WindDoctor",
    deployment: "Cloud",
    fetalCalculators: "Non citati sul sito",
    obstetricRecord: "Non citata: gestionale fiscale e appuntamenti",
    freeTrial: "Gratis fino a 12 documenti/anno",
    price: "da 10€/mese",
  },
];

const confrontoColonne = ["Nome", "Cloud/Desktop", "Calcolatori fetali", "Cartella ostetrica", "Prova gratuita", "Prezzo indicativo"];
const confrontoNota =
  "* Prezzi e funzionalità basati su informazioni pubbliche consultate il 30 novembre 2026. I listini dei fornitori cambiano con frequenza: verificare sempre sul sito ufficiale prima di decidere.";

// Da telefono una tabella da tre colonne in su non sta nello schermo e
// scorrendola di lato le ultime colonne restavano nascoste: sotto i 640px la
// stessa tabella diventa una scheda per riga, con il nome della colonna
// davanti a ogni valore. Da 640px in su si vede la tabella vera.
function TabellaInSchede({
  caption,
  columns,
  rows,
  note,
}: {
  caption?: string;
  columns: string[];
  rows: string[][];
  note?: string;
}) {
  return (
    <div className="sm:hidden my-8 overflow-hidden rounded-2xl border border-gray-200 shadow-sm not-prose">
      {caption && (
        <p className="m-0 px-4 py-3 font-heading font-bold text-base text-gray-900 bg-gray-50 border-b border-gray-200">
          {caption}
        </p>
      )}
      <ul className="m-0 p-0 list-none divide-y divide-gray-100">
        {rows.map((row) => (
          <li key={row[0]} className="m-0 px-4 py-3">
            <p className="m-0 font-semibold text-gray-900">{row[0]}</p>
            <dl className="m-0 mt-1.5 space-y-1 text-sm">
              {row.slice(1).map((cell, i) => (
                <div key={columns[i + 1]}>
                  <dt className="inline font-medium text-gray-500">{columns[i + 1]}: </dt>
                  <dd className="inline m-0 text-gray-700">{cell}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      {note && (
        <p className="m-0 px-4 py-3 text-xs text-gray-500 bg-gray-50 border-t border-gray-100">{note}</p>
      )}
    </div>
  );
}

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

// Articoli correlati: prima quelli della stessa categoria, poi i piu recenti
// come riempimento. Serve a dare a ogni articolo dei link interni in uscita,
// altrimenti il blog resta una raccolta di pagine isolate.
function getRelatedPosts(slug: string, limit = 3) {
  const current = postsBySlug[slug];
  if (!current) return [];

  const others = posts.filter((post) => post.slug !== slug);
  const sameCategory = others.filter(
    (post) => post.category === current.category,
  );
  const rest = others.filter((post) => post.category !== current.category);

  return [...sameCategory, ...rest].slice(0, limit);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = postsBySlug[slug];

  if (!post) {
    return {
      title: "Articolo non trovato",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  // seoTitle accorcia solo il tag <title>; H1, og:title e schema restano title.
  const metaTitle = post.seoTitle ?? post.title;
  return {
    // Il template del layout aggiunge " | Corioli" (10 caratteri): sui titoli
    // lunghi spingerebbe oltre i ~60 che Google mostra, tagliando la parte
    // che descrive l'articolo invece del marchio.
    title: metaTitle.length > 52 ? { absolute: metaTitle } : metaTitle,
    description: post.description,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      // L'immagine arriva da opengraph-image.tsx dell'articolo: qui solo i
      // campi del layout che un openGraph di pagina altrimenti cancella.
      siteName: pageOpenGraph.siteName,
      locale: pageOpenGraph.locale,
      title: post.title,
      description: post.description,
      type: "article",
      url: `https://corioli.it/blog/${slug}`,
      publishedTime: post.isoDate,
      ...(post.updatedIso ? { modifiedTime: post.updatedIso } : {}),
      authors: ["Corioli"],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = postsBySlug[slug];

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(slug);
  const minutes = readingMinutes(post);
  const showToc = post.sections.length >= MIN_SECTIONS_FOR_TOC;

  const articleStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${SITE_URL}/blog/${slug}#articolo`,
        headline: post.title,
        description: post.description,
        ...(post.keyPoints?.length
          ? { abstract: post.keyPoints.join(" ") }
          : {}),
        articleSection: post.category,
        timeRequired: `PT${minutes}M`,
        datePublished: post.isoDate,
        dateModified: post.updatedIso ?? post.isoDate,
        inLanguage: "it-IT",
        isAccessibleForFree: true,
        // Senza copertina, l'immagine è quella generata per l'anteprima
        // social: Google chiede un'immagine per i risultati di tipo articolo.
        image: post.coverImage
          ? `${SITE_URL}${post.coverImage.src}`
          : `${SITE_URL}/blog/${slug}/opengraph-image`,
        // Stessa entità dichiarata nel layout: autore ed editore sono Corioli,
        // non un'organizzazione omonima descritta di nuovo.
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        ...(post.sources?.length
          ? {
              citation: post.sources.map((source) => ({
                "@type": "CreativeWork",
                name: source.title,
                ...(source.url ? { url: source.url } : {}),
              })),
            }
          : {}),
        mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
      },
      {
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
            name: "Blog",
            item: "https://corioli.it/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: `https://corioli.it/blog/${slug}`,
          },
        ],
      },
      ...(post.faq
        ? [
            {
              "@type": "FAQPage",
              mainEntity: post.faq.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  const edizione = edizioneDaCategoria(post.category);

  return (
    <article className="pt-32 pb-24 bg-white min-h-screen">
      {edizione ? <RicordaEdizione edizione={edizione} /> : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleStructuredData).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />

      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 py-1 text-sm font-medium text-gray-500 hover:text-brand-600 transition-colors mb-12"
        >
          <ArrowLeft size={16} /> Torna agli articoli
        </Link>

        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6">
            <Link
              href={`/blog/categoria/${categorySlug(post.category)}`}
              className="text-xs font-bold uppercase text-brand-600 bg-brand-50 px-2.5 py-1 rounded-md hover:bg-brand-100 transition-colors no-underline"
            >
              {post.category}
            </Link>
            <span className="text-sm text-gray-500 font-medium">
              <time dateTime={post.isoDate}>{post.date}</time>
            </span>
            {post.updated && (
              <span className="text-sm text-gray-500 font-medium">
                Aggiornato il{" "}
                <time dateTime={post.updatedIso}>{post.updated}</time>
              </span>
            )}
            <span className="text-sm text-gray-500 font-medium">
              {minutes} min di lettura
            </span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight hyphens-auto">
            {post.title}
          </h1>
        </div>

        {post.coverImage && (
          <figure className="mb-12">
            <Image
              src={post.coverImage.src}
              alt={post.coverImage.alt}
              width={post.coverImage.width}
              height={post.coverImage.height}
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="w-full h-auto rounded-2xl border border-gray-100 shadow-card"
            />
            {post.coverImage.caption && (
              <figcaption className="mt-3 text-center text-sm text-gray-500">
                {post.coverImage.caption}
              </figcaption>
            )}
          </figure>
        )}

        <div className="prose prose-lg prose-brand max-w-none text-gray-700 leading-relaxed">
          <p className="lead text-xl text-gray-600 mb-8 font-medium">
            {post.lead}
          </p>

          {/* Prima c'era una citazione generica, identica in tutti gli
              articoli. Il riquadro "In breve" risponde subito alla domanda del
              titolo: è la parte che lettori frettolosi e assistenti leggono. */}
          {post.keyPoints && post.keyPoints.length > 0 && (
            <aside
              aria-labelledby="in-breve"
              className="my-10 p-6 md:p-8 bg-brand-50 rounded-2xl border border-brand-100"
            >
              <h2 id="in-breve" className="font-heading text-sm font-bold uppercase tracking-wide text-brand-700 mt-0 mb-4">
                In breve
              </h2>
              <ul className="flex flex-col gap-3 m-0 p-0 list-none">
                {post.keyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 m-0 text-base text-gray-800 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0 mt-2.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {showToc && (
            <nav
              aria-labelledby="in-questo-articolo"
              className="my-10 p-6 md:p-8 rounded-2xl border border-gray-200"
            >
              <h2 id="in-questo-articolo" className="font-heading text-sm font-bold uppercase tracking-wide text-gray-700 mt-0 mb-4">
                In questo articolo
              </h2>
              {/* Voci alte almeno 34px: da telefono si toccano col dito, e con
                  il solo testo restavano a 19px. Il padding sostituisce il gap. */}
              <ol className="flex flex-col m-0 pl-5 list-decimal marker:text-brand-500 marker:font-semibold">
                {post.sections.map((section) => (
                  <li key={section.title} className="m-0 pl-1 text-base leading-snug">
                    <a
                      href={`#${slugify(section.title)}`}
                      className="block py-1.5 text-gray-700 hover:text-brand-700 underline-offset-2 hover:underline"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {post.sections.map((section) => (
            <section key={section.title}>
              {/* scroll-mt: l'header fisso coprirebbe il titolo raggiunto dall'indice */}
              <h2
                id={slugify(section.title)}
                className="font-heading text-2xl font-bold mt-12 mb-4 text-gray-900 scroll-mt-28"
              >
                {section.title}
              </h2>
              {section.body.split("\n\n").map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="mb-6">
                  {paragraph.split(LINK_INTERNO).map((parte, i) => {
                    const link = parseLinkInterno(parte);
                    return link ? (
                      <Link
                        key={i}
                        href={link.href}
                        className="font-medium text-brand-700 underline underline-offset-2 decoration-brand-300 hover:text-brand-800 hover:decoration-brand-700"
                      >
                        {link.testo}
                      </Link>
                    ) : (
                      parte
                    );
                  })}
                </p>
              ))}
              {section.image && (
                <figure className="my-8">
                  <Image
                    src={section.image.src}
                    alt={section.image.alt}
                    width={section.image.width}
                    height={section.image.height}
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="w-full h-auto rounded-2xl border border-gray-100 shadow-card"
                  />
                  {section.image.caption && (
                    <figcaption className="mt-3 text-center text-sm text-gray-500">
                      {section.image.caption}
                    </figcaption>
                  )}
                </figure>
              )}
              {section.table && section.table.columns.length > 2 && (
                <TabellaInSchede
                  caption={section.table.caption}
                  columns={section.table.columns}
                  rows={section.table.rows}
                  note={section.table.note}
                />
              )}
              {section.table && (
                <div
                  className={`my-8 overflow-x-auto rounded-2xl border border-gray-200 shadow-sm not-prose${section.table.columns.length > 2 ? " hidden sm:block" : ""}`}
                >
                  {/* Da tre colonne in su la tabella tiene 560px e sotto i 640px
                      lascia il posto alle schede; con due colonne il testo va a
                      capo e sta nello schermo anche da telefono. */}
                  <table
                    className={`w-full text-sm text-left${section.table.columns.length > 2 ? " min-w-[560px]" : ""}`}
                  >
                    <caption className="px-4 py-3 text-left font-heading font-bold text-base text-gray-900 bg-gray-50 border-b border-gray-200">
                      {section.table.caption}
                    </caption>
                    <thead>
                      <tr className="bg-brand-50 border-b border-brand-100">
                        {section.table.columns.map((column) => (
                          <th key={column} scope="col" className="px-4 py-3 font-bold text-gray-900">
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row[0]} className="border-b border-gray-100 last:border-b-0 even:bg-gray-50/50">
                          {row.map((cell, index) =>
                            index === 0 ? (
                              <th key={index} scope="row" className="px-4 py-3 font-semibold text-gray-900 align-top">
                                {cell}
                              </th>
                            ) : (
                              <td key={index} className="px-4 py-3 text-gray-700 align-top">
                                {cell}
                              </td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {section.table.note && (
                    <p className="m-0 px-4 py-3 text-xs text-gray-500 bg-gray-50 border-t border-gray-100">
                      {section.table.note}
                    </p>
                  )}
                </div>
              )}
              {section.variant === "comparison-table" && (
                <TabellaInSchede
                  columns={confrontoColonne}
                  rows={gynecologySoftwareComparison.map((row) => [
                    row.name,
                    row.deployment,
                    row.fetalCalculators,
                    row.obstetricRecord,
                    row.freeTrial,
                    row.price,
                  ])}
                  note={confrontoNota}
                />
              )}
              {section.variant === "comparison-table" && (
                <div className="hidden sm:block my-8 overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
                  <table className="w-full min-w-[640px] text-sm text-left">
                    <thead>
                      <tr className="bg-brand-50 border-b border-brand-100">
                        {confrontoColonne.map((column) => (
                          <th key={column} className="px-4 py-3 font-bold text-gray-900">
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {gynecologySoftwareComparison.map((row) => (
                        <tr
                          key={row.name}
                          className={
                            row.highlight
                              ? "bg-brand-50/60 border-b border-brand-100"
                              : "border-b border-gray-100 even:bg-gray-50/50"
                          }
                        >
                          <td className="px-4 py-3 font-semibold text-gray-900">
                            {row.name}
                          </td>
                          <td className="px-4 py-3 text-gray-700">
                            {row.deployment}
                          </td>
                          <td className="px-4 py-3 text-gray-700">
                            {row.fetalCalculators}
                          </td>
                          <td className="px-4 py-3 text-gray-700">
                            {row.obstetricRecord}
                          </td>
                          <td className="px-4 py-3 text-gray-700">
                            {row.freeTrial}
                          </td>
                          <td className="px-4 py-3 text-gray-700">
                            {row.price}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="px-4 py-3 text-sm text-gray-500 bg-gray-50 border-t border-gray-100">
                    {confrontoNota}
                  </p>
                </div>
              )}
            </section>
          ))}

          {post.faq && post.faq.length > 0 && (
            <section>
              <h2 className="font-heading text-2xl font-bold mt-12 mb-6 text-gray-900">
                Domande frequenti
              </h2>
              {/* Due colonne solo da lg, allargando il blocco oltre la colonna del
                  testo: a 672px le risposte lunghe diventerebbero strisce. */}
              <div className="lg:-mx-24 xl:-mx-40">
                <FaqList items={post.faq} variant="muted" className="md:columns-1 lg:columns-2" />
              </div>
            </section>
          )}

          {post.sources && post.sources.length > 0 && (
            <section>
              <h2 className="font-heading text-xl font-bold mt-12 mb-4 text-gray-900">
                Fonti
              </h2>
              <ol className="flex flex-col gap-2 pl-5 m-0 list-decimal text-sm text-gray-600 leading-relaxed">
                {post.sources.map((source) => (
                  <li key={source.title} className="m-0 pl-1 [overflow-wrap:anywhere]">
                    {source.url ? (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 hover:text-brand-700 underline underline-offset-2 decoration-gray-300 hover:decoration-brand-300"
                      >
                        {source.title}
                      </a>
                    ) : (
                      source.title
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>

        {relatedPosts.length > 0 && (
          <section className="mt-16 pt-10 border-t border-gray-100">
            <h2 className="font-heading text-2xl font-bold text-gray-900 mb-6">
              Continua a leggere
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-5 list-none p-0 m-0">
              {relatedPosts.map((related) => (
                <li key={related.slug} className="m-0">
                  <Link
                    href={`/blog/${related.slug}`}
                    className="group flex flex-col h-full p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-brand-200 hover:bg-brand-50/50 transition-colors no-underline"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wide text-brand-600 mb-2">
                      {related.category}
                    </span>
                    <span className="font-heading font-bold text-base text-gray-900 leading-snug group-hover:text-brand-700 transition-colors">
                      {related.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-16 pt-10 border-t border-gray-100">
          <div className="bg-brand-900 rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600 rounded-full blur-[80px] opacity-40 transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="relative z-10">
              <h2 className="font-heading font-bold text-2xl text-white mb-3">
                {edizione
                  ? ctaPerEdizione[edizione].titolo
                  : "Pronto a trasformare il tuo ambulatorio?"}
              </h2>
              <p className="text-brand-100 text-base mb-8 max-w-md mx-auto leading-relaxed">
                {edizione
                  ? ctaPerEdizione[edizione].testo
                  : "Scopri come Corioli può farti risparmiare ore di lavoro amministrativo con una demo gratuita di 15 minuti."}
              </p>
              {edizione ? (
                <div className="flex flex-col sm:flex-row justify-center gap-3">
                  <Link
                    href={`/download#${edizione}`}
                    className="bg-white text-brand-900 px-6 py-3 rounded-xl font-bold hover:bg-brand-50 transition-colors inline-block text-base shadow-md"
                  >
                    {ctaPerEdizione[edizione].etichetta}
                  </Link>
                  <Link
                    href="/contatti"
                    className="border border-brand-400 text-white px-6 py-3 rounded-xl font-bold hover:bg-brand-800 transition-colors inline-block text-base"
                  >
                    Richiedi una demo
                  </Link>
                </div>
              ) : (
                <Link
                  href="/contatti"
                  className="bg-white text-brand-900 px-6 py-3 rounded-xl font-bold hover:bg-brand-50 transition-colors inline-block text-base shadow-md"
                >
                  Richiedi una demo
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
