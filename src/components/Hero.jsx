import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { personalData } from '../data/personalData';

export default function Hero({ onDownloadResume }) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalData.animatedRoles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden"
    >
      {/* Ambient Radial Lighting */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 right-0 h-[420px] w-[420px] rounded-full bg-violet-600/14 blur-[135px]"
        aria-hidden="true"
      />

      <div className="relative z-20 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Availability Indicator */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{personalData.availability}</span>
            <span className="text-slate-600">•</span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <MapPin className="h-3 w-3 text-sky-400" />
              Hyderabad, India
            </span>
          </div>

          <p className="mb-3 font-mono text-sm font-medium tracking-wide text-sky-400 sm:text-base">
            {personalData.greeting}
          </p>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Building Digital Experiences That{' '}
            <span className="text-gradient-brand">Make an Impact.</span>
          </h1>

          {/* Animated Role Line */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-lg font-medium text-slate-300 sm:text-xl">
            <span className="font-mono text-xs uppercase tracking-widest text-slate-500">
              Role //
            </span>
            <div className="relative h-8 min-w-[230px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={personalData.animatedRoles[roleIndex]}
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -18, opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="inline-flex items-center gap-2 font-display font-semibold text-cyan-300"
                >
                  <Sparkles className="h-4 w-4 text-violet-400" />
                  {personalData.animatedRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-[17px]">
            {personalData.heroIntro}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_35px_-8px_rgba(59,130,246,0.55)] transition-all hover:brightness-110 active:scale-[0.98] cursor-pointer"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex items-center gap-2.5 rounded-xl border border-slate-700/80 bg-slate-900/75 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all hover:border-sky-400/50 hover:bg-slate-800/80 active:scale-[0.98] cursor-pointer"
            >
              <Download className="h-4 w-4 text-sky-400" />
              <span>Download Resume</span>
            </button>
          </div>

          {/* Social Row */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-500">
              Connect
            </span>
            <div className="h-px w-8 bg-slate-800" />
            <div className="flex items-center gap-2.5">
              <a
                href={personalData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-all hover:border-sky-400/50 hover:text-sky-300 hover:-translate-y-0.5"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-all hover:border-violet-400/50 hover:text-violet-300 hover:-translate-y-0.5"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${personalData.email}`}
                aria-label="Send Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-all hover:border-cyan-400/50 hover:text-cyan-300 hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column — Replaceable Portrait Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[390px] lg:col-span-5 lg:max-w-none"
        >
          <div className="relative mx-auto flex items-center justify-center">
            {/* Subtle rotating halo */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute -inset-3 rounded-[2.2rem] bg-gradient-to-tr from-cyan-500/25 via-blue-500/10 to-violet-500/30 blur-xl"
              aria-hidden="true"
            />

            {/* Gradient Border Frame */}
            <div className="relative w-full max-w-[370px] rounded-[2rem] bg-gradient-to-br from-cyan-400/50 via-blue-500/30 to-violet-500/50 p-[1.5px] shadow-[0_25px_70px_-15px_rgba(37,99,235,0.35)]">
              <div className="relative overflow-hidden rounded-[calc(2rem-1.5px)] bg-[#080d18]">
                {/* Studio top lighting accent */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-sky-400/15 to-transparent"
                  aria-hidden="true"
                />

                <div className="aspect-[4/4.6] w-full overflow-hidden">
                  <img
                    src={personalData.profileImage}
                    alt={`${personalData.name} — Full Stack Developer`}
                    width="370"
                    height="425"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>

                {/* Bottom glass caption bar */}
                <div className="absolute inset-x-3 bottom-3 z-20 rounded-2xl border border-white/10 bg-[#070b14]/85 px-4 py-3 backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {personalData.name}
                      </p>
                      <p className="font-mono text-[11px] text-sky-300/90">
                        B.Tech ECE &apos;26 • CGPA 8.0/10
                      </p>
                    </div>
                    <span className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 font-mono text-[10px] font-medium text-cyan-300">
                      FULL STACK
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Tech Labels (desktop / tablet) */}
            {personalData.heroFloatingTech.map((tech, idx) => {
              const positions = [
                'sm:-left-2 md:-left-6 top-10',
                'sm:-right-2 md:-right-6 top-16',
                'sm:-left-2 md:-left-7 bottom-24',
                'sm:-right-2 md:-right-5 bottom-28',
              ];
              return (
                <motion.div
                  key={tech.label}
                  animate={{ y: [0, idx % 2 === 0 ? -6 : 6, 0] }}
                  transition={{
                    duration: 3.4 + idx * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className={`hidden sm:flex absolute ${positions[idx]} z-30 items-center gap-2 rounded-xl border border-slate-700/70 bg-[#0b1120]/90 px-3 py-1.5 text-xs font-medium text-slate-200 shadow-lg backdrop-blur-md`}
                >
                  <span className={`h-2 w-2 rounded-full bg-gradient-to-r ${tech.accent}`} />
                  <span className="font-mono">{tech.label}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
