import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { heroData, siteConfig } from '@/data/portfolioData'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'

const EASE = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const { copied, copy } = useCopyToClipboard()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Subtle GPU-composited scroll parallax on the system diagram
  const diagramY = useTransform(scrollYProgress, [0, 1], [0, -56])
  const diagramScale = useTransform(scrollYProgress, [0, 1], [1, 0.965])
  const diagramOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.55])

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative z-10 px-4 pt-14 pb-20 sm:px-6 sm:pt-20 md:pt-24 md:pb-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Positioning & Primary CTAs */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: EASE }}
            className="glass-pill mb-5 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-muted"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            <span>{siteConfig.availability}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.46, delay: 0.04, ease: EASE }}
            className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-accent"
          >
            {heroData.eyebrow}
          </motion.p>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.06, ease: EASE }}
            className="font-editorial text-[clamp(2.85rem,6.2vw,5.1rem)] leading-[0.98] tracking-[-0.025em] text-foreground"
          >
            <span className="text-gradient-silver">{heroData.headlineLead}</span>{' '}
            <em className="italic text-accent-strong">{heroData.headlineItalic}</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.14, ease: EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]"
          >
            {heroData.subheadline}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href={heroData.primaryCtaHref}
              className="group inline-flex h-12 items-center gap-2 rounded-xl bg-foreground px-5 text-sm font-medium text-background shadow-[0_12px_32px_-12px_oklch(0.86_0.08_242/0.45)] transition-all duration-200 hover:bg-accent-strong active:scale-[0.98]"
            >
              <span>{heroData.primaryCta}</span>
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
                  <span>Copied {siteConfig.email}</span>
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4 text-muted" aria-hidden="true" />
                  <span>{heroData.secondaryCta}</span>
                  <Copy className="ml-0.5 h-3.5 w-3.5 text-subtle" aria-hidden="true" />
                </>
              )}
            </button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-subtle"
          >
            <span>{siteConfig.location}</span>
            <span aria-hidden="true" className="text-border-strong">
              ·
            </span>
            <a
              href={`mailto:${siteConfig.email}`}
              className="underline decoration-border-strong underline-offset-4 transition-colors hover:text-foreground"
            >
              Open mail app ({siteConfig.email})
            </a>
          </motion.p>

          {/* Compact Trust Pillars */}
          <motion.dl
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.34, ease: EASE }}
            className="mt-10 grid max-w-lg grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-3"
          >
            {heroData.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="text-[11px] font-medium text-subtle sm:text-xs">{metric.label}</dt>
                <dd className="mt-1 font-editorial text-2xl leading-tight tracking-tight text-foreground sm:text-[1.6rem]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Right Column: Interactive System Diagram with Scroll Parallax */}
        <motion.div
          style={{ y: diagramY, scale: diagramScale, opacity: diagramOpacity }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: EASE }}
          className="lg:col-span-5"
        >
          <div className="glass-panel relative overflow-hidden rounded-3xl p-5 sm:p-6">
            {/* Inner ambient accent edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 h-48 w-48 rounded-full blur-3xl"
              style={{ background: 'oklch(0.79 0.105 245 / 0.18)' }}
            />

            {/* Header Bar */}
            <div className="relative flex items-center justify-between border-b border-border pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                  {heroData.diagram.headerLabel}
                </p>
                <p className="mt-0.5 text-sm font-medium text-foreground">{siteConfig.name}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {heroData.diagram.headerStatus}
              </span>
            </div>

            {/* Connected Architecture Nodes */}
            <div className="relative mt-5 flex flex-col gap-3">
              {/* Vertical connector line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-7 bottom-7 left-[19px] w-px bg-gradient-to-b from-accent/60 via-border-strong to-accent/30"
              />

              {heroData.diagram.nodes.map((node, idx) => (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: 0.28 + idx * 0.1, ease: EASE }}
                  className="group relative flex items-start gap-3.5 rounded-2xl border border-border bg-background/55 p-3.5 transition-colors duration-200 hover:border-border-strong hover:bg-background/80"
                >
                  <span
                    aria-hidden="true"
                    className="relative z-10 mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent/35 bg-background font-mono text-[10px] font-semibold text-accent shadow-[0_0_0_4px_oklch(0.115_0.009_262/0.8)]"
                  >
                    {idx + 1}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                        {node.layer}
                      </span>
                      <span className="shrink-0 rounded-md border border-border bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-foreground">
                        {node.tag}
                      </span>
                    </div>
                    <h2 className="mt-1 text-sm font-medium text-foreground">{node.title}</h2>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">{node.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer Telemetry Strip */}
            <div className="relative mt-5 grid grid-cols-3 gap-2 border-t border-border pt-4">
              {heroData.diagram.telemetry.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-border/80 bg-white/[0.025] px-3 py-2 text-center"
                >
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-subtle">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block font-mono text-xs font-medium text-foreground tabular-nums">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
