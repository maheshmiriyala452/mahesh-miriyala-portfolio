import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin, TrendingUp } from 'lucide-react';
import { experienceData } from '../data/experienceData';

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-14 max-w-3xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-sky-400">
            03 // Experience &amp; Training
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Practical Engineering <span className="text-gradient-brand">Trajectory.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Hands-on industry internship experience and intensive full-stack engineering training
            focused on measurable frontend speed, clean code, and backend fundamentals.
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative space-y-8 pl-6 sm:pl-10 before:absolute before:top-2 before:bottom-2 before:left-[11px] sm:before:left-[19px] before:w-[2px] before:bg-gradient-to-b before:from-cyan-400/70 before:via-blue-500/40 before:to-violet-500/20">
          {experienceData.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline node */}
              <span
                className="absolute -left-[25px] sm:-left-[33px] top-6 flex h-6 w-6 items-center justify-center rounded-full border border-sky-400/60 bg-[#05070c] shadow-[0_0_16px_rgba(56,189,248,0.45)]"
                aria-hidden="true"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
              </span>

              <div className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-6 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-300">
                        <Briefcase className="h-3 w-3" />
                        {item.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-slate-300">
                        <MapPin className="h-3 w-3 text-violet-400" />
                        {item.location}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="mt-1 font-display text-base font-medium text-gradient-brand">
                      {item.company}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1.5 lg:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/70 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                      {item.period}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      Duration: {item.duration}
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                  {item.summary}
                </p>

                <div className="mt-6 grid gap-6 lg:grid-cols-12">
                  {/* Responsibilities */}
                  <div className="lg:col-span-8">
                    <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Key Contributions &amp; Focus Areas
                    </h4>
                    <ul className="space-y-2.5">
                      {item.responsibilities.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Verified Outcomes */}
                  <div className="lg:col-span-4 space-y-3">
                    <h4 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                      <TrendingUp className="h-3.5 w-3.5 text-violet-400" />
                      Verified Outcomes
                    </h4>
                    <div className="grid gap-2.5">
                      {item.outcomes.map((out, oIdx) => (
                        <div
                          key={oIdx}
                          className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5"
                        >
                          <p className="font-display text-lg font-bold text-gradient-brand">
                            {out.metric}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-300">{out.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tech tags */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800/70 pt-5">
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-700/70 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
