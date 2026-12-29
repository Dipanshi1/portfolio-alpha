import type { ReactNode } from 'react'
import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router'
import { MotionConfig } from 'framer-motion'
import { siteConfig } from '@/data/portfolioData'
import appCss from '@/styles.css?url'

const personSchema: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  email: `mailto:${siteConfig.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ghaziabad',
    addressCountry: 'IN',
  },
  homeLocation: {
    '@type': 'Place',
    name: siteConfig.location,
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'ABES Engineering College',
  },
  knowsAbout: [
    'Artificial Intelligence',
    'Natural Language Processing',
    'LLM Applications',
    'Full-Stack Web Development',
    'React',
    'Next.js',
    'Python',
    'FastAPI',
  ],
  sameAs: siteConfig.sameAs,
}

if (siteConfig.siteUrl) {
  personSchema['@id'] = `${siteConfig.siteUrl}/#person`
  personSchema.url = siteConfig.siteUrl
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: siteConfig.seoTitle },
      { name: 'description', content: siteConfig.seoDescription },
      { name: 'author', content: siteConfig.name },
      { name: 'theme-color', content: '#0b0c10' },
      // Open Graph
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: siteConfig.seoTitle },
      { property: 'og:description', content: siteConfig.seoDescription },
      ...(siteConfig.siteUrl ? [{ property: 'og:url', content: siteConfig.siteUrl }] : []),
      { property: 'og:site_name', content: siteConfig.name },
      ...(siteConfig.siteUrl && siteConfig.ogImage
        ? [{ property: 'og:image', content: `${siteConfig.siteUrl}${siteConfig.ogImage}` }]
        : []),
      // Twitter Cards
      {
        name: 'twitter:card',
        content: siteConfig.ogImage ? 'summary_large_image' : 'summary',
      },
      { name: 'twitter:title', content: siteConfig.seoTitle },
      { name: 'twitter:description', content: siteConfig.seoDescription },
      ...(siteConfig.siteUrl && siteConfig.ogImage
        ? [{ name: 'twitter:image', content: `${siteConfig.siteUrl}${siteConfig.ogImage}` }]
        : []),
    ],
    links: [
      { rel: 'icon', type: 'image/svg+xml', href: '/favicons/favicon.svg' },
      ...(siteConfig.siteUrl ? [{ rel: 'canonical', href: siteConfig.siteUrl }] : []),
      { rel: 'stylesheet', href: appCss },
      // Google Fonts: Playfair Display + Instrument Serif + Inter Variable
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:opsz,wght@14..32,300..700&family=Playfair+Display:ital,wght@1,400;1,500&display=swap',
      },
    ],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(personSchema),
      },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
})

function RootComponent() {
  return (
    <RootDocument>
      <MotionConfig reducedMotion="user">
        <Outlet />
      </MotionConfig>
    </RootDocument>
  )
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="bg-background text-foreground antialiased">
        <a
          href="#main-content"
          className="skip-link glass-panel-solid rounded-xl px-4 py-2 text-sm font-medium text-foreground"
        >
          Skip to main content
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">404</p>
      <h1 className="font-editorial mt-3 text-5xl text-foreground">Page not found</h1>
      <p className="mt-3 max-w-md text-sm text-muted">
        The page you are looking for does not exist or has moved.
      </p>
      <a
        href="/"
        className="mt-7 inline-flex h-11 items-center rounded-xl bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-accent-strong"
      >
        Back to portfolio
      </a>
    </main>
  )
}
