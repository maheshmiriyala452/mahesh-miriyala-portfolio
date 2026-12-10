import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Database,
  Layers,
  LayoutGrid,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { personalData } from '../data/personalData';

const iconMap = {
  Layers,
  BrainCircuit,
  LayoutGrid,
  Database,
  Terminal,
  Sparkles,
};

export default function About() {
  const { about, objective } = personalData;

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-14 max-w-3xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-sky-400">
            01 // About Me
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {about.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            {objective}
          </p>
        </motion.div>

        {/* Split Layout */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative + Verified Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-7 space-y-4">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm leading-relaxed text-slate-300 sm:text-[15px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Verified Stats Grid */}
            <div className="grid grid-cols-2 gap-3.5">
              {about.verifiedStats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="glass-panel glass-panel-hover rounded-2xl p-4 sm:p-5"
                >
                  <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                    <span className="text-gradient-brand">{stat.value}</span>
                    <span className="text-lg text-slate-400">{stat.suffix}</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-slate-200">{stat.label}</p>
                  <p className="mt-1 text-[11px] leading-snug text-slate-400">{stat.detail}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Engineering Highlights Bento */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {about.highlights.map((item, idx) => {
              const Icon = iconMap[item.iconName] || Layers;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="glass-panel glass-panel-hover group rounded-2xl p-6"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sky-500/25 bg-gradient-to-br from-sky-500/15 to-violet-500/15 text-sky-300 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
