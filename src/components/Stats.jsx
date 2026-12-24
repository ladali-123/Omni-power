import { useEffect, useRef, useState } from "react";

/* ====== APNE REAL NUMBERS YAHAN DAALO ====== */
const stats = [
  { value: 15000, suffix: "+", label: "Happy Riders", sub: "Satisfied customers", pct: 0.8, c1: "#15803d", c2: "#4ade80" },
  { value: 175, suffix: "+", label: "Service Pincodes", sub: "Doorstep support", pct: 0.65, c1: "#0f766e", c2: "#2dd4bf" },
  { value: 40, suffix: "+", label: "Retail Dealers", sub: "Growing network", pct: 0.55, c1: "#4d7c0f", c2: "#a3e635" },
  { value: 10, suffix: "+", label: "OEM Partners", sub: "Manufacturing", pct: 0.45, c1: "#047857", c2: "#34d399" },
  { value: 62, suffix: "+", label: "Team Members", sub: "Skilled workforce", pct: 0.5, c1: "#0e7490", c2: "#22d3ee" },
  { value: 8, suffix: "+", label: "States Covered", sub: "Expanding fast", pct: 0.4, c1: "#a16207", c2: "#facc15" },
];

const growth = [
  { year: 2023, value: 100 },
  { year: 2024, value: 260 },
  { year: 2025, value: 520 },
  { year: 2026, value: 900 },
];
/* =========================================== */

const GREEN = "#15803d";

function useInView() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

function Counter({ to, run, suffix }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf;
    const start = performance.now();
    const dur = 1400;
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return (
    <>
      {n.toLocaleString("en-IN")}
      {suffix}
    </>
  );
}

function Ring({ pct, run, c1, c2, id }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-16 w-16 sm:h-[72px] sm:w-[72px]">
      <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
        <circle cx="40" cy="40" r={r} fill="none" stroke={c1} strokeOpacity="0.12" strokeWidth="6" />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={run ? c * (1 - pct) : c}
          style={{ transition: "stroke-dashoffset 1.4s cubic-bezier(.22,1,.36,1)" }}
        />
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={c1} />
            <stop offset="100%" stopColor={c2} />
          </linearGradient>
        </defs>
      </svg>
      <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: c1 }} />
    </div>
  );
}

/* smooth curve through points */
function smoothPath(pts) {
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const mx = (x0 + x1) / 2;
    d += ` C ${mx} ${y0}, ${mx} ${y1}, ${x1} ${y1}`;
  }
  return d;
}

function GrowthChart({ run }) {
  const [active, setActive] = useState(growth.length - 1);
  const n = growth.length;
  const max = Math.max(...growth.map((g) => g.value));
  const W = 600;
  const H = 200;

  // x: har year ke column ka center, y: 88% (neeche) se 14% (upar)
  const xPct = (i) => ((i + 0.5) / n) * 100;
  const yPct = (v) => 85 - (v / max) * 62;
  const pts = growth.map((g, i) => [(xPct(i) / 100) * W, (yPct(g.value) / 100) * H]);
  const line = smoothPath(pts);
  const area = `${line} L ${pts[n - 1][0]} ${H} L ${pts[0][0]} ${H} Z`;

  return (
    <div>
      <div className="relative h-24 sm:h-28">
        {/* horizontal guide lines */}
        {[25, 50, 75].map((y) => (
          <div
            key={y}
            className="absolute inset-x-0 border-t border-dashed border-white/10"
            style={{ top: `${y}%` }}
          />
        ))}

        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#bef264" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#86efac" />
              <stop offset="100%" stopColor="#d9f99d" />
            </linearGradient>
          </defs>
          <path
            d={area}
            fill="url(#areaGrad)"
            style={{ opacity: run ? 1 : 0, transition: "opacity 1.2s ease .5s" }}
          />
          <path
            d={line}
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={run ? 0 : 1}
            style={{ transition: "stroke-dashoffset 1.6s cubic-bezier(.22,1,.36,1)" }}
          />
        </svg>

        {/* active column highlight */}
        <div
          className="absolute bottom-0 top-0 w-px bg-lime-200/40 transition-all duration-300"
          style={{ left: `${xPct(active)}%` }}
        />

        {/* dots + value tooltip */}
        {growth.map((g, i) => {
          const on = i === active;
          return (
            <button
              key={g.year}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-label={`${g.year}: ${g.value}`}
              className="group absolute -translate-x-1/2 -translate-y-1/2 outline-none"
              style={{
                left: `${xPct(i)}%`,
                top: `${yPct(g.value)}%`,
                opacity: run ? 1 : 0,
                transition: `opacity .4s ease ${0.6 + i * 0.25}s`,
              }}
            >
              <span
                className={`block rounded-full border-2 border-green-900 transition-all duration-200 ${
                  on ? "h-4 w-4 bg-lime-300 ring-4 ring-lime-200/30" : "h-3 w-3 bg-green-200"
                } group-focus-visible:ring-4 group-focus-visible:ring-green-300`}
              />
              <span
                className={`pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-white px-2 py-1 text-[11px] font-semibold text-green-900 transition-all duration-200 ${
                  on ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
                }`}
              >
                {g.value.toLocaleString("en-IN")} units
              </span>
            </button>
          );
        })}
      </div>

      {/* year labels, same columns as the points */}
      <div className="mt-2 grid" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
        {growth.map((g, i) => (
          <button
            key={g.year}
            type="button"
            onClick={() => setActive(i)}
            className={`text-center text-xs transition-colors ${
              i === active ? "font-bold text-lime-300" : "text-green-100/60"
            }`}
          >
            {g.year}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Stats() {
  const [ref, seen] = useInView();
  const first = growth[0];
  const last = growth[growth.length - 1];
  const scale = Math.round(last.value / first.value);

  return (
    <section ref={ref} className="relative overflow-hidden bg-transparent py-12 lg:py-16">
      <div className="relative mx-auto max-w-7xl px-3 sm:px-4 lg:px-6">
        {/* heading */}
        <div className="text-center">
          <p className="text-[11px] font-medium tracking-[0.18em] text-green-600 font-semibold">Omni in numbers</p>
          <h2 className="mt-2 text-[clamp(1.35rem,4.5vw,2rem)] font-extrabold tracking-tight text-neutral-900">
            Growing fast, powering every ride
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-neutral-600 sm:text-[15px]">
            Started in 2023, growing every year with riders, dealers and partners across India.
          </p>
        </div>

        {/* stat cards */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {stats.map((s, idx) => (
            <div
              key={s.label}
              className="relative flex flex-col items-center overflow-hidden rounded-2xl border px-2 pb-5 pt-4 text-center shadow-sm transition-shadow duration-300 hover:shadow-lg"
              style={{
                background: `linear-gradient(160deg, ${s.c2}33 0%, ${s.c1}14 100%)`,
                borderColor: `${s.c1}40`,
                opacity: seen ? 1 : 0,
                transition: `opacity .5s ease ${idx * 70}ms, box-shadow .3s`,
              }}
            >
              <Ring pct={s.pct} run={seen} c1={s.c1} c2={s.c2} id={`ring${idx}`} />
              <p className="mt-2 text-xl font-extrabold tracking-tight sm:text-2xl" style={{ color: s.c1 }}>
                <Counter to={s.value} run={seen} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-[13px] font-semibold leading-tight text-neutral-900">{s.label}</p>
              <p className="mt-0.5 text-[11px] text-neutral-600">{s.sub}</p>
              <span
                className="absolute inset-x-0 bottom-0 h-1"
                style={{ background: `linear-gradient(90deg, ${s.c1}, ${s.c2})` }}
              />
            </div>
          ))}
        </div>

        {/* growth chart */}
        <div className="relative mt-8 overflow-hidden rounded-2xl border border-green-900/40 bg-gradient-to-br from-green-900 via-green-800 to-emerald-700 px-4 py-4 shadow-lg shadow-green-900/20 sm:px-5">
          <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-lime-300/20 blur-3xl" />
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-white">
                Growth journey {first.year} to {last.year}
              </p>
              <p className="mt-0.5 text-xs text-green-100/70">Units delivered per year</p>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-lime-300 px-3 py-1.5 text-green-950 shadow-sm">
              <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 13l5-5 3 3 5-6" />
                <path d="M13 5h4v4" />
              </svg>
              <span className="text-sm font-bold">{scale}x scale-up</span>
            </div>
          </div>

          <div className="mt-9">
            <GrowthChart run={seen} />
          </div>
        </div>
      </div>
    </section>
  );
}