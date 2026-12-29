import { motion } from 'framer-motion'
import { ArrowUpRight, Award, BadgeCheck, Briefcase, GraduationCap } from 'lucide-react'
import { backgroundData } from '@/data/portfolioData'
import { SILK_EASE, SILK_VIEWPORT } from '@/lib/motion'

export function Background() {
  return (
    <section
      id="background"
      aria-labelledby="background-heading"
      className="relative z-10 scroll-mt-24 px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SILK_VIEWPORT}
          transition={{ duration: 0.64, ease: SILK_EASE }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
            {backgroundData.eyebrow}
          </p>
          <h2
            id="background-heading"
            className="font-editorial mt-3 text-[clamp(2.15rem,4.5vw,3.6rem)] leading-[1.04] text-foreground"
          >
            {backgroundData.title}{' '}
            <em className="italic text-accent-strong">{backgroundData.titleItalic}</em>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">{backgroundData.subtitle}</p>
        </motion.div>

        {/* Compact Asymmetric Grid */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Left Stack: Leadership & Experience + Training */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            {/* Leadership & Project Experience */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SILK_VIEWPORT}
              transition={{ duration: 0.64, ease: SILK_EASE }}
              className="glass-panel glass-interactive spotlight-card rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-center gap-2.5 border-b border-border pb-4">
                <Briefcase className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-foreground">
                  Leadership & Experience
                </h3>
              </div>

              <ol className="mt-5 flex flex-col gap-5">
                {backgroundData.experience.map((item) => (
                  <li
                    key={`${item.organization}-${item.role}`}
                    className="border-b border-border/70 pb-5 last:border-b-0 last:pb-0"
                  >
                    <h4 className="text-base font-medium text-foreground">{item.role}</h4>
                    <p className="mt-0.5 text-xs font-medium text-accent/90">{item.organization}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.impact}</p>
                  </li>
                ))}
              </ol>
            </motion.div>

            {/* Training & Foundations */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SILK_VIEWPORT}
              transition={{ duration: 0.62, delay: 0.08, ease: SILK_EASE }}
              className="glass-panel glass-interactive spotlight-card rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-center gap-2.5 border-b border-border pb-4">
                <Award className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-foreground">
                  Training & Foundations
                </h3>
              </div>
              <ul className="mt-5 flex flex-col gap-4">
                {backgroundData.training.map((item) => (
                  <li
                    key={`${item.issuer}-${item.name}`}
                    className="border-b border-border/70 pb-4 last:border-b-0 last:pb-0"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-base font-medium text-foreground">{item.name}</h4>
                      {item.period && (
                        <span className="font-mono text-[11px] text-subtle tabular-nums">
                          {item.period}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-success">{item.issuer}</p>
                    {item.program && (
                      <p className="mt-2 text-sm font-medium text-foreground/92">{item.program}</p>
                    )}
                    <p className="mt-1 text-sm leading-relaxed text-muted">{item.detail}</p>
                    {(item.issued || item.certificateId) && (
                      <p className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-subtle">
                        {item.issued && <span>Issued {item.issued}</span>}
                        {item.issued && item.certificateId && (
                          <span aria-hidden="true" className="text-border-strong">
                            ·
                          </span>
                        )}
                        {item.certificateId && <span>ID: {item.certificateId}</span>}
                      </p>
                    )}
                    {item.certificateUrl && (
                      <div className="mt-3">
                        <a
                          href={item.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-pill glass-interactive inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-medium text-foreground/85 hover:text-foreground"
                          aria-label={`Certificate for ${item.issuer} ${item.name}`}
                        >
                          <span>Certificate</span>
                          <ArrowUpRight className="h-3 w-3 text-accent" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Right Stack: Education + Certifications & Badges */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Education */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SILK_VIEWPORT}
              transition={{ duration: 0.62, delay: 0.08, ease: SILK_EASE }}
              className="glass-panel glass-interactive spotlight-card rounded-3xl p-6"
            >
              <div className="flex items-center gap-2.5 border-b border-border pb-3.5">
                <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-foreground">
                  Education
                </h3>
              </div>
              <ul className="mt-4 flex flex-col gap-3">
                {backgroundData.education.map((edu) => (
                  <li key={edu.institution}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-sm font-medium text-foreground">{edu.degree}</h4>
                      <span className="font-mono text-[11px] text-subtle tabular-nums">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-accent/90">{edu.institution}</p>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Certifications & Badges */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SILK_VIEWPORT}
              transition={{ duration: 0.62, delay: 0.14, ease: SILK_EASE }}
              className="glass-panel glass-interactive spotlight-card rounded-3xl p-6"
            >
              <div className="flex items-center gap-2.5 border-b border-border pb-3.5">
                <BadgeCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-foreground">
                  Certifications & Badges
                </h3>
              </div>
              <ul className="mt-4 flex flex-col gap-4">
                {backgroundData.certifications.map((cert) => (
                  <li
                    key={`${cert.issuer}-${cert.name}`}
                    className="border-b border-border/70 pb-4 last:border-b-0 last:pb-0"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                      <h4 className="text-sm font-medium text-foreground">{cert.name}</h4>
                      {cert.type && (
                        <span className="rounded-full border border-border bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-subtle">
                          {cert.type}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-success">{cert.issuer}</p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {cert.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-pill glass-interactive inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-medium text-foreground/85 hover:text-foreground"
                          aria-label={`${link.label} for ${cert.name}`}
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-3 w-3 text-accent" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
