import { motion } from 'framer-motion';
import { Award, BadgeCheck, Calendar, ExternalLink } from 'lucide-react';
import { certificationsData } from '../data/credentialsData';

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-sky-400">
            06 // Verified Credentials
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Certifications &amp; <span className="text-gradient-brand">Foundational Study.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Recognized coursework and industry simulations strengthening computer science, Python,
            networking, and data analytics fundamentals.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-300">
                    <BadgeCheck className="h-5 w-5" />
                  </div>
                  <span className="rounded-md border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 font-mono text-[10px] text-slate-300">
                    {cert.badge}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-white">
                  {cert.title}
                </h3>
                <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-sky-300">
                  <Award className="h-4 w-4 text-violet-400" />
                  {cert.issuer}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                  <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                  {cert.date}
                </span>

                {cert.verificationUrl ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-sky-300 hover:underline"
                  >
                    Verify <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <span
                    title="Certificate URL editable in src/data/credentialsData.js"
                    className="font-mono text-[10px] text-slate-500"
                  >
                    URL Editable
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
