import type { Metadata } from 'next'
import { MDK_BASE as BASE, MDK_OG_IMAGE } from '@/lib/seo/markdekock'
import { MENTOR_JSON_LD as jsonLd } from './structured-data'

// ── Default (NL) static metadata ──────────────────────────────────────────────
// Layouts can't read searchParams in Next 14, so language-aware OG/title is
// done in src/app/mentor/page.tsx via generateMetadata. Page metadata wins
// over layout metadata via Next's deep-merge — this is the NL fallback.

export const metadata: Metadata = {
  title: 'AI strategie & executie | Mark de Kock',
  description:
    'Van AI-ambitie naar heldere richting, intern draagvlak en een eerste use case die werkt. Persoonlijke begeleiding voor senior leiders. Oprichter Brand PWRD Media. Max. 5 trajecten tegelijk.',
  metadataBase: new URL(BASE),
  robots: { index: true, follow: true },
  alternates: {
    // The homepage shows the same content and is the canonical URL.
    canonical: BASE,
    languages: {
      'nl':    BASE,
      'en':    `${BASE}/?lang=en`,
      'de':    `${BASE}/?lang=de`,
      'x-default': BASE,
    },
  },
  openGraph: {
    title: 'Van AI-ambitie naar richting, draagvlak en een use case die werkt | Mark de Kock',
    description:
      'Persoonlijke begeleiding voor senior leiders. Geen training, geen consultancy — strategische begeleiding op het punt waar ambitie concreet moet worden. Max. 5 trajecten tegelijk.',
    url: BASE,
    siteName: 'Mark de Kock',
    type: 'website',
    locale: 'nl_NL',
    images: [MDK_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI strategie & executie | Mark de Kock',
    description: 'Persoonlijke begeleiding voor senior leiders. Van AI-ambitie naar iets wat echt werkt.',
    images: [MDK_OG_IMAGE.url],
  },
  keywords: [
    'AI strategie directie', 'AI implementatie organisatie',
    'AI readiness management', 'Brand PWRD Media', 'Mark de Kock', 'AI executie',
    'digitale transformatie leiderschap', 'AI begeleiding senior leiders',
  ],
  authors: [{ name: 'Mark de Kock', url: 'https://markdekock.com' }],
}

// ── Layout ────────────────────────────────────────────────────────────────────

export default function MentorLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      {children}
    </>
  )
}
