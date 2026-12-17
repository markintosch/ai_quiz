/**
 * src/lib/seo/markdekock.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Single source of truth for how markdekock.com describes Mark and his company
 * to search engines and AI models.
 *
 * Every markdekock.com page should reference these nodes (by @id) instead of
 * building its own Person/Organization. Earlier pages each had their own
 * version (Kirk & Blackbeard vs Brand PWRD Media, "mentor" vs "founder"),
 * which gives LLMs conflicting facts about the same person.
 *
 * Keep this in line with public/llms.txt ("Belangrijke feiten voor AI-modellen").
 */

export const MDK_BASE        = 'https://markdekock.com'
export const MDK_PERSON_ID   = `${MDK_BASE}/#person`
export const MDK_ORG_ID      = `${MDK_BASE}/#org`
export const MDK_WEBSITE_ID  = `${MDK_BASE}/#website`

export const MDK_LINKEDIN    = 'https://www.linkedin.com/in/markdekock/'
export const MDK_PORTRAIT    = `${MDK_BASE}/MDK_klein.png`

/** Default social preview image (1200x630) for markdekock.com pages. */
export const MDK_OG_IMAGE = {
  url:    `${MDK_BASE}/og/markdekock.jpg`,
  width:  1200,
  height: 630,
  alt:    'Mark de Kock, AI strategie & executie',
}

export const MDK_JOB_TITLE   = 'Founder, Brand PWRD Media'
export const MDK_DESCRIPTION =
  'Founder van Brand PWRD Media. Twintig jaar ervaring op het snijvlak van strategie, groei en executie. ' +
  'Begeleidt leidinggevenden bij het vertalen van AI-ambitie naar richting, draagvlak en een eerste werkende use case, ' +
  'en bouwt AI-agent-systemen voor marketing- en salesteams.'

/** True when a request host belongs to markdekock.com (apex or www). */
export function isMarkdekockHost(host: string | null | undefined): boolean {
  if (!host) return false
  const h = host.toLowerCase().split(':')[0]
  return h === 'markdekock.com' || h.endsWith('.markdekock.com')
}

/** Reference to the Person node, for author/provider/founder fields. */
export const mdkPersonRef = { '@id': MDK_PERSON_ID }
/** Reference to the Organization node, for publisher/worksFor fields. */
export const mdkOrgRef    = { '@id': MDK_ORG_ID }

export function mdkPersonNode() {
  return {
    '@type':     'Person',
    '@id':       MDK_PERSON_ID,
    name:        'Mark de Kock',
    url:         MDK_BASE,
    image:       MDK_PORTRAIT,
    jobTitle:    MDK_JOB_TITLE,
    description: MDK_DESCRIPTION,
    worksFor:    mdkOrgRef,
    address: {
      '@type':        'PostalAddress',
      addressCountry: 'NL',
    },
    knowsLanguage: ['nl', 'en'],
    knowsAbout: [
      'AI strategie', 'AI implementatie', 'AI-agents', 'Marketing automation',
      'Sales operations', 'Verandermanagement', 'Klantbeleving', 'Strategisch leiderschap',
      'AI strategy', 'AI implementation', 'AI agents', 'Change management',
      'Customer experience', 'AI readiness',
    ],
    sameAs: [MDK_LINKEDIN],
  }
}

export function mdkOrgNode() {
  return {
    '@type':  'Organization',
    '@id':    MDK_ORG_ID,
    name:     'Brand PWRD Media',
    url:      'https://brandpwrdmedia.com',
    founder:  mdkPersonRef,
    areaServed: 'NL',
    description:
      'Nederlands marketing- en AI-implementatiebureau. Bouwt eigen AI-agent-systemen voor marketing- en salesteams, gebaseerd op het The Crew framework.',
  }
}

export function mdkWebsiteNode() {
  return {
    '@type':     'WebSite',
    '@id':       MDK_WEBSITE_ID,
    url:         MDK_BASE,
    name:        'Mark de Kock',
    inLanguage:  ['nl', 'en', 'de'],
    publisher:   mdkPersonRef,
  }
}

/** The three identity nodes every markdekock.com page can safely include. */
export function mdkIdentityGraph() {
  return [mdkWebsiteNode(), mdkPersonNode(), mdkOrgNode()]
}
