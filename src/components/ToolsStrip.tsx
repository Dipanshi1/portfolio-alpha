import { motion } from 'framer-motion'
import { toolsData } from '@/data/portfolioData'
import { SILK_EASE, SILK_VIEWPORT } from '@/lib/motion'

export function ToolsStrip() {
  return (
    <section aria-labelledby="tools-heading" className="relative z-10 px-4 py-14 sm:px-6 md:py-16">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SILK_VIEWPORT}
          transition={{ duration: 0.64, ease: SILK_EASE }}
          className="glass-panel spotlight-card rounded-3xl px-6 py-7 sm:px-8 sm:py-8"
        >
          <div className="flex flex-col justify-between gap-2 border-b border-border pb-5 sm:flex-row sm:items-end">
            <div>
              <h2
                id="tools-heading"
                className="font-mono text-xs uppercase tracking-[0.16em] text-accent"
              >
                {toolsData.eyebrow}
              </h2>
              <p className="mt-1.5 text-sm text-muted">{toolsData.subtitle}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {toolsData.groups.map((group, index) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SILK_VIEWPORT}
                transition={{ duration: 0.56, delay: index * 0.06, ease: SILK_EASE }}
                className="spotlight-card rounded-2xl border border-border/80 bg-white/[0.02] p-4 transition-colors duration-300 hover:border-border-strong"
              >
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  {group.category}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${group.category} tools`}>
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-border/80 bg-background/60 px-2.5 py-1 text-xs font-medium text-foreground/92"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
