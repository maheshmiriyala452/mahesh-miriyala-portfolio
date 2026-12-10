import { motion } from 'framer-motion';
import { CheckCircle2, Trophy, Users } from 'lucide-react';
import { achievementsData } from '../data/credentialsData';

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-sky-400">
            07 // Leadership &amp; Recognition
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Achievements &amp; <span className="text-gradient-brand">Campus Impact.</span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          {achievementsData.map((ach) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-9"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8 space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/35 bg-amber-500/10 text-amber-300">
                      <Trophy className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-amber-300/90">
                        Departmental Recognition
                      </span>
                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                        {ach.title}
                      </h3>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {ach.points.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
                    <div className="flex items-center gap-2 text-sky-300">
                      <Users className="h-4 w-4" />
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        Cohort Scope
                      </span>
                    </div>
                    <p className="mt-2 font-display text-2xl font-bold text-gradient-brand">
                      {ach.metric}
                    </p>
                    <p className="mt-1 text-xs text-slate-300">{ach.metricLabel}</p>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Operational Impact
                    </p>
                    <p className="mt-2 font-display text-2xl font-bold text-cyan-300">
                      {ach.secondaryMetric}
                    </p>
                    <p className="mt-1 text-xs text-slate-300">{ach.secondaryLabel}</p>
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
