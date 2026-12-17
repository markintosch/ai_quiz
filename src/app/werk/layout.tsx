import type { Metadata } from 'next'
import {
  buildBreadcrumbSchema,
  buildWebApplicationSchema,
  serializeJsonLd,
} from '@/lib/seo/structured-data'
import {
  MDK_BASE as BASE,
  MDK_OG_IMAGE,
  mdkIdentityGraph,
  mdkOrgRef,
  mdkPersonRef,
} from '@/lib/seo/markdekock'

export const metadata: Metadata = {
  title: 'Wat ik maak — AI-assessmentplatform | Mark de Kock',
  description:
    'Een white-label assessmentplatform met meerdere diagnostische producten voor sectoren van pharma tot M&A. Gebouwd met AI als co-developer op elke laag van de stack.',
  metadataBase: new URL(BASE),
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${BASE}/werk`,
  },
  openGraph: {
    title: 'Wat ik maak — AI-assessmentplatform | Mark de Kock',
    description:
      'Één codebase. Meerdere diagnostische producten. Verschillende klantcontexten. Gebouwd met Claude als co-developer — van scoring engine tot white-label CMS.',
    url: `${BASE}/werk`,
    siteName: 'markdekock.com',
    locale: 'nl_NL',
    type: 'website',
    images: [MDK_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wat ik maak — AI-assessmentplatform | Mark de Kock',
    description: 'White-label AI assessmentplatform. Meerdere producten, één codebase, gebouwd met Claude als co-developer.',
    images: [MDK_OG_IMAGE.url],
  },
  keywords: [
    'AI assessment platform', 'white-label assessment', 'AI maturity scan', 'diagnostisch platform',
    'Next.js Supabase platform', 'AI co-developer', 'Brand PWRD Media', 'Mark de Kock projecten',
    'AI readiness scan', 'B2B assessment tool',
  ],
  authors: [{ name: 'Mark de Kock', url: BASE }],
}

// ── Structured data (JSON-LD) ─────────────────────────────────────────────────

const jsonLd = serializeJsonLd([
  buildBreadcrumbSchema([
    { name: 'Mark de Kock',   url: BASE },
    { name: 'Wat ik maak',    url: `${BASE}/werk` },
  ]),
  ...mdkIdentityGraph(),
  {
    ...buildWebApplicationSchema({
      name:        'AI Maturity Assessment Platform',
      url:         `${BASE}/werk`,
      description: 'White-label diagnostisch assessmentplatform voor AI-volwassenheid en organisatiegereedheid. Gebouwd met Next.js, Supabase en Resend. Meerdere diagnostische producten voor verschillende sectoren en klantcontexten.',
      authors:     [],
      orgName:     'Brand PWRD Media',
      locale:      'nl',
    }),
    author:    mdkPersonRef,
    publisher: mdkOrgRef,
  },
])

// ── Layout ────────────────────────────────────────────────────────────────────

export default function WerkLayout({ children }: { children: React.ReactNode }) {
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
