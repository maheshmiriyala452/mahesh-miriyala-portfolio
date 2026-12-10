import { Github, Linkedin, Mail } from 'lucide-react';
import { personalData } from '../data/personalData';
import { navItems } from './Navbar';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-800/80 bg-[#04060b] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
              MAHESH MIRIYALA — FULL STACK DEVELOPER
            </p>
            <p className="mt-2 font-display text-lg font-medium text-white">
              &ldquo;{personalData.brandTagline}&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-medium text-slate-400 transition-colors hover:text-sky-300"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-slate-800/70 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-slate-500">
            © {currentYear} {personalData.name}. Engineered with React, Tailwind CSS &amp; Framer
            Motion.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-400 hover:border-sky-400/50 hover:text-sky-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-400 hover:border-violet-400/50 hover:text-violet-300"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personalData.email}`}
              aria-label="Email"
              className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-400 hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
