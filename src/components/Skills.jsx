import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  CloudCog,
  Code2,
  Cpu,
  Database,
  MonitorSmartphone,
  Server,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../data/skillsData';

const iconMap = {
  Code2,
  MonitorSmartphone,
  Server,
  Database,
  BrainCircuit,
  BarChart3,
  Wrench,
  CloudCog,
  Cpu,
};

const accentBorder = {
  cyan: 'hover:border-cyan-400/40',
  blue: 'hover:border-blue-400/40',
  violet: 'hover:border-violet-400/40',
};

const accentBadge = {
  cyan: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
  blue: 'border-blue-500/30 bg-blue-500/10 text-blue-300',
  violet: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
};

const tierStyle = {
  'Hands-On': 'border-sky-500/25 bg-sky-500/10 text-slate-100',
  Core: 'border-blue-500/25 bg-blue-500/10 text-slate-100',
  'Project Applied': 'border-cyan-500/25 bg-cyan-500/10 text-cyan-100',
  Foundational: 'border-slate-700/80 bg-slate-800/60 text-slate-300',
  Exposure: 'border-violet-500/25 bg-violet-500/10 text-violet-200',
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-sky-400">
              02 // Technical Stack
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Engineered Across the <span className="text-gradient-brand">Full Stack.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Organized by domain with clear distinction between daily hands-on technologies,
              project-applied ML/IoT stacks, and enterprise exposure.
            </p>
          </div>

          {/* Proficiency Legend */}
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-sky-300">
              Hands-On / Core
            </span>
            <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-cyan-300">
              Project Applied
            </span>
            <span className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-violet-300">
              Additional Exposure
            </span>
          </div>
        </motion.div>

        {/* Interactive Filter Bar */}
        <div className="mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-sky-500 to-violet-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                : 'border border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            All Categories ({skillCategories.length})
          </button>

          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-sky-500 to-violet-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                  : 'border border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skills Bento Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = iconMap[category.iconName] || Code2;
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className={`glass-panel glass-panel-hover rounded-2xl p-6 ${accentBorder[category.accent]}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/90 text-sky-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {category.title}
                      </h3>
                      <span
                        className={`mt-1 inline-block rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${accentBadge[category.accent]}`}
                      >
                        {category.proficiencyLabel}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-400">
                  {category.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={`${category.id}-${skill.name}`}
                      title={`${skill.name} — ${skill.tier}`}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-transform duration-200 hover:-translate-y-0.5 ${
                        tierStyle[skill.tier] || tierStyle['Hands-On']
                      }`}
                    >
                      <span>{skill.name}</span>
                      {skill.tier === 'Exposure' && (
                        <span className="font-mono text-[9px] uppercase tracking-wider text-violet-300/80">
                          • Exp
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
