import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Check } from 'lucide-react'
import { processData } from '@/data/portfolioData'

const EASE = [0.22, 1, 0.36, 1] as const

export function HowIWork() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 65%'],
  })

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative z-10 scroll-mt-24 px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Sticky Left Intro */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.52, ease: EASE }}
            className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              {processData.eyebrow}
            </p>
            <h2
              id="process-heading"
              className="font-editorial mt-3 text-[clamp(2.15rem,4.5vw,3.6rem)] leading-[1.04] text-foreground"
            >
              {processData.title}{' '}
              <em className="italic text-accent-strong">{processData.titleItalic}</em>
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
              {processData.subtitle}
            </p>
          </motion.div>

          {/* Right: 3 Stages with Scroll-Linked Progress Line */}
          <div ref={containerRef} className="relative lg:col-span-7">
            {/* Track Background Line */}
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-[19px] w-px bg-border sm:left-[23px]"
            />

            {/* Animated Progress Line */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY, transformOrigin: 'top center' }}
              className="absolute top-6 bottom-6 left-[19px] w-px bg-gradient-to-b from-accent via-accent-strong to-success sm:left-[23px]"
            />

            <ol className="flex flex-col gap-6">
              {processData.stages.map((stage, index) => (
                <motion.li
                  key={stage.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.48, delay: index * 0.08, ease: EASE }}
                  className="relative pl-12 sm:pl-16"
                >
                  {/* Step Node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-6 left-0 flex h-10 w-10 items-center justify-center rounded-2xl border border-border-strong bg-surface-solid font-mono text-xs font-semibold text-accent shadow-[0_0_0_6px_var(--background),inset_0_1px_0_oklch(1_0_0/0.14)] sm:h-12 sm:w-12"
                  >
                    {stage.step}
                  </span>

                  {/* Stage Card */}
                  <div className="glass-panel glass-interactive rounded-3xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-editorial text-[1.9rem] leading-none text-foreground">
                        {stage.title}
                      </h3>
                      <span className="rounded-full border border-border bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-muted">
                        {stage.duration}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted">{stage.summary}</p>

                    <ul className="mt-5 flex flex-col gap-2 border-t border-border pt-4">
                      {stage.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13px] text-foreground/90"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-subtle">
                      {stage.pricingHint}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
