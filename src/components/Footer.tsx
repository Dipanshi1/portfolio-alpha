import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { footerData, navLinks, siteConfig } from '@/data/portfolioData'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'

const EASE = [0.22, 1, 0.36, 1] as const

export function Footer() {
  const { copied, copy } = useCopyToClipboard()

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 px-4 pt-12 pb-10 sm:px-6 md:pt-16 md:pb-12"
    >
      <div className="mx-auto max-w-6xl">
        {/* High-Contrast Closing CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="glass-panel-solid relative overflow-hidden rounded-[2rem] px-6 py-12 text-center sm:px-12 sm:py-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-64 w-[540px] -translate-x-1/2 rounded-full blur-[110px]"
            style={{ background: 'oklch(0.79 0.105 245 / 0.22)' }}
          />

          <p className="relative font-mono text-xs uppercase tracking-[0.16em] text-accent">
            {footerData.eyebrow}
          </p>

          <h2
            id="contact-heading"
            className="font-editorial relative mx-auto mt-4 max-w-3xl text-[clamp(2.35rem,5.2vw,4.25rem)] leading-[1.02] text-foreground"
          >
            {footerData.headlineLead}{' '}
            <em className="italic text-accent-strong">{footerData.headlineItalic}</em>
          </h2>

          <p className="relative mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">
            {footerData.subheadline}
          </p>

          <div className="relative mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={siteConfig.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-12 items-center gap-2 rounded-xl bg-foreground px-6 text-sm font-medium text-background shadow-[0_14px_36px_-12px_oklch(0.86_0.08_242/0.5)] transition-all duration-200 hover:bg-accent-strong active:scale-[0.98]"
            >
              <span>{footerData.primaryCta}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => copy(siteConfig.email)}
              className="glass-pill glass-interactive inline-flex h-12 items-center gap-2.5 rounded-xl px-5 text-sm font-medium text-foreground active:scale-[0.98]"
              aria-live="polite"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-success" aria-hidden="true" />
                  <span>Email copied</span>
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4 text-muted" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                  <Copy className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
                </>
              )}
            </button>
          </div>

          <p className="relative mt-6 text-xs text-subtle">{footerData.note}</p>
        </motion.div>

        {/* Bottom Metadata Row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-border pt-7 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-foreground">{siteConfig.name}</p>
            <p className="mt-0.5 text-xs text-subtle">
              {siteConfig.location} · {siteConfig.timezone}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="text-xs text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <ul className="flex items-center gap-4" aria-label="Social links">
            {siteConfig.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-muted transition-colors hover:text-foreground"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3 w-3 text-subtle" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-[11px] text-subtle">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="transition-colors hover:text-foreground"
          >
            {siteConfig.email}
          </a>
        </div>
      </div>
    </footer>
  )
}
