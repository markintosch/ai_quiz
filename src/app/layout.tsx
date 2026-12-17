import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { getLocale } from 'next-intl/server'
import { headers } from 'next/headers'
import Script from 'next/script'
import CookieConsent from '@/components/CookieConsent'
import { isMarkdekockHost } from '@/lib/seo/markdekock'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

// ── GA4 measurement ID ────────────────────────────────────────────────────────
const GA_ID = 'G-RYG1TNR7NS'

// Fallback metadata for pages that set none (including 404s). Host-aware so
// markdekock.com never shows the assessment product's title.
export async function generateMetadata(): Promise<Metadata> {
  let host = ''
  try {
    host = (await headers()).get('host') ?? ''
  } catch { /* not available in some build contexts */ }
  if (isMarkdekockHost(host)) {
    return {
      title:       'Mark de Kock | AI strategie & executie',
      description: 'Mark de Kock, founder van Brand PWRD Media. Begeleiding voor leiders die AI serieus willen aanpakken, en AI-agents voor marketing- en salesteams.',
    }
  }
  return {
    title: 'AI Maturity Assessment | Brand PWRD Media',
    description: 'Benchmark your AI maturity across 6 dimensions in 5 minutes. Free, instant results.',
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // getLocale() reads the current locale from the request (set by next-intl middleware)
  // Falls back gracefully to 'en' for admin/api routes that bypass locale routing
  let locale = 'en'
  try {
    locale = await getLocale()
  } catch {
    // admin / api routes have no locale context — default to 'en'
  }

  // ── Host + path detection for markdekock.com-only third-party widgets ────
  // Skip third-party JS on (a) any host that isn't markdekock.com, (b) /admin/*
  // routes (privacy + don't pollute external dashboards with our own traffic).
  let host = ''
  let pathname = ''
  try {
    const h    = await headers()
    host       = h.get('host')                 ?? ''
    pathname   = h.get('x-invoke-path')        ?? h.get('x-pathname') ?? ''
  } catch { /* not available in some build contexts */ }
  const isMarkdekockHost = host.endsWith('markdekock.com')
  const isAdminPath      = pathname.startsWith('/admin')
  const loadStardust     = isMarkdekockHost && !isAdminPath

  return (
    <html lang={locale}>
      {loadStardust && (
        <head>
          <link rel="stylesheet" href="https://css.jsapis.com/controls.css" />
        </head>
      )}
      <body className={inter.className}>
        {children}

        {/* ── GA4 Consent Mode v2 — set defaults BEFORE gtag loads ── */}
        {/* analytics_storage: denied → GA4 runs cookieless (no cookies, modelled data) */}
        {/* To grant full tracking later: gtag('consent','update',{analytics_storage:'granted'}) */}
        <Script id="ga4-consent-defaults" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              analytics_storage:    'denied',
              ad_storage:           'denied',
              ad_user_data:         'denied',
              ad_personalization:   'denied',
              wait_for_update:      500,
            });
          `}
        </Script>

        {/* ── Google Analytics 4 ── */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            gtag('js', new Date());
            gtag('config', '${GA_ID}', { page_path: window.location.pathname });
          `}
        </Script>

        {/* ── Cookie consent banner (GDPR) ── */}
        <CookieConsent />

        {/* ── Stardust (strds.nl) — markdekock.com only, skipped on /admin ── */}
        {/* If you want this to wait for cookie consent, change strategy to    */}
        {/* a manual `window.__loadStardust()` block (same pattern as LinkedIn) */}
        {loadStardust && (
          <Script
            id="stardust-strds"
            src="https://cdn.strds.nl/jq_bfacd86f.js"
            strategy="afterInteractive"
          />
        )}

        {/* ── LinkedIn Insight Tag — suspended pending consent mechanism ── */}
        {/* LinkedIn has no consent mode equivalent (no cookieless fallback).       */}
        {/* Re-enable by calling window.__loadLinkedIn() after consent is granted.  */}
        <Script id="linkedin-insight" strategy="afterInteractive">
          {`
            window.__loadLinkedIn = function() {
              _linkedin_partner_id = "8838938";
              window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
              window._linkedin_data_partner_ids.push(_linkedin_partner_id);
              (function(l) {
                if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
                window.lintrk.q=[]}
                var s = document.getElementsByTagName("script")[0];
                var b = document.createElement("script");
                b.type = "text/javascript";b.async = true;
                b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
                s.parentNode.insertBefore(b, s);
              })(window.lintrk);
            };
            // Call window.__loadLinkedIn() from your consent banner's "accept" handler.
          `}
        </Script>
      </body>
    </html>
  )
}
