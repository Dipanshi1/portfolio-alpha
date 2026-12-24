import { motion } from 'framer-motion'
import { Award, Briefcase, GraduationCap, Trophy, ArrowUpRight } from 'lucide-react'
import { backgroundData } from '@/data/portfolioData'

const EASE = [0.22, 1, 0.36, 1] as const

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
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.52, ease: EASE }}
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
          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="glass-panel rounded-3xl p-6 sm:p-7 lg:col-span-7"
          >
            <div className="flex items-center gap-2.5 border-b border-border pb-4">
              <Briefcase className="h-4 w-4 text-accent" aria-hidden="true" />
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-foreground">
                Experience
              </h3>
            </div>

            <ol className="mt-5 flex flex-col gap-5">
              {backgroundData.experience.map((item) => (
                <li
                  key={`${item.company}-${item.role}`}
                  className="border-b border-border/70 pb-5 last:border-b-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-medium text-foreground">{item.role}</h4>
                    <span className="font-mono text-[11px] text-subtle tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-accent/90">{item.company}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.impact}</p>
                </li>
              ))}
            </ol>
          </motion.div>

          {/* Right Stack: Education, Hackathons, Certificates */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Education */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
              className="glass-panel rounded-3xl p-6"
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
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{edu.detail}</p>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Hackathons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
              className="glass-panel rounded-3xl p-6"
            >
              <div className="flex items-center gap-2.5 border-b border-border pb-3.5">
                <Trophy className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-foreground">
                  Hackathons & Recognition
                </h3>
              </div>
              <ul className="mt-4 flex flex-col gap-4">
                {backgroundData.hackathons.map((hack) => (
                  <li
                    key={hack.title}
                    className="border-b border-border/70 pb-3.5 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-sm font-medium text-foreground">{hack.title}</h4>
                      <span className="font-mono text-[11px] text-subtle tabular-nums">
                        {hack.year}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-success">{hack.award}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{hack.summary}</p>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Certificates */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE }}
              className="glass-panel rounded-3xl p-6"
            >
              <div className="flex items-center gap-2.5 border-b border-border pb-3.5">
                <Award className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-foreground">
                  Certificates
                </h3>
              </div>
              <ul className="mt-4 flex flex-col gap-3">
                {backgroundData.certificates.map((cert) => (
                  <li key={cert.name}>
                    <a
                      href={cert.credentialUrl}
                      className="group flex items-start justify-between gap-3 rounded-xl border border-transparent p-2 -mx-2 transition-colors hover:border-border hover:bg-white/[0.03]"
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground transition-colors group-hover:text-accent-strong">
                          {cert.name}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-subtle">
                          {cert.issuer} · {cert.year}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </a>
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
