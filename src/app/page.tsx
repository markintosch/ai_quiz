import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import type { Metadata } from 'next'
import MentorPage from './mentor/MentorPageClient'
import { buildMentorMetadata, pickLang } from './mentor/metadata'
import { MENTOR_JSON_LD } from './mentor/structured-data'
import { MDK_BASE } from '@/lib/seo/markdekock'

// Detect if this request is for markdekock.com
async function isMentorDomain(): Promise<boolean> {
  const hdrs = await headers()
  const host     = hdrs.get('host')            ?? ''
  const xfwdHost = hdrs.get('x-forwarded-host') ?? ''
  return host.includes('markdekock.com') || xfwdHost.includes('markdekock.com')
}

type Props = { searchParams: Promise<{ lang?: string }> }

export async function generateMetadata(props: Props): Promise<Metadata> {
  if (await isMentorDomain()) {
    const searchParams = await props.searchParams
    // Same content as /mentor; the homepage is the canonical URL for it.
    return {
      metadataBase: new URL(MDK_BASE),
      robots: { index: true, follow: true },
      ...buildMentorMetadata(pickLang(searchParams.lang)),
    }
  }
  return {
    title: 'AI Maturity Assessment | Brand PWRD Media',
    description: 'Benchmark your AI maturity across 6 dimensions in 5 minutes. Free, instant results.',
  }
}

export default async function RootPage() {
  if (await isMentorDomain()) {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: MENTOR_JSON_LD }}
        />
        <MentorPage />
      </>
    )
  }
  // All other domains: next-intl middleware handles locale redirect,
  // this is only reached as a fallback.
  redirect('/en')
}
