import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Eye,
  Github,
  Layers,
  X,
} from 'lucide-react';
import { projectsData } from '../data/projectsData';
import ProjectThumbnail from './ProjectThumbnail';

const categories = [
  'All',
  'AI / Full Stack',
  'Frontend / Web App',
  'IoT & Machine Learning',
  'Data Analytics / SQL',
  'Personal Mobile Project',
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-10 max-w-3xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-sky-400">
            04 // Featured Work
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Projects Built With <span className="text-gradient-brand">Purpose &amp; Precision.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            From NLP candidate evaluation engines and IoT cardiac prediction pipelines to full-stack
            React dashboards and relational SQL analytics.
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-sky-500 to-violet-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                  : 'border border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className={`glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-2xl ${
                idx === 0 && activeCategory === 'All' ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              {/* Thumbnail */}
              <div className="relative overflow-hidden border-b border-slate-800/80">
                <div className="transition-transform duration-500 group-hover:scale-[1.03]">
                  <ProjectThumbnail project={project} />
                </div>
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="rounded-lg border border-slate-700/80 bg-[#05070c]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-sky-300 backdrop-blur-md">
                    {project.category}
                  </span>
                  {project.isOptionalShowcase && (
                    <span className="rounded-lg border border-violet-500/40 bg-[#05070c]/85 px-2.5 py-1 font-mono text-[10px] text-violet-300 backdrop-blur-md">
                      Project Showcase
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-400">{project.subtitle}</p>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                {/* Metrics Row */}
                {project.results?.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {project.results.map((res, rIdx) => (
                      <div
                        key={rIdx}
                        className="rounded-xl border border-slate-800/90 bg-slate-900/60 px-3 py-2"
                      >
                        <p className="font-display text-sm font-bold text-cyan-300">
                          {res.metric}
                        </p>
                        <p className="text-[11px] leading-tight text-slate-400">{res.label}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tech Stack */}
                <div className="mt-5 mb-6 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-slate-900/80 px-2 py-1 font-mono text-[10px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions Footer */}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/70 pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500/20 to-violet-500/20 border border-sky-400/35 px-4 py-2 text-xs font-semibold text-sky-200 transition-all hover:border-sky-400/70 hover:text-white cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>View Project</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-200 hover:border-sky-400/50 hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <span
                        title="Repository link is configurable in src/data/projectsData.js"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2 font-mono text-[11px] text-slate-500"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Repo Editable</span>
                      </span>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <span
                        title="Live demo link is configurable in src/data/projectsData.js"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2 font-mono text-[11px] text-slate-500"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                        <span>Demo Editable</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Detailed Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-700/80 bg-[#090e1a] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900/90 text-slate-300 hover:border-slate-500 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <ProjectThumbnail project={selectedProject} />

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 font-mono text-xs text-sky-300">
                      {selectedProject.category}
                    </span>
                    {selectedProject.showcaseNote && (
                      <span className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 font-mono text-xs text-violet-300">
                        {selectedProject.showcaseNote}
                      </span>
                    )}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-slate-400">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                  {selectedProject.longDescription}
                </p>

                {/* Features */}
                <div>
                  <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <Layers className="h-4 w-4 text-sky-400" />
                    Core Capabilities &amp; Architecture
                  </h4>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {selectedProject.features.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-2 rounded-xl border border-slate-800/80 bg-slate-900/50 p-3 text-xs text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div>
                  <h4 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1 font-mono text-xs text-sky-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
                  <div className="flex flex-wrap gap-3">
                    {selectedProject.githubUrl ? (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-700"
                      >
                        <Github className="h-4 w-4" />
                        <span>Source on GitHub</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 font-mono text-xs text-slate-400">
                        <Github className="h-4 w-4" />
                        GitHub URL editable in projectsData.js
                      </span>
                    )}

                    {selectedProject.liveUrl ? (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>Open Live Demo</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 font-mono text-xs text-slate-400">
                        <ExternalLink className="h-4 w-4" />
                        Live Demo URL editable in projectsData.js
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
