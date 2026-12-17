import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'

// Dynamic robots.ts — derives the actual host being served at request time.
// Without this, NEXT_PUBLIC_BASE_URL (which points to one domain on Vercel)
// would also drive the sitemap link, sending crawlers on the wrong host to
// the wrong sitemap.
export const dynamic = 'force-dynamic'

async function getBaseUrl(): Promise<string> {
  try {
    const h = await headers()
    const host  = h.get('host')
    const proto = h.get('x-forwarded-proto') || 'https'
    if (host) return `${proto}://${host}`
  } catch { /* not available in some build contexts */ }
  return process.env.NEXT_PUBLIC_BASE_URL ?? 'https://markdekock.com'
}

// /api/*/og are social preview images; LinkedIn and others respect robots.txt
// and show no image when the og:image URL is disallowed.
const ALLOW_PATHS = [
  '/', '/en/', '/nl/', '/fr/', '/mentor/', '/werk/', '/oplossingen/',
  '/api/ai_benchmark/og', '/api/indycar/og', '/api/nordschleife/og',
]
const DISALLOW_PATHS = [
  '/admin/',
  '/api/',
  '/arena/',
  '/cx/',
  '/cx_essense/',
  '/energy_profile/',
  '/marketing_scan/',
  '/oncology/',
  '/madaster/',
  '/abbvie/',
  '/manda/',
  '/pulse/',
  '/shop/',
  '/arena-study/',
  '/*/results/',
  '/results/',
  // HCSS / Cyber Compass is offline — keep every crawler off it.
  '/HCSS',
  '/hcss',
]

// Explicit AI-crawler welcomes. LLM crawlers respond more reliably to a
// dedicated User-Agent stanza than to the * rules.
// Important: a crawler that finds a stanza with its own name ignores the *
// stanza completely. So every AI stanza must carry the full disallow list,
// otherwise the client-specific scans above become open to AI crawlers.
const AI_CRAWLERS = [
  'GPTBot',           // OpenAI training crawler
  'ChatGPT-User',     // OpenAI user-initiated browse (live answers)
  'OAI-SearchBot',    // OpenAI's search index crawler
  'ClaudeBot',        // Anthropic's training crawler
  'anthropic-ai',     // Legacy Anthropic UA (still seen)
  'Claude-User',      // Anthropic user-initiated browse
  'PerplexityBot',    // Perplexity training
  'Perplexity-User',  // Perplexity live answers
  'Google-Extended',  // Google's separate AI/Bard crawler
  'CCBot',            // Common Crawl (feeds many LLMs)
] as const

export default async function robots(): Promise<MetadataRoute.Robots> {
  const BASE_URL = await getBaseUrl()
  return {
    rules: [
      // Default — every other bot follows these allow/disallow rules.
      {
        userAgent: '*',
        allow:    ALLOW_PATHS,
        disallow: DISALLOW_PATHS,
      },
      // Explicit welcomes for AI crawlers. Same allow and disallow lists.
      ...AI_CRAWLERS.map(ua => ({
        userAgent: ua,
        allow:    ALLOW_PATHS,
        disallow: DISALLOW_PATHS,
      })),
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
