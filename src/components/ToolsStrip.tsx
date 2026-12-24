import { motion } from 'framer-motion'
import { toolsData } from '@/data/portfolioData'

const EASE = [0.22, 1, 0.36, 1] as const

export function ToolsStrip() {
  return (
    <section aria-labelledby="tools-heading" className="relative z-10 px-4 py-14 sm:px-6 md:py-16">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.48, ease: EASE }}
          className="glass-panel rounded-3xl px-6 py-7 sm:px-8 sm:py-8"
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

          <ul
            className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5"
            aria-label="Core technologies and tools"
          >
            {toolsData.items.map((tool) => (
              <li
                key={tool.name}
                className="group rounded-xl border border-border/80 bg-white/[0.02] px-3.5 py-3 transition-colors duration-200 hover:border-border-strong hover:bg-white/[0.045]"
              >
                <span className="block text-sm font-medium text-foreground/95">{tool.name}</span>
                <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-wider text-subtle transition-colors group-hover:text-accent/90">
                  {tool.category}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
