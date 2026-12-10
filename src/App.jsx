import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileWarning, X } from 'lucide-react';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Navbar, { navItems } from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import GithubShowcase from './components/GithubShowcase';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import { handleResumeDownload } from './utils/resumeDownload';
import { personalData } from './data/personalData';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [resumeNoticeOpen, setResumeNoticeOpen] = useState(false);

  // Brief intro loading screen
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => setLoading(false), reducedMotion ? 150 : 850);
    return () => clearTimeout(timer);
  }, []);

  // Active navigation section observer
  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const onDownloadResume = () => {
    handleResumeDownload(() => setResumeNoticeOpen(true));
  };

  useEffect(() => {
    if (!resumeNoticeOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setResumeNoticeOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [resumeNoticeOpen]);

  return (
    <div className="relative min-h-screen bg-[#05070c] text-slate-100">
      <LoadingScreen isVisible={loading} />
      <CustomCursor />

      {/* Subtle architectural background grid */}
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-architect-grid opacity-80"
        aria-hidden="true"
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-xl focus:bg-sky-500 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} onDownloadResume={onDownloadResume} />

      <main id="main-content" className="relative z-10">
        <Hero onDownloadResume={onDownloadResume} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <GithubShowcase />
        <Education />
        <Certifications />
        <Achievements />
        <Contact />
      </main>

      <Footer />
      <BackToTop />

      {/* Resume Notice Modal (when actual PDF has not yet been placed in public/resume/) */}
      <AnimatePresence>
        {resumeNoticeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setResumeNoticeOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl border border-slate-700 bg-[#090e1a] p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setResumeNoticeOpen(false)}
                aria-label="Close notice"
                className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3 text-amber-300">
                <FileWarning className="h-6 w-6 shrink-0" />
                <h3 className="font-display text-lg font-bold text-white">
                  Resume PDF Not Found Yet
                </h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                No fake resume was generated. To enable one-click PDF download, place your actual
                resume PDF at:
              </p>

              <div className="mt-3 rounded-xl border border-slate-800 bg-slate-950 p-3 font-mono text-xs text-cyan-300 break-all">
                public{personalData.resumeUrl}
              </div>

              <p className="mt-3 text-xs text-slate-400">
                Once placed there, the Download Resume button will download your PDF immediately.
              </p>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setResumeNoticeOpen(false)}
                  className="rounded-xl bg-slate-800 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-700 cursor-pointer"
                >
                  Got it
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
