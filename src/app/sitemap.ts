import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { createServiceClient } from '@/lib/supabase/server'
import { MDK_BASE, isMarkdekockHost } from '@/lib/seo/markdekock'

// Host-aware sitemap. The same app serves markdekock.com and several
// assessment domains. NEXT_PUBLIC_BASE_URL points at one of those, so using
// it here made markdekock.com publish a sitemap full of another domain's URLs.
// Each host now lists only the pages whose canonical URL lives on that host.
export const dynamic = 'force-dynamic'

const LOCALES = ['en', 'nl', 'fr'] as const

type Freq = 'weekly' | 'monthly' | 'yearly'

// ── markdekock.com: personal pages (homepage is canonical for /mentor) ─────
// ?lang= variants are listed as hreflang alternates, not as separate entries.
const MDK_PAGES: Array<{ path: string; priority: number; changeFrequency: Freq; langs?: string[] }> = [
  { path: '',               priority: 1.0, changeFrequency: 'weekly',  langs: ['en', 'de'] },
  { path: '/mentor/aanpak', priority: 0.8, changeFrequency: 'monthly', langs: ['en', 'de'] },
  { path: '/oplossingen',   priority: 0.9, changeFrequency: 'monthly' },
  { path: '/werk',          priority: 0.8, changeFrequency: 'monthly' },
]

// ── AI assessment public pages (locale-prefixed, assessment hosts only) ────
const ASSESSMENT_PATHS = [
  { path: '',            priority: 0.7, changeFrequency: 'weekly'  as const }, // homepage
  { path: '/a',          priority: 0.6, changeFrequency: 'monthly' as const }, // lite assessment
  { path: '/a/extended', priority: 0.6, changeFrequency: 'monthly' as const }, // full assessment
]

// ── AI-benchmark (standalone, own ?lang toggle, NOT locale-prefixed) ───────
const AI_BENCHMARK_PAGES = [
  { path: '/ai_benchmark',           priority: 0.9, changeFrequency: 'weekly' as const }, // landing
  { path: '/ai_benchmark/dashboard', priority: 0.9, changeFrequency: 'weekly' as const }, // public dashboard
]

// ── Legal / utility (every host) ───────────────────────────────────────────
const UTILITY_PAGES = [
  { path: '/privacy',     priority: 0.3, changeFrequency: 'yearly' as const },
  { path: '/voorwaarden', priority: 0.3, changeFrequency: 'yearly' as const },
]

// ── The Crew (static HTML under /public/thecrew; EN↔NL pairs) ──────────────
// No trailing slash: Next redirects /thecrew/nl/ → /thecrew/nl with a 308.
const THECREW_PAGES: Array<{ en: string; nl: string; priority: number; changeFrequency: Freq }> = [
  { en: '/thecrew/en',                            nl: '/thecrew/nl',                            priority: 0.8, changeFrequency: 'monthly' },
  { en: '/thecrew/en/pitch-standalone.html',      nl: '/thecrew/nl/pitch-standalone.html',      priority: 0.6, changeFrequency: 'monthly' },
  { en: '/thecrew/en/concept-companion.html',     nl: '/thecrew/nl/concept-companion.html',     priority: 0.6, changeFrequency: 'monthly' },
  { en: '/thecrew/en/agency-poc-mapping.html',    nl: '/thecrew/nl/agency-poc-mapping.html',    priority: 0.5, changeFrequency: 'monthly' },
  { en: '/thecrew/en/commercial-term-sheet.html', nl: '/thecrew/nl/commercial-term-sheet.html', priority: 0.5, changeFrequency: 'monthly' },
]

async function getHostBase(): Promise<{ base: string; isMdk: boolean }> {
  try {
    const h     = await headers()
    const host  = h.get('x-forwarded-host') ?? h.get('host')
    if (isMarkdekockHost(host)) return { base: MDK_BASE, isMdk: true }
    const proto = h.get('x-forwarded-proto') || 'https'
    if (host) return { base: `${proto}://${host}`, isMdk: false }
  } catch { /* not available in some build contexts */ }
  return { base: process.env.NEXT_PUBLIC_BASE_URL ?? MDK_BASE, isMdk: false }
}

// lastModified is only set where we know the real date (blog posts).
// A build-time timestamp on every URL tells crawlers nothing.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { base: BASE_URL, isMdk } = await getHostBase()
  const entries: MetadataRoute.Sitemap = []

  if (!isMdk) {
    // Assessment hosts: locale-prefixed assessment pages + legal pages.
    for (const locale of LOCALES) {
      for (const { path, priority, changeFrequency } of ASSESSMENT_PATHS) {
        entries.push({
          url: `${BASE_URL}/${locale}${path}`,
          changeFrequency,
          priority,
          alternates: {
            languages: Object.fromEntries(
              LOCALES.map(l => [l, `${BASE_URL}/${l}${path}`])
            ),
          },
        })
      }
    }
    for (const { path, priority, changeFrequency } of UTILITY_PAGES) {
      entries.push({ url: `${BASE_URL}${path}`, changeFrequency, priority })
    }
    return entries
  }

  // ── markdekock.com ──────────────────────────────────────────────────────
  for (const { path, priority, changeFrequency, langs } of MDK_PAGES) {
    const url = path ? `${BASE_URL}${path}` : BASE_URL
    entries.push({
      url,
      changeFrequency,
      priority,
      ...(langs ? {
        alternates: {
          languages: {
            nl: url,
            ...Object.fromEntries(langs.map(l => [l, `${BASE_URL}${path || '/'}?lang=${l}`])),
            'x-default': url,
          },
        },
      } : {}),
    })
  }

  // Blog index (NL/EN/DE)
  entries.push({
    url:             `${BASE_URL}/blog`,
    changeFrequency: 'weekly',
    priority:        0.9,
    alternates: {
      languages: {
        nl:          `${BASE_URL}/blog`,
        en:          `${BASE_URL}/blog?lang=en`,
        de:          `${BASE_URL}/blog?lang=de`,
        'x-default': `${BASE_URL}/blog`,
      },
    },
  })

  // Blog posts: every published post + translations, with hreflang alternates.
  try {
    entries.push(...await fetchBlogSitemapEntries(BASE_URL))
  } catch {
    // Sitemap should not 500 if Supabase is unreachable; skip blog entries.
  }

  // AI-benchmark: standalone product, internal lang toggle (no locale prefix)
  for (const { path, priority, changeFrequency } of AI_BENCHMARK_PAGES) {
    entries.push({
      url: `${BASE_URL}${path}`,
      changeFrequency,
      priority,
      alternates: {
        languages: {
          'nl':        `${BASE_URL}${path}`,
          'en':        `${BASE_URL}${path}?lang=en`,
          'fr':        `${BASE_URL}${path}?lang=fr`,
          'de':        `${BASE_URL}${path}?lang=de`,
          'x-default': `${BASE_URL}${path}`,
        },
      },
    })
  }

  // The Crew: each page listed once per locale, with hreflang pairing
  for (const page of THECREW_PAGES) {
    for (const lang of ['en', 'nl'] as const) {
      entries.push({
        url:             `${BASE_URL}${page[lang]}`,
        changeFrequency: page.changeFrequency,
        priority:        page.priority,
        alternates: {
          languages: {
            en:          `${BASE_URL}${page.en}`,
            nl:          `${BASE_URL}${page.nl}`,
            'x-default': `${BASE_URL}${page.en}`,
          },
        },
      })
    }
  }

  // The Crew picker (language chooser) and NL-only essay
  entries.push({ url: `${BASE_URL}/thecrew`,                 changeFrequency: 'monthly', priority: 0.7 })
  entries.push({ url: `${BASE_URL}/thecrew/nl/artikel.html`, changeFrequency: 'yearly',  priority: 0.5 })

  for (const { path, priority, changeFrequency } of UTILITY_PAGES) {
    entries.push({ url: `${BASE_URL}${path}`, changeFrequency, priority })
  }

  return entries
}

// ── Blog ────────────────────────────────────────────────────────────────────
interface BlogSitemapRow {
  id:           string
  parent_id:    string | null
  locale:       'nl' | 'en' | 'de'
  slug:         string
  noindex:      boolean
  updated_at:   string
}

async function fetchBlogSitemapEntries(BASE_URL: string): Promise<MetadataRoute.Sitemap> {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('blog_posts')
    .select('id, parent_id, locale, slug, noindex, updated_at')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(2000)
  if (error || !data) return []

  const rows = data as unknown as BlogSitemapRow[]
  // Group by translation graph (parent_id ?? id)
  const graphs = new Map<string, BlogSitemapRow[]>()
  for (const r of rows) {
    if (r.noindex) continue
    const root = r.parent_id ?? r.id
    if (!graphs.has(root)) graphs.set(root, [])
    graphs.get(root)!.push(r)
  }

  const out: MetadataRoute.Sitemap = []
  for (const group of Array.from(graphs.values())) {
    // Build hreflang map for this graph
    const langMap: Record<string, string> = {}
    for (const r of group) {
      langMap[r.locale] = r.locale === 'nl'
        ? `${BASE_URL}/blog/${r.slug}`
        : `${BASE_URL}/blog/${r.slug}?lang=${r.locale}`
    }
    if (!langMap['x-default']) {
      langMap['x-default'] = langMap['nl'] ?? Object.values(langMap)[0]
    }

    // One entry per locale variant, sharing the hreflang alternates
    for (const r of group) {
      out.push({
        url:             r.locale === 'nl'
          ? `${BASE_URL}/blog/${r.slug}`
          : `${BASE_URL}/blog/${r.slug}?lang=${r.locale}`,
        lastModified:    new Date(r.updated_at),
        changeFrequency: 'monthly',
        priority:        0.7,
        alternates:      { languages: langMap },
      })
    }
  }
  return out
}
