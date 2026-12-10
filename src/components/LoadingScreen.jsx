import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05070c]"
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-700/60 bg-slate-900/80 shadow-[0_0_40px_rgba(59,130,246,0.22)]"
            >
              <span className="font-display text-2xl font-bold tracking-tight text-gradient-brand">
                MM
              </span>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute -inset-[1px] rounded-2xl border border-transparent border-t-sky-400/70 border-r-violet-400/50"
              />
            </motion.div>

            <div className="flex flex-col items-center gap-2">
              <p className="font-mono text-xs tracking-[0.26em] text-slate-400 uppercase">
                Mahesh Miriyala // Full Stack
              </p>
              <div className="h-[2px] w-40 overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
