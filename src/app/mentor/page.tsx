// FILE: src/app/mentor/page.tsx
// ──────────────────────────────────────────────────────────────────────────────
// Server-component shell so we can run generateMetadata({ searchParams })
// per-locale. The actual page content is the client component MentorPageClient
// (it relies on framer-motion + useSearchParams + sessionStorage).
//
// Why this exists: layouts in Next 14 cannot read searchParams; only pages can.
// Without this split, /mentor?lang=en would still serve the NL OG preview
// because layout metadata can only be static.

import type { Metadata } from 'next'
import MentorPageClient from './MentorPageClient'
import { buildMentorMetadata, pickLang } from './metadata'

export async function generateMetadata(
  props: {
    searchParams: Promise<{ lang?: string }>
  }
): Promise<Metadata> {
  const searchParams = await props.searchParams;
  return buildMentorMetadata(pickLang(searchParams.lang))
}

export default function MentorPage() {
  return <MentorPageClient />
}
