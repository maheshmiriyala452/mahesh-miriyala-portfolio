import { motion } from 'framer-motion';
import { Award, Calendar, CheckCircle2, GraduationCap } from 'lucide-react';
import { educationData } from '../data/credentialsData';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-sky-400">
            05 // Academic Foundation
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Education &amp; <span className="text-gradient-brand">Engineering Roots.</span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          {educationData.map((edu) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-10"
            >
              {/* Subtle academic / circuit decorative visual */}
              <svg
                viewBox="0 0 320 220"
                className="pointer-events-none absolute -right-8 -bottom-6 h-56 w-80 opacity-20"
                aria-hidden="true"
              >
                <path
                  d="M20 180 H110 L145 145 H230 M60 120 H155 L190 85 H290 M100 50 H210 L240 20"
                  fill="none"
                  stroke="url(#eduCircuit)"
                  strokeWidth="2"
                />
                <circle cx="110" cy="180" r="4" fill="#38bdf8" />
                <circle cx="230" cy="145" r="4" fill="#8b5cf6" />
                <circle cx="290" cy="85" r="4" fill="#38bdf8" />
                <circle cx="240" cy="20" r="4" fill="#a78bfa" />
                <defs>
                  <linearGradient id="eduCircuit" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-300">
                      <GraduationCap className="h-6 w-6" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1 font-mono text-xs text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
                    {edu.institution}
                  </h3>
                  <p className="mt-2 font-display text-lg font-medium text-sky-300">
                    {edu.degree} — {edu.branch}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {edu.highlights.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CGPA Showcase Tile */}
                <div className="lg:col-span-4">
                  <div className="rounded-2xl border border-sky-400/25 bg-gradient-to-br from-sky-500/10 via-slate-900/80 to-violet-500/10 p-6 text-center shadow-inner">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-sky-400/30 bg-sky-500/15 text-sky-300">
                      <Award className="h-6 w-6" />
                    </div>
                    <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
                      Academic Performance
                    </p>
                    <p className="mt-2 font-display text-4xl font-bold text-gradient-brand">
                      {edu.cgpa}
                    </p>
                    <p className="mt-1 font-mono text-xs text-slate-300">
                      Cumulative Grade Point Average
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
