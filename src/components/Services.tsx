import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { servicesData } from '@/data/portfolioData'
import { SILK_EASE, SILK_VIEWPORT } from '@/lib/motion'

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative z-10 scroll-mt-24 px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.85fr_1.4fr] lg:gap-16">
          {/* Left Column: Sticky Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SILK_VIEWPORT}
            transition={{ duration: 0.64, ease: SILK_EASE }}
            className="lg:sticky lg:top-28"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              {servicesData.eyebrow}
            </p>
            <h2
              id="services-heading"
              className="font-editorial mt-3 text-[clamp(2.15rem,4.5vw,3.6rem)] leading-[1.04] text-foreground"
            >
              {servicesData.title}{' '}
              <em className="italic text-accent-strong">{servicesData.titleItalic}</em>
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
              {servicesData.subtitle}
            </p>
          </motion.div>

          {/* Right Column: Scrolling Service Cards */}
          <div className="flex flex-col gap-6">
            {servicesData.items.map((service, index) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SILK_VIEWPORT}
                transition={{
                  duration: 0.62,
                  delay: Math.min(index * 0.06, 0.18),
                  ease: SILK_EASE,
                }}
                className="glass-panel glass-interactive spotlight-card rounded-3xl p-6 sm:p-7"
              >
                {/* Top Metadata Row */}
                <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                  <span className="font-mono text-xs font-medium tracking-wider text-accent tabular-nums">
                    {service.index}
                  </span>
                  <span className="rounded-full border border-border bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-muted">
                    {service.tag}
                  </span>
                </div>

                {/* Problem-First Headline */}
                <h3 className="font-editorial mt-5 text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.14] tracking-[-0.015em] text-foreground">
                  {service.painPoint.replace(/\.$/, '')}
                </h3>

                {/* What I build */}
                <div className="mt-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-subtle">
                    What I build
                  </p>
                  <p className="mt-2 text-sm font-medium text-foreground/95">{service.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{service.fix}</p>

                  <ul className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-[13px] text-foreground/90"
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 text-accent/85"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* What changes tinted glass box */}
                <div className="mt-5 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 sm:p-5">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    What changes
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/95">
                    {service.outcome}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
