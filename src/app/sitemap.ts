import { MetadataRoute } from 'next'
import { posts, categorySlug } from './blog/posts'
import { GLOSSARY_UPDATED } from './glossario/terms'
import { SITE_URL, STATIC_PAGES_UPDATED } from '@/lib/seo'

const BASE = SITE_URL

// La data dell'ultima revisione sostanziale delle pagine statiche vive in
// src/lib/seo.ts, perché la usano anche i dati strutturati: se il lastmod della
// sitemap e il dateModified dello schema divergono, i due segnali di freschezza
// si contraddicono. È volutamente una costante e non `new Date()`: un lastmod
// sempre aggiornato è un segnale che Google impara a ignorare.

type StaticEntry = {
  path: string
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']
  priority: number
  lastModified?: string
}

// /blog cambia ogni volta che esce un articolo: il suo lastmod è la data
// dell'articolo più recente (o della sua ultima revisione), non quella delle
// pagine statiche, che lo lasciava fermo mentre il blog cresceva.
const latestPostDate = posts
  .map((post) => post.updatedIso ?? post.isoDate)
  .sort()
  .reverse()[0]

const staticPages: StaticEntry[] = [
  // Home, specializzazioni e le due pagine di specialità sono state riviste il
  // 9/10/2026 (/ginecologia riscritta sulle funzioni verificate nell'app); il
  // 13/10 le due specialità hanno la galleria delle schermate in testa e
  // /download le schede che portano lì. Il 21/10 la home ha le due app e gli
  // ultimi articoli, e /funzionalita, /specializzazioni, /cardiologia, /gdpr e
  // /download hanno perso claim che l'app non rispetta (consenso digitale,
  // datazione dal CRL, E/e', versione ferma alla 1.2.1). Le altre pagine
  // statiche restano a STATIC_PAGES_UPDATED. Il 30/11 le due specialità hanno
  // titoli e testi sulle query più cercate e /cardiologia due FAQ in più.
  { path: '', changeFrequency: 'monthly', priority: 1, lastModified: '2026-10-21' },
  // Allineata a PAGE_UPDATED in src/app/funzionalita/page.tsx.
  { path: '/funzionalita', changeFrequency: 'monthly', priority: 0.8, lastModified: '2026-10-21' },
  { path: '/specializzazioni', changeFrequency: 'monthly', priority: 0.8, lastModified: '2026-10-21' },
  { path: '/ginecologia', changeFrequency: 'monthly', priority: 0.9, lastModified: '2026-11-30' },
  { path: '/cardiologia', changeFrequency: 'monthly', priority: 0.9, lastModified: '2026-11-30' },
  { path: '/prezzi', changeFrequency: 'monthly', priority: 0.8 },
  // Allineata a PAGE_UPDATED in src/app/chi-siamo/page.tsx.
  { path: '/chi-siamo', changeFrequency: 'monthly', priority: 0.7, lastModified: '2026-09-29' },
  { path: '/blog', changeFrequency: 'weekly', priority: 0.7, lastModified: latestPostDate },
  // Allineata al dateModified del DefinedTermSet in src/app/glossario/page.tsx.
  { path: '/glossario', changeFrequency: 'monthly', priority: 0.7, lastModified: GLOSSARY_UPDATED },
  { path: '/contatti', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/download', changeFrequency: 'monthly', priority: 0.9, lastModified: '2026-10-21' },
  { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.5 },
  { path: '/termini', changeFrequency: 'yearly', priority: 0.4, lastModified: '2026-11-09' },
  { path: '/gdpr', changeFrequency: 'yearly', priority: 0.5, lastModified: '2026-10-21' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: `${BASE}${page.path}`,
    lastModified: new Date(page.lastModified ?? STATIC_PAGES_UPDATED),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }))

  // Le pagine indice di categoria derivano dalle categorie effettivamente
  // presenti negli articoli, così non restano URL orfani se una categoria
  // sparisce.
  const categories = [...new Set(posts.map((post) => post.category))].sort()
  const categoryPages: MetadataRoute.Sitemap = categories.map((category) => ({
    url: `${BASE}/blog/categoria/${categorySlug(category)}`,
    lastModified: new Date(
      posts
        .filter((post) => post.category === category)
        .map((post) => post.updatedIso ?? post.isoDate)
        .sort()
        .reverse()[0],
    ),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  const blogPosts: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE}/blog/${post.slug}`,
    // Se l'articolo è stato rivisto, il lastmod è la data di revisione.
    lastModified: new Date(post.updatedIso ?? post.isoDate),
    changeFrequency: 'yearly',
    priority: 0.7,
  }))

  return [...pages, ...categoryPages, ...blogPosts]
}
