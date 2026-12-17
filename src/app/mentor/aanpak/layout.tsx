import type { Metadata } from 'next'
import {
  buildBreadcrumbSchema,
  buildProfessionalServiceSchema,
  serializeJsonLd,
} from '@/lib/seo/structured-data'
import { MDK_BASE as BASE, MDK_OG_IMAGE, mdkPersonRef } from '@/lib/seo/markdekock'

export const metadata: Metadata = {
  title: 'Hoe ik werk — drie trajectopties | Mark de Kock',
  description:
    'Verkenning, begeleiding of strategisch partnerschap. Elk traject start met een gratis intakegesprek. Maximaal vijf klanten tegelijk.',
  metadataBase: new URL(BASE),
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${BASE}/mentor/aanpak`,
    languages: {
      'nl':        `${BASE}/mentor/aanpak`,
      'en':        `${BASE}/mentor/aanpak?lang=en`,
      'de':        `${BASE}/mentor/aanpak?lang=de`,
      'x-default': `${BASE}/mentor/aanpak`,
    },
  },
  openGraph: {
    title: 'Drie trajectopties — van verkenning tot strategisch partnerschap | Mark de Kock',
    description:
      'Verkenning (3–4 weken), Begeleiding (8–12 weken) of Strategisch partnerschap (doorlopend). Gratis intake, geen verplichting.',
    url: `${BASE}/mentor/aanpak`,
    siteName: 'Mark de Kock',
    type: 'website',
    locale: 'nl_NL',
    images: [MDK_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hoe ik werk — drie trajectopties | Mark de Kock',
    description: 'Van verkenning tot strategisch partnerschap. Gratis intake, geen verplichting.',
    images: [MDK_OG_IMAGE.url],
  },
  keywords: [
    'AI traject opties', 'strategisch mentorschap prijs', 'AI begeleiding kosten',
    'AI strategie traject', 'executive coaching AI', 'Mark de Kock aanpak',
    'AI begeleiding Nederland', 'Brand PWRD Media',
  ],
  authors: [{ name: 'Mark de Kock', url: BASE }],
}

// ── Structured data (JSON-LD) ─────────────────────────────────────────────────

const jsonLd = serializeJsonLd([
  buildBreadcrumbSchema([
    { name: 'Mark de Kock',   url: BASE },
    { name: 'Hoe ik werk',    url: `${BASE}/mentor/aanpak` },
  ]),
  // Person/Organization nodes come from the parent /mentor layout.
  {
    ...buildProfessionalServiceSchema({
    name:         'AI-traject: Verkenning',
    url:          `${BASE}/mentor/aanpak`,
    description:  'Een verkenningstraject van 3–4 weken met situatieanalyse en eerlijk richtingadvies. Gratis intakegesprek.',
    providerName: 'Mark de Kock',
    country:      'Netherlands',
    languages:    ['nl', 'en', 'de'],
    freeIntake:   true,
    }),
    provider: mdkPersonRef,
  },
])

// ── Layout ────────────────────────────────────────────────────────────────────

export default function AanpakLayout({ children }: { children: React.ReactNode }) {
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
