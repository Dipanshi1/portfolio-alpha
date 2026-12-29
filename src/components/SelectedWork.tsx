import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Code2 } from 'lucide-react'
import { caseStudiesData, type CaseStudy } from '@/data/portfolioData'
import { SILK_EASE, SILK_VIEWPORT } from '@/lib/motion'

interface CaseStudyCardProps {
  study: CaseStudy
  index: number
  total: number
}

function CaseStudyCard({ study, index, total }: CaseStudyCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  })

  // Subtle depth compression once a later card starts overlapping
  const targetScale = 1 - (total - 1 - index) * 0.025
  const scale = useTransform(scrollYProgress, [0.45, 0.95], [1, targetScale])

  return (
    <div
      ref={cardRef}
      className="md:sticky"
      style={{
        top: `calc(5.5rem + ${index * 1.1}rem)`,
        zIndex: index + 1,
      }}
    >
      <motion.article
        style={{ scale, transformOrigin: 'top center' }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SILK_VIEWPORT}
        transition={{ duration: 0.68, ease: SILK_EASE }}
        className="glass-panel-solid spotlight-card relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10"
      >
        {/* Subtle per-project tinted rim glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-[96px]"
          style={{
            background: `oklch(0.75 0.11 ${study.accentHue} / 0.14)`,
          }}
        />

        {/* Header Row */}
        <div className="relative flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-border bg-white/[0.04] font-mono text-xs font-medium text-accent tabular-nums">
              {study.index}
            </span>
            <div>
              <h3 className="text-base font-medium text-foreground">{study.client}</h3>
              <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                {study.industry}
              </p>
            </div>
          </div>

          {(study.liveUrl || study.repoUrl) && (
            <div className="flex flex-wrap items-center gap-2">
              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-pill glass-interactive inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-medium text-foreground"
                  aria-label={`Open live demo for ${study.client}`}
                >
                  <span>Live demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                </a>
              )}
              {study.repoUrl && (
                <a
                  href={study.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-pill glass-interactive inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-medium text-muted hover:text-foreground"
                  aria-label={`View source code repository for ${study.client}`}
                >
                  <Code2 className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
                  <span>Source code</span>
                </a>
              )}
            </div>
          )}
        </div>

        {/* Main Content Grid */}
        <div className="relative mt-7 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Narrative strictly Problem → What I built → Result */}
          <div className="lg:col-span-7">
            <p className="font-editorial text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.12] text-foreground">
              {study.title}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{study.summary}</p>

            <dl className="mt-7 grid gap-5 sm:grid-cols-1">
              <div className="border-l-2 border-border-strong pl-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                  Problem
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-muted">{study.problem}</dd>
              </div>

              <div className="border-l-2 border-accent/60 pl-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  What I built
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-foreground/92">{study.built}</dd>
              </div>

              <div className="border-l-2 border-success/65 pl-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-success">
                  Result
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-foreground">{study.result}</dd>
              </div>
            </dl>
          </div>

          {/* Right: Project Highlights & Stack */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            {/* Key Technical Highlights */}
            <div className="spotlight-card rounded-2xl border border-border bg-background/70 p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                Project highlights
              </p>
              <dl className="mt-4 flex flex-col gap-4">
                {study.highlights.map((highlight) => (
                  <div
                    key={highlight.label}
                    className="border-b border-border/70 pb-3 last:border-b-0 last:pb-0"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                      {highlight.label}
                    </dt>
                    <dd className="mt-1 text-sm leading-snug text-foreground">{highlight.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Stack Tags */}
            <ul
              className="flex flex-wrap gap-2"
              aria-label={`Technologies used for ${study.client}`}
            >
              {study.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-border bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.article>
    </div>
  )
}

export function SelectedWork() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative z-10 scroll-mt-24 px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SILK_VIEWPORT}
          transition={{ duration: 0.64, ease: SILK_EASE }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              {caseStudiesData.eyebrow}
            </p>
            <h2
              id="work-heading"
              className="font-editorial mt-3 text-[clamp(2.15rem,4.5vw,3.6rem)] leading-[1.04] text-foreground"
            >
              {caseStudiesData.title}{' '}
              <em className="italic text-accent-strong">{caseStudiesData.titleItalic}</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">{caseStudiesData.subtitle}</p>
        </motion.div>

        {/* Sticky Stacked Cards */}
        <div className="mt-14 flex flex-col gap-7 md:gap-10">
          {caseStudiesData.items.map((study, index) => (
            <CaseStudyCard
              key={study.id}
              study={study}
              index={index}
              total={caseStudiesData.items.length}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
