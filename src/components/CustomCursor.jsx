import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [isPointer, setIsPointer] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target;
      if (target instanceof Element) {
        setIsPointer(Boolean(target.closest('a, button, input, textarea, [role="button"]')));
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Ambient cursor spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(56, 189, 248, 0.055), transparent 70%)`,
        }}
        aria-hidden="true"
      />
      {/* Precision subtle ring */}
      <div
        className="pointer-events-none fixed top-0 left-0 z-50 hidden lg:block transition-transform duration-150 ease-out"
        style={{
          transform: `translate3d(${pos.x - (isPointer ? 18 : 11)}px, ${pos.y - (isPointer ? 18 : 11)}px, 0)`,
        }}
        aria-hidden="true"
      >
        <div
          className={`rounded-full border transition-all duration-200 ${
            isPointer
              ? 'h-9 w-9 border-cyan-400/60 bg-cyan-400/5'
              : 'h-5 w-5 border-slate-400/30'
          }`}
        />
      </div>
    </>
  );
}
