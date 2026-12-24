import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react'
import { servicesData } from '@/data/portfolioData'

const EASE = [0.22, 1, 0.36, 1] as const

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative z-10 scroll-mt-24 px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.52, ease: EASE }}
          className="max-w-2xl"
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
          <p className="mt-4 text-base leading-relaxed text-muted">{servicesData.subtitle}</p>
        </motion.div>

        {/* Service Cards */}
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {servicesData.items.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
              className="glass-panel glass-interactive flex h-full flex-col rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="font-mono text-xs font-medium tracking-wider text-accent tabular-nums">
                  {service.index}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-subtle">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {service.turnaround}
                </span>
              </div>

              <h3 className="font-editorial mt-5 text-[1.75rem] leading-tight text-foreground">
                {service.title}
              </h3>

              {/* Pain Point → Fix → Outcome */}
              <div className="mt-5 flex flex-1 flex-col gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                    The bottleneck
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{service.painPoint}</p>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                    The fix
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/92">{service.fix}</p>
                </div>

                <div className="mt-auto rounded-2xl border border-border bg-white/[0.03] p-3.5">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-success">
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    After launch
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-foreground/90">
                    {service.outcome}
                  </p>
                </div>
              </div>

              {/* Deliverables */}
              <ul className="mt-5 flex flex-col gap-1.5 border-t border-border pt-4">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-muted">
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-accent/80"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
