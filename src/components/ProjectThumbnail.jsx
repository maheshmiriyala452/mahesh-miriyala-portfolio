/**
 * Bespoke architectural product UI thumbnails for each project,
 * avoiding generic stock imagery while communicating domain context at a glance.
 */
export default function ProjectThumbnail({ project }) {
  const { id } = project;

  if (id === 'ai-resume-analyzer') {
    return (
      <div className="relative h-52 w-full overflow-hidden bg-gradient-to-br from-[#071426] via-[#0a1324] to-[#120e29] p-5">
        <div className="absolute inset-0 bg-architect-grid opacity-70" />
        <div className="relative z-10 flex h-full flex-col justify-between rounded-xl border border-cyan-400/20 bg-[#070d19]/90 p-4 shadow-inner">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
              NLP // ATS Compatibility Engine
            </span>
            <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300 border border-emerald-500/30">
              88% Match
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 my-2">
            <div className="col-span-2 space-y-2">
              <div className="h-2 w-4/5 rounded bg-slate-700/80" />
              <div className="h-2 w-full rounded bg-slate-800" />
              <div className="flex gap-1.5 pt-1">
                <span className="h-4 w-12 rounded bg-cyan-500/20 border border-cyan-400/30" />
                <span className="h-4 w-14 rounded bg-blue-500/20 border border-blue-400/30" />
                <span className="h-4 w-10 rounded bg-violet-500/20 border border-violet-400/30" />
              </div>
            </div>
            <div className="flex items-center justify-center">
              <svg viewBox="0 0 64 64" className="h-14 w-14">
                <circle
                  cx="32"
                  cy="32"
                  r="25"
                  fill="none"
                  stroke="rgba(148,163,184,0.18)"
                  strokeWidth="5"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="25"
                  fill="none"
                  stroke="url(#atsGrad)"
                  strokeWidth="5"
                  strokeDasharray="138 160"
                  strokeLinecap="round"
                  transform="rotate(-90 32 32)"
                />
                <defs>
                  <linearGradient id="atsGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
                <text
                  x="32"
                  y="36"
                  textAnchor="middle"
                  className="fill-white text-[12px] font-bold font-mono"
                >
                  88%
                </text>
              </svg>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-slate-800 pt-2 font-mono text-[10px] text-slate-400">
            <span>TF-IDF + Cosine Similarity</span>
            <span className="text-sky-300">&lt; 2s / doc</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'rythumitra-360') {
    return (
      <div className="relative h-52 w-full overflow-hidden bg-gradient-to-br from-[#071921] via-[#0a1426] to-[#0d192b] p-5">
        <div className="absolute inset-0 bg-architect-grid opacity-70" />
        <div className="relative z-10 flex h-full flex-col justify-between rounded-xl border border-blue-400/20 bg-[#080f1d]/90 p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-sky-300">
              RythuMitra 360 // Agri Dashboard
            </span>
            <span className="rounded-md bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] text-sky-300 border border-sky-500/30">
              REST CRUD
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-2">
            {[
              { label: 'Crops', bar: 'w-4/5 bg-emerald-400/70' },
              { label: 'Inventory', bar: 'w-3/5 bg-sky-400/70' },
              { label: 'Records', bar: 'w-full bg-blue-400/70' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-slate-800 bg-slate-900/80 p-2.5"
              >
                <div className="font-mono text-[9px] text-slate-400">{item.label}</div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-slate-800">
                  <div className={`h-1.5 rounded-full ${item.bar}`} />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-slate-800 pt-2 font-mono text-[10px] text-slate-400">
            <span>React.js • Bootstrap</span>
            <span className="text-emerald-300">JSON Server API</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'cardiac-risk-prediction') {
    return (
      <div className="relative h-52 w-full overflow-hidden bg-gradient-to-br from-[#130d24] via-[#0c1224] to-[#081726] p-5">
        <div className="absolute inset-0 bg-architect-grid opacity-70" />
        <div className="relative z-10 flex h-full flex-col justify-between rounded-xl border border-violet-400/25 bg-[#080c18]/90 p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-violet-300">
              ESP32 Telemetry // CatBoost ML
            </span>
            <div className="flex gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="h-2 w-2 rounded-full bg-rose-400" />
            </div>
          </div>
          <svg viewBox="0 0 240 56" className="my-1 w-full h-14">
            <path
              d="M0 32 L38 32 L48 32 L56 14 L64 46 L72 8 L82 42 L90 32 L135 32 L145 18 L153 44 L161 10 L170 40 L178 32 L240 32"
              fill="none"
              stroke="url(#ecgGrad)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <defs>
              <linearGradient id="ecgGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="50%" stopColor="#a78bfa" />
                <stop offset="100%" stopColor="#f43f5e" />
              </linearGradient>
            </defs>
          </svg>
          <div className="flex items-center justify-between border-t border-slate-800 pt-2 font-mono text-[10px] text-slate-400">
            <span>MAX30102 • DHT11</span>
            <span className="text-violet-300">Normal / Warning / Critical</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'ecommerce-sales-analytics') {
    return (
      <div className="relative h-52 w-full overflow-hidden bg-gradient-to-br from-[#071521] via-[#0a1322] to-[#0f172a] p-5">
        <div className="absolute inset-0 bg-architect-grid opacity-70" />
        <div className="relative z-10 flex h-full flex-col justify-between rounded-xl border border-cyan-400/20 bg-[#070c17]/90 p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
              MySQL // Sales &amp; Cohort Queries
            </span>
            <span className="font-mono text-[10px] text-slate-400">SELECT • JOIN</span>
          </div>
          <div className="flex items-end gap-2 h-16 px-2 pt-2">
            {[38, 56, 44, 72, 64, 88, 76, 94].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-600/70 to-cyan-400/80"
              />
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-slate-800 pt-2 font-mono text-[10px] text-slate-400">
            <span>Aggregations &amp; Subqueries</span>
            <span className="text-cyan-300">Customer Segmentation</span>
          </div>
        </div>
      </div>
    );
  }

  // NoteGenius AI
  return (
    <div className="relative h-52 w-full overflow-hidden bg-gradient-to-br from-[#140e27] via-[#0d1224] to-[#0a1526] p-5">
      <div className="absolute inset-0 bg-architect-grid opacity-70" />
      <div className="relative z-10 flex h-full flex-col justify-between rounded-xl border border-violet-400/20 bg-[#080d19]/90 p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-violet-300">
            NoteGenius AI // Offline-First
          </span>
          <span className="rounded-md border border-violet-500/30 bg-violet-500/15 px-2 py-0.5 font-mono text-[10px] text-violet-200">
            SQLite
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 my-2">
          <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2.5 space-y-1.5">
            <div className="h-2 w-3/4 rounded bg-violet-400/60" />
            <div className="h-1.5 w-full rounded bg-slate-700" />
            <div className="h-1.5 w-2/3 rounded bg-slate-800" />
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2.5 space-y-1.5">
            <div className="h-2 w-2/3 rounded bg-cyan-400/60" />
            <div className="h-1.5 w-full rounded bg-slate-700" />
            <div className="h-1.5 w-1/2 rounded bg-slate-800" />
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-slate-800 pt-2 font-mono text-[10px] text-slate-400">
          <span>React Native / Expo</span>
          <span className="text-violet-300">Local Calendar &amp; Notes</span>
        </div>
      </div>
    </div>
  );
}
