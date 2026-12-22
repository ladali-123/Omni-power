import { useEffect, useMemo, useRef, useState } from "react";

const { MAP_VIEW, STATES } = getMapData(); // map ka data is file ke sabse neeche hai

/* ====== DEALER LIST: [place, district / area, state, latitude, longitude] ======
   lat/lng town-level approx hain (pin map par isi jagah lagta hai). Galat lage to number thoda badal do.
   Nayi dealership aaye to bas ek line add kar do, count, pin aur list apne aap update ho jayenge. */
const DEALERS = [
  // Bihar
  ["Kurtha", "Arwal", "Bihar", 25.1, 84.76],
  ["Sasamusa", "Gopalganj", "Bihar", 26.37, 84.3],
  ["Sasaram", "Rohtas", "Bihar", 24.95, 84.03],
  ["Rajgir", "Nalanda", "Bihar", 25.03, 85.42],
  ["Arwal", "Arwal", "Bihar", 25.25, 84.68],
  ["Sonepur", "Saran", "Bihar", 25.69, 85.18],
  ["Araria", "Araria", "Bihar", 26.15, 87.47],
  ["Lakhisarai", "Lakhisarai", "Bihar", 25.18, 86.1],
  ["West Champaran", "West Champaran", "Bihar", 27.12, 84.06],
  ["Aiman Villa, Digha Road", "Patna", "Bihar", 25.64, 85.08],
  ["Bettiah", "West Champaran", "Bihar", 26.8, 84.5],
  ["Mahavir Complex", "Supaul", "Bihar", 26.12, 86.6],
  ["Vikram Pali", "Bihta", "Bihar", 25.56, 84.87],
  ["Piro", "Bhojpur", "Bihar", 25.33, 84.42],
  ["Dinara Road", "Buxar", "Bihar", 25.57, 83.98],
  ["Katiya", "Bhore, Charmohani", "Bihar", 26.42, 84.07],
  ["Patori", "Saharsa", "Bihar", 25.78, 86.75],
  ["Nandgola Road", "Patna", "Bihar", 25.6, 85.14],
  ["Patna 800024", "Patna", "Bihar", 25.63, 85.2],
  ["Masrakh", "Saran", "Bihar", 26.0, 84.82],
  ["Saguna More", "Danapur", "Bihar", 25.62, 85.03],
  ["Munger", "Munger", "Bihar", 25.38, 86.47],
  ["Champanagar", "Purnea", "Bihar", 25.78, 87.47],
  ["Jamuniya & Bhawanipur", "West Champaran", "Bihar", 27.0, 84.3],
  ["Hajipur", "Vaishali", "Bihar", 25.69, 85.21],
  ["Jamui", "Jamui", "Bihar", 24.92, 86.22],
  ["Hatta", "Kaimur", "Bihar", 25.03, 83.55],
  ["Raghunathpur", "East Champaran", "Bihar", 26.6, 85.05],
  ["Barahiya", "Lakhisarai", "Bihar", 25.3, 86.0],
  ["Lalganj", "Vaishali", "Bihar", 25.87, 85.18],
  ["Southgaon", "Madhubani", "Bihar", 26.35, 86.07],
  ["Imamganj", "Gaya", "Bihar", 24.55, 84.65],
  ["Adarsh Nagar", "Saharsa", "Bihar", 25.88, 86.6],
  ["Nawada", "Nawada", "Bihar", 24.88, 85.54],
  ["Kharik Bazar", "Bhagalpur", "Bihar", 25.3, 87.03],
  ["Tikari", "Gaya", "Bihar", 24.93, 84.83],
  ["Hanuman Nagar", "Patna", "Bihar", 25.57, 85.17],
  // Jharkhand
  ["Koderma", "Koderma", "Jharkhand", 24.47, 85.6],
  ["Dumka", "Dumka", "Jharkhand", 24.27, 87.25],
  ["Dudhani", "Dumka", "Jharkhand", 24.33, 87.05],
  ["Sarki Kandi", "Garhwa", "Jharkhand", 24.12, 83.65],
  // Assam
  ["Goalpara", "Goalpara", "Assam", 26.17, 90.62],
  // West Bengal
  ["Durgapur", "Paschim Bardhaman", "West Bengal", 23.55, 87.32],
];

// state ke rang (sab green family me)
const COLORS = {
  Bihar: "#15803d",
  Jharkhand: "#65a30d",
  "West Bengal": "#0d9488",
  Assam: "#0e7490",
};

// location pin ka rang (red)
const PIN_COLOR = "#dc2626";

// placeholders: apne real numbers se badal lena
const LOVE = { percent: 98, rating: "4.9", text: "of our dealers recommend Omni Power batteries to their customers" };
/* ================================================================== */

// lat/lng -> map ke coordinates (map data ke projection jaisa hi)
const proj = (lat, lng) => [(lng - 67.8) * Math.cos((22 * Math.PI) / 180) * 12, (37.2 - lat) * 12];

const byState = DEALERS.reduce((m, [place, area, state, lat, lng]) => {
  const [x, y] = proj(lat, lng);
  (m[state] ||= []).push({ place, area, x, y, short: place.split(",")[0] });
  return m;
}, {});
const activeNames = Object.keys(byState).sort((a, b) => byState[b].length - byState[a].length);
const stateMap = Object.fromEntries(STATES.map((s) => [s.name, s]));

/* ---------- helpers ---------- */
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
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

function Counter({ to, run, suffix = "" }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf;
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min((t - start) / 1400, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return (
    <>
      {n}
      {suffix}
    </>
  );
}

// viewBox ko smoothly animate karta hai (zoom in / out)
function useAnimatedBox(target) {
  const key = target.join(",");
  const [box, setBox] = useState(target);
  const cur = useRef(target);
  useEffect(() => {
    const from = cur.current;
    const t0 = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min((t - t0) / 750, 1);
      const e = 1 - Math.pow(1 - p, 3);
      const b = from.map((v, i) => v + (target[i] - v) * e);
      cur.current = b;
      setBox(b);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return box;
}

const ASPECT = MAP_VIEW.w / MAP_VIEW.h;
const FULL = [0, 0, MAP_VIEW.w, MAP_VIEW.h];

function boxFor(bbox) {
  const [x, y, w, h] = bbox;
  let bw = Math.max(w * 1.5, 95);
  let bh = Math.max(h * 1.5, 95 / ASPECT);
  if (bw / bh > ASPECT) bh = bw / ASPECT;
  else bw = bh * ASPECT;
  return [x + w / 2 - bw / 2, y + h / 2 - bh / 2, bw, bh];
}

// city labels ko ek doosre par chadhne se bachata hai (right / left / upar / neeche try karta hai)
function placeLabels(pins, tk) {
  const fs = 5.2 * tk;
  const H = 11 * tk;
  const pinRects = pins.map((p) => [p.x - H * 0.4, p.y - H, H * 0.8, H]);
  const placed = [];
  const hit = (a, b) => a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] + b[3] && a[1] + a[3] > b[1];
  const out = {};
  pins.forEach((p, i) => {
    const w = p.short.length * fs * 0.56 + fs * 0.6;
    const hh = fs * 1.25;
    const cy = p.y - H * 0.62;
    const opts = [
      { r: [p.x + H * 0.5, cy - hh / 2, w, hh], a: "start", tx: p.x + H * 0.5 + fs * 0.3 },
      { r: [p.x - H * 0.5 - w, cy - hh / 2, w, hh], a: "end", tx: p.x - H * 0.5 - fs * 0.3 },
      { r: [p.x - w / 2, p.y - H - hh * 1.05, w, hh], a: "middle", tx: p.x, up: true },
      { r: [p.x - w / 2, p.y + fs * 0.1, w, hh], a: "middle", tx: p.x, down: true },
    ];
    for (const o of opts) {
      const clash = placed.some((q) => hit(o.r, q)) || pinRects.some((q, j) => j !== i && hit(o.r, q));
      if (!clash) {
        placed.push(o.r);
        out[i] = { ...o, ty: o.up ? o.r[1] + hh * 0.78 : o.down ? o.r[1] + hh * 0.78 : cy + fs * 0.35 };
        break;
      }
    }
  });
  return out;
}

const PIN = "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z";

const Icon = ({ children, className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    {children}
  </svg>
);

/* ---------- main ---------- */
export default function DealerNetwork() {
  const [ref, seen] = useInView();
  const [selected, setSelected] = useState(activeNames[0]);
  const [zoom, setZoom] = useState(null); // zoomed state ka naam ya null
  const [hoverPin, setHoverPin] = useState(null);

  const target = useMemo(() => (zoom && stateMap[zoom] ? boxFor(stateMap[zoom].bbox) : FULL), [zoom]);
  const box = useAnimatedBox(target);
  const k = box[2] / MAP_VIEW.w; // zoom ke saath icon / text size same rakhne ke liye
  const tk = target[2] / MAP_VIEW.w;
  const settled = Math.abs(box[2] - target[2]) < 0.8;

  const pick = (name, zoomIn) => {
    setSelected(name);
    setHoverPin(null);
    if (zoomIn) setZoom(name);
  };
  const preview = (name) => {
    if (!zoom) pick(name, false);
  };

  const ordered = useMemo(() => [...STATES].sort((a, b) => (a.name === selected) - (b.name === selected)), [selected]);
  const list = byState[selected] || [];
  const labels = useMemo(() => (zoom === selected ? placeLabels(list, tk) : {}), [zoom, selected, tk]); // eslint-disable-line
  const total = DEALERS.length;
  const pinH = 11 * k;

  return (
    <section ref={ref} className="relative overflow-hidden bg-gradient-to-b from-white via-green-50/70 to-white py-12 sm:py-16 lg:py-20">
      <style>{`@keyframes dnfade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}@keyframes dnop{from{opacity:0}to{opacity:1}}`}</style>
      <div className="pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full bg-green-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-20 h-72 w-72 rounded-full bg-lime-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-24">
        {/* heading */}
        <div
          className="text-center"
          style={{ opacity: seen ? 1 : 0, transform: seen ? "none" : "translateY(14px)", transition: "opacity .7s ease, transform .7s ease" }}
        >
          <p className="text-[11px] font-semibold tracking-[0.18em] text-green-600">OUR DEALER NETWORK</p>
          <h2 className="mt-3 text-[clamp(1.35rem,5vw,2.25rem)] font-extrabold tracking-tight text-neutral-900">
            A Growing Network of{" "}
            <span className="bg-gradient-to-r from-green-700 to-lime-500 bg-clip-text text-transparent">Trusted Dealers</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-neutral-600 sm:text-base">
            Tap a state to zoom in and see every Omni Power dealer location pinned on the map.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6">
          {/* ===== map ===== */}
          <div className="relative overflow-hidden rounded-3xl border border-green-100 bg-gradient-to-br from-green-50 via-white to-lime-50 p-3 shadow-sm sm:p-5">
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.5]"
              style={{ backgroundImage: "radial-gradient(#bbf7d0 1px, transparent 1px)", backgroundSize: "20px 20px" }}
            />
            <svg
              viewBox={`${box[0]} ${box[1]} ${box[2]} ${box[3]}`}
              className="relative mx-auto block h-auto w-full max-w-[560px]"
              style={{ aspectRatio: `${MAP_VIEW.w} / ${MAP_VIEW.h}` }}
              role="img"
              aria-label="Map of India showing Omni Power dealer locations"
            >
              {ordered.map((s) => {
                const on = byState[s.name];
                const sel = s.name === selected;
                if (!on) {
                  return (
                    <path key={s.name} d={s.d} fill="#d4efe0" stroke="#fff" strokeWidth="0.8" vectorEffect="non-scaling-stroke">
                      <title>{s.name}</title>
                    </path>
                  );
                }
                return (
                  <path
                    key={s.name}
                    d={s.d}
                    fill={COLORS[s.name]}
                    fillOpacity={sel ? 1 : 0.72}
                    stroke="#fff"
                    strokeWidth={sel ? 2 : 0.8}
                    vectorEffect="non-scaling-stroke"
                    tabIndex={0}
                    role="button"
                    aria-label={`${s.name}: ${on.length} dealers`}
                    onMouseEnter={() => preview(s.name)}
                    onFocus={() => preview(s.name)}
                    onClick={() => pick(s.name, true)}
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && pick(s.name, true)}
                    style={{
                      cursor: "pointer",
                      outline: "none",
                      filter: sel ? "drop-shadow(0 4px 5px rgba(4,43,20,.4))" : "none",
                      transition: "fill-opacity .25s",
                    }}
                  >
                    <title>{`${s.name} · ${on.length} dealers`}</title>
                  </path>
                );
              })}

              {/* baaki states ke dealer count badges */}
              {activeNames
                .filter((n) => n !== selected)
                .map((name) => {
                  const [bx, by, bw, bh] = stateMap[name].bbox;
                  return (
                    <g key={name} transform={`translate(${bx + bw / 2} ${by + bh / 2})`} style={{ pointerEvents: "none" }}>
                      <circle r={7 * k} fill="#fff" stroke={COLORS[name]} strokeWidth={1.6 * k} />
                      <text textAnchor="middle" dy={3.2 * k} fontSize={9 * k} fontWeight="800" fill={COLORS[name]}>
                        {byState[name].length}
                      </text>
                    </g>
                  );
                })}

              {/* city pins (selected state) */}
              <g key={selected}>
                {list.map((d, i) => {
                  const hot = hoverPin === i;
                  const h = (hot ? 15 : 11) * k;
                  return (
                    <g key={`${d.place}-${i}`} style={{ animation: `dnop .4s ease ${Math.min(i * 25, 600)}ms both`, cursor: "pointer" }}
                      onMouseEnter={() => setHoverPin(i)}
                      onMouseLeave={() => setHoverPin(null)}
                      onClick={() => setHoverPin(hot ? null : i)}
                    >
                      <g transform={`translate(${d.x} ${d.y}) scale(${h / 20}) translate(-12 -22)`}>
                        <path d={PIN} fill={PIN_COLOR} stroke="#fff" strokeWidth="1.7" style={{ filter: "drop-shadow(0 1px 1.5px rgba(0,0,0,.35))" }} />
                        <circle cx="12" cy="10" r="3" fill="#fff" />
                      </g>
                      <title>{`${d.short} · ${d.area}`}</title>
                    </g>
                  );
                })}
              </g>

              {/* city names (zoom hone ke baad) */}
              {zoom === selected && settled &&
                list.map((d, i) => {
                  const l = labels[i];
                  if (!l || hoverPin === i) return null;
                  return (
                    <text
                      key={`l-${i}`}
                      x={l.tx}
                      y={l.ty}
                      textAnchor={l.a}
                      fontSize={5.2 * k}
                      fontWeight="600"
                      fill="#064e3b"
                      stroke="#fff"
                      strokeWidth={1.8 * k}
                      paintOrder="stroke"
                      style={{ pointerEvents: "none", animation: "dnop .4s ease both" }}
                    >
                      {d.short}
                    </text>
                  );
                })}

              {/* hover tooltip */}
              {hoverPin !== null && list[hoverPin] && (() => {
                const d = list[hoverPin];
                const fs = 5.6 * k;
                const w = (d.short.length + 0) * fs * 0.58 + fs * 1.4;
                const h = fs * 2.5;
                const x = d.x - w / 2;
                const y = d.y - pinH * 1.5 - h;
                return (
                  <g style={{ pointerEvents: "none" }}>
                    <rect x={x} y={y} width={w} height={h} rx={fs * 0.5} fill="#042b14" />
                    <text x={d.x} y={y + fs * 1.05} textAnchor="middle" fontSize={fs} fontWeight="700" fill="#fff">{d.short}</text>
                    <text x={d.x} y={y + fs * 2.05} textAnchor="middle" fontSize={fs * 0.78} fill="#bbf7d0">{d.area}</text>
                  </g>
                );
              })()}
            </svg>

            {/* overlays */}
            <div className="absolute bottom-3 left-3 flex flex-col gap-1.5 rounded-xl border border-green-100 bg-white/85 px-3 py-2 text-[11px] text-neutral-600 backdrop-blur sm:bottom-5 sm:left-5">
              <span className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-red-600" aria-hidden="true">
                  <path d={PIN} fill="currentColor" />
                  <circle cx="12" cy="10" r="3" fill="#fff" />
                </svg>
                Dealer location
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#d4efe0] ring-1 ring-green-200" /> Expanding soon
              </span>
            </div>

            {zoom && (
              <button
                type="button"
                onClick={() => setZoom(null)}
                className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full border border-green-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-green-800 shadow-sm backdrop-blur transition-colors hover:bg-green-700 hover:text-white sm:right-5 sm:top-5"
              >
                <Icon className="h-3.5 w-3.5">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </Icon>
                All India
              </button>
            )}
          </div>

          {/* ===== right column ===== */}
          <div className="flex min-w-0 flex-col gap-4 sm:gap-5">
            {/* stats */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: "Trusted Dealers", value: total, suffix: "+", sub: "And growing every month" },
                { label: "States Reached", value: activeNames.length, suffix: "", sub: "Across eastern India" },
              ].map((s, i) => (
                <div
                  key={s.label}
                  className="relative overflow-hidden rounded-2xl border border-green-200/70 bg-gradient-to-br from-green-100/70 to-lime-50 px-4 pb-5 pt-4 shadow-sm"
                  style={{ opacity: seen ? 1 : 0, transition: `opacity .6s ease ${i * 120}ms` }}
                >
                  <p className="text-3xl font-extrabold tracking-tight text-green-800 sm:text-4xl">
                    <Counter to={s.value} run={seen} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-sm font-semibold text-neutral-900">{s.label}</p>
                  <p className="mt-0.5 text-xs text-neutral-600">{s.sub}</p>
                  <span className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-green-700 to-lime-400" />
                </div>
              ))}
            </div>

            {/* love meter */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#042b14] via-green-900 to-green-800 p-5 text-white shadow-lg shadow-green-900/15 sm:p-6">
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-lime-400/25 blur-3xl" />
              <div className="relative flex items-center gap-4">
                <div className="shrink-0">
                  <p className="text-4xl font-extrabold leading-none tracking-tight sm:text-5xl">
                    <Counter to={LOVE.percent} run={seen} suffix="%" />
                  </p>
                  <div className="mt-2 flex items-center gap-1 text-xs text-green-100/80">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-amber-400" fill="currentColor" aria-hidden="true">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span className="font-semibold text-white">{LOVE.rating}</span> rating
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold leading-snug sm:text-[15px]">{LOVE.text}</p>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-lime-300 to-green-300"
                      style={{ width: seen ? `${LOVE.percent}%` : "0%", transition: "width 1.6s cubic-bezier(.22,1,.36,1) .3s" }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* state switcher + locations */}
            <div className="flex flex-1 flex-col rounded-2xl border border-green-100 bg-white/80 p-4 shadow-sm backdrop-blur-sm sm:p-5">
              <div className="flex flex-wrap gap-2">
                {activeNames.map((name) => {
                  const on = name === selected;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => pick(name, true)}
                      onMouseEnter={() => preview(name)}
                      className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                        on ? "border-transparent text-white shadow-md" : "border-green-200 bg-white text-green-900 hover:border-green-400"
                      }`}
                      style={on ? { background: COLORS[name] } : undefined}
                    >
                      {name}
                      <span className={`rounded-full px-1.5 text-[10px] ${on ? "bg-white/25" : "bg-green-100 text-green-800"}`}>
                        {byState[name].length}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 flex items-center gap-2 text-sm font-bold text-neutral-900">
                <Icon className="h-4 w-4 text-red-600">
                  <path d={PIN} />
                  <circle cx="12" cy="10" r="3" />
                </Icon>
                {selected}
                <span className="font-medium text-neutral-500">· {list.length} {list.length === 1 ? "location" : "locations"} pinned</span>
              </p>

              <div key={selected} className="mt-3 flex max-h-32 flex-wrap content-start gap-1.5 overflow-y-auto pr-1 sm:max-h-36" style={{ animation: "dnfade .4s ease both" }}>
                {list.map((d, i) => (
                  <button
                    key={`${d.place}-${i}`}
                    type="button"
                    onMouseEnter={() => setHoverPin(i)}
                    onMouseLeave={() => setHoverPin(null)}
                    onClick={() => pick(selected, true)}
                    className={`flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] transition-colors ${
                      hoverPin === i ? "border-green-500 bg-green-100 text-green-900" : "border-green-100 bg-green-50/70 text-neutral-700"
                    }`}
                  >
                    <svg viewBox="0 0 24 24" className="h-3 w-3 shrink-0" style={{ color: PIN_COLOR }} aria-hidden="true">
                      <path d={PIN} fill="currentColor" />
                      <circle cx="12" cy="10" r="3" fill="#fff" />
                    </svg>
                    <span className="font-semibold">{d.short}</span>
                  </button>
                ))}
              </div>
              {!zoom && <p className="mt-3 text-[11px] text-neutral-500">Tip: click a state to zoom in and see city names on the map.</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


/* =====================================================================
   MAP DATA (India states ke simplified outlines). Isko edit karne ki zaroorat nahi.
   ===================================================================== */
function getMapData() {
  return {
    MAP_VIEW: { w: 334, h: 353 },
    STATES: [
    { name: "Andhra Pradesh", bbox: [99.7, 207.4, 88.8, 87.6], d: "M161.5 245.6L159.9 245.7L161.4 247.6L157.4 249.7L154.9 250.7L152.9 250.1L151.4 250.3L151.1 250.1L150.9 250.1L146.5 257.6L144.9 257.8L144.7 256.3L144.4 256L143.4 255.8L138.7 258.3L136.6 262.6L136.7 263.8L136.3 263.9L136.3 265.5L136.4 268.6L138 271.4L137.1 277L139.2 285.2L137.4 281.7L137.3 283L136.9 281.9L136.3 283.3L137 284.3L138.7 284.7L139.2 286L138.3 284.7L135.8 284L134.9 286.4L132.6 287.1L132.9 288.1L132.1 287L131.1 287.5L129.4 286.5L128.8 286.8L129.3 288.2L128 289.2L127 288.8L126.3 290.3L124.4 289.5L123.8 290.2L123.2 289.4L121.3 289.7L120.3 290.7L119.6 294.2L118.9 293.6L118.5 295.1L117.6 295.1L115.6 294.2L116.2 292.2L117.3 291.3L118.5 292.2L118.2 290.8L119.9 287.3L117.6 286.6L117.8 283.5L115.5 283.7L115.2 282.6L114.4 282.8L114.7 280.2L112.9 280.6L113.2 279L111.5 279.2L110.2 281.6L109.6 281.1L107.4 282.3L107.1 280.4L104.4 280.1L104.3 279.4L104.2 281.3L102.3 281.5L102.8 279.3L101.2 276.5L102.6 276.3L102.6 277.8L104 278.5L105.8 278.1L106.8 279.8L107.2 278.8L106 278.1L106.8 277.2L106.2 276.9L107.9 276.6L107.9 275.3L106.7 274.5L106.6 276.1L105.5 274.4L104.1 274.3L103.5 275.8L101.7 275.5L101.1 273.7L102.1 272.7L100.9 272.8L99.7 271.2L100.9 267.1L99.7 266.8L99.8 265.7L103.2 266.4L104.1 265L104.2 263.3L102 260.5L102.7 258.8L103.7 258.8L102.6 256.4L103.1 255.6L108 255.3L107.8 251.4L108.9 250.3L105 248.8L107.5 247.4L107 246.4L107.9 242.3L106.6 239.8L108 237.3L110 236.5L107.3 235.4L109.6 230.8L108.4 229.8L109.1 227.1L108.2 225.1L109 223.8L110.6 223.7L111.7 220.7L112.8 220.5L110.8 218.1L111.8 217.3L111.9 214.8L112.9 214.3L115.4 215.6L115.5 213.5L116.9 212.9L116.5 210.4L117.6 209L116.9 207.4L119 208.9L122.9 209.3L123 210.5L124.3 210.6L124.1 211.8L126.6 212.9L127.3 211L129.8 212.4L133.6 211.5L135.4 213.6L135.1 216.4L134.2 217.2L135 218.1L134.7 220.7L137 222.3L138.7 221.8L139.5 223.4L141.1 222.9L142.8 224.2L144.5 227.4L143.9 228.3L145 227.6L145.3 228.8L146.6 228.4L147.4 233L148.6 232.2L153.7 232.6L158.3 229.7L160.9 230.6L162 228.8L161.4 228.1L162.4 226.7L161.7 226.6L162 225.5L163.3 224L165 227.7L166.9 225.1L168 226.1L169.7 225.9L169.3 225.1L170.1 223.9L169.2 222.8L170.6 221.1L171.4 221.8L173.5 220.4L172.5 218.5L174.2 219.1L174.2 217.6L175 218.3L176.1 216.6L177.4 219.4L177.9 218.3L178.8 220.6L181.2 221.5L183.7 221L185 219.4L184.9 218.2L186.5 217.6L186.8 218.2L187.6 217.6L186.8 216.9L188.1 216.6L188.5 217.8L181.6 226.7L175.5 230.2L172 233.9L171.5 235.3L164.8 238.8L162.1 241L160.8 243.2L161.9 244.2L162 242.8L162.1 243.6L161.8 245.5L161.5 245.6Z" },
    { name: "Arunachal Pradesh", bbox: [264.3, 92.8, 65.2, 33.3], d: "M314.7 92.8L316.5 95.6L318.1 95.3L315 97.5L315.6 99.5L319.6 97.4L319.1 98.5L320.6 101.1L316.7 105.4L318.2 106.3L321.2 104.8L324.8 106.6L325.9 106L329.3 108L328.3 109.5L329.5 110.1L329.2 111.6L327.7 111.5L323.7 115L323.9 116.8L326.5 121.2L323.4 120L322.7 118.1L320.7 117.9L319.6 118.9L314.9 119.6L310.8 123.8L308.6 124.4L307.3 126L305.3 126.2L304.8 121.9L307.7 120.8L308.4 119.2L312.6 119.2L314 117.9L312.1 117.2L312.4 115.8L311.1 113.6L313.5 110.8L309.4 110.9L296.6 115.7L294.3 114.7L294.4 116.1L289.4 120.6L289.7 121.5L285.8 123.1L280.6 123.4L276.6 121.9L275.8 122.9L270.5 123.7L269.5 120.5L269.7 119.2L270.6 118.9L269.5 116.6L265.4 116.6L264.4 115.4L265.2 113.3L264.3 112.1L267.3 112.7L268.4 113.8L271.6 112.1L272.8 113.1L275.5 112.5L277.5 110.5L276.9 108.9L282.8 106.4L282.4 105.1L284.1 102.7L290.7 102.3L293.9 97.4L297.7 95.7L298.5 94.2L300.4 96.4L307.2 98L308.7 96.9L308.6 95.8L311.3 94.1L314.7 92.8Z" },
    { name: "Assam", bbox: [243.6, 110.8, 70.4, 46.0], d: "M245.4 140L245.7 140.5L245.4 140.7L245.4 140ZM313.5 110.8L311.1 113.7L311.5 115.1L312.4 115.8L312.1 117.2L313.5 117.2L314 118L312.6 119.2L311.6 118.9L309.2 119.6L308.3 119.2L307.7 120.8L304.8 121.9L302.9 123.3L301.5 123.2L299.9 125.1L296.7 126.4L295 128.8L294.6 127.7L293.6 128.9L293.5 130.3L292.7 130.5L291.6 132.3L291 134.3L291.3 135.4L289.2 136.6L289 134.8L288 135.5L288.2 136.2L284.1 139.8L285.5 141.2L285.7 142.7L283.1 146.2L282.6 148.7L281.6 148.7L281.2 149.9L281.6 151.4L281.1 151.5L280.8 153.5L278.5 153.9L277.8 152.1L276.9 154.1L276.2 154.4L276.1 155.4L275.4 155.4L274.4 156.8L274 155.4L271.6 155.4L272.3 153.9L271.9 151.7L272.6 149.6L271.9 147.6L272.6 147.4L273.6 148.2L274.7 147.9L274.7 146.9L274 146.4L274.6 145.1L276.2 145L276.7 144.3L278.2 143.8L277.8 143.4L278 142.4L275.6 140.8L276.5 139.3L275.6 139.7L273.5 137.4L271 138.3L271 136.6L271.8 135.5L271 135.1L271.1 134.8L271.7 134.4L272.6 133.5L268.4 134.4L267.2 133L266.3 133.7L265.6 135.5L264.9 135.1L265.2 134.1L264.5 134L263.4 135.9L264 135.7L264 135.9L261.8 136.3L260.6 137.7L260.1 137.1L260.3 136.1L258.1 136.5L258.5 135.7L257.8 135.8L257.5 135L257.2 135.4L256 135L255.7 135.5L255.3 134.9L254.6 135L254 135.6L253.5 134.9L252.7 135.6L252.9 134.9L252.3 134.2L248.3 134.9L245.8 137.6L247.2 139.2L245.6 139.9L245.7 138.8L244.9 136.6L245.8 135.1L245.1 135.1L245.6 134.7L245 134.6L244.9 133.9L244.8 134.2L244.7 134.2L244.7 133.2L243.6 132.1L244 131.9L243.6 131.8L243.9 130.7L244.3 130.9L245.4 129.8L245.1 129.6L245.5 129L245.5 125.6L248.4 125.4L249.1 125.2L249.4 124.2L251.6 123.6L254.8 125.2L258.7 125L259.2 124.6L261.9 125L262.7 124.4L263.6 124.9L265.8 124.7L267.7 123.4L269.9 124.2L270.5 123.7L275.8 122.9L276.6 121.9L279 122.3L280.6 123.4L287.7 122.8L289.7 121.5L289.4 120.6L293.3 116.7L294.4 116.1L293.9 115.1L294.3 114.7L294.6 115.3L296.3 115.2L296.6 115.7L301.1 113.5L306.2 111.9L306.9 112.3L308.4 111.8L309.4 110.9L313.5 110.8Z" },
    { name: "Bihar", bbox: [172.7, 112.2, 55.2, 42.8], d: "M181.6 116.2L183.1 117L183.5 117.8L187.2 118.3L188 119.8L187.4 121.8L191 122.9L191 123.4L192.1 123.8L191.6 124.1L193.6 124L193.7 125.3L195.1 125.5L198.5 123.9L199.6 124.9L199.5 126.5L200.9 127.1L200.9 127.6L202.8 126.4L204.9 127.3L206.2 127L210.7 129.3L212.5 128.9L214.4 127.4L214.7 129L217.4 130.2L217.8 129.5L218.8 129.1L220.4 129.8L221.2 129.2L222.2 129.5L222.4 128.8L223.1 129.2L223.5 128.6L225.1 130L225.8 129.2L225.9 128L227.3 127.8L226.7 128.5L227.7 129.3L227.3 129.7L227.9 130.4L224.9 132.7L224.3 132.6L224.4 133.4L223 133.9L222.6 135.4L222.8 135.9L223.8 136.2L223.6 137.2L225.3 138.1L225 139.4L225.5 140.6L223.9 140L222.3 141.1L222.3 142.4L223.1 142.9L222.9 144L220.1 142.2L219.6 143L219 142.9L218.9 144.1L217.2 143.7L216.9 145.3L216 145.3L215.3 146.1L215.4 147.8L214.5 148.5L214.2 151.1L212.8 150.7L212.6 151.9L211.4 151.6L211.1 151L209.9 151.7L209.2 151.1L208.1 152.2L207.5 154L205.6 152.9L206.1 151.4L204 151.2L203.9 149.9L202.9 149.5L203.1 149L201.9 149.6L201.1 148.8L199.6 148.5L198.6 150.2L198.8 151.4L197.8 151.2L197.1 152.1L194.5 152.1L192.4 153.8L192.2 153.1L190.2 153.9L190 152.8L189.5 153L189.1 152L187.6 153.7L186 153.9L185.7 155L183.5 153L183.9 152.4L183.5 151.6L183.1 152L182.3 151.7L182.2 152.3L181.9 151.9L181.5 152.6L180.2 150.7L178.8 152L174.7 152.1L175.1 150.9L174.5 149.5L173.4 149L172.7 146.2L173 144L178.4 141.2L178.1 140.8L179.3 139.7L181.1 138.7L181.3 137.8L183.4 138.5L183.9 137.5L185.7 138.3L186.2 137.7L186.4 138.2L186.4 137.6L187.3 137.7L186.1 135.9L182.1 134.5L180.8 133.2L180.3 131.6L182 131.5L182.2 129.9L179.2 129L179.2 128.2L180.8 127.9L181.2 126.7L183.3 127.2L184.9 126.9L183.6 125.4L182.8 125.5L182.9 124.1L182.1 124.4L181.8 123.7L180.8 123.7L180.7 121.9L180.1 121.6L180.5 121.3L179.6 121.3L180.1 120.2L179.1 119.3L179.4 118.6L178.3 118.5L179.2 117.9L178.8 117.3L180.6 117.2L181.6 116.2Z" },
    { name: "Chhattisgarh", bbox: [138.4, 157.2, 46.0, 75.8], d: "M172.8 157.2L174.8 158.1L175.4 160L176.9 160.6L177.7 163.2L179.5 163.6L180.3 162.8L179.9 165.8L181 166.4L180.6 168.7L181.9 170.8L182.4 170.1L184.4 170.7L184.4 171.9L182.7 174.4L180.3 175.6L180.3 178L176 180L175 182L175.6 184.3L174.3 185L173.8 186.3L174.5 186.9L173.4 187L172.8 188.5L173.6 190.2L172.1 189.9L171.2 192.8L165.1 192.6L163.1 196.5L161.8 195.8L161.6 199.8L162.8 201.3L162.3 205.7L165.9 206.5L165.9 208.2L164.5 209.1L164.6 208L162.9 207.6L161.8 208.4L160.6 206.4L158.3 206.3L157.3 205.2L156.6 205.8L156.3 207.5L158.7 209L158.2 212.4L160 213.4L159.8 216.9L160.7 219.5L158.9 221.9L156.7 222.6L157.4 223.7L155.2 226.3L152.7 227.3L151.1 232.8L148.6 232.2L147.3 233L146.6 228.4L145.3 228.8L145 227.6L143.9 228.3L144.5 227.4L143.8 225.5L141.2 222.9L139.5 223.3L138.4 221.4L139.6 220.6L138.7 218.6L140 215.5L142.1 213.6L142.5 214.7L144.1 215L145.1 214.1L144.5 213.3L145.7 212.8L143 211.1L141.8 208.6L140.1 208.9L141.3 208L140.3 207.2L141.5 207.2L141.8 205.6L140.1 204.7L140 203.5L142.6 202.4L142.7 199.2L141.1 199L142.2 198.2L141.8 195.2L140.5 194.3L140.8 192.4L143.2 190.8L143.7 185.9L144.8 185.4L145.8 181L146.9 181.6L148.1 177.1L150.5 176.1L151.3 177.1L153.7 175.9L155.4 174.4L155.4 171.9L157.3 170.9L157.3 169.5L159.7 168.7L160.1 166.5L157.7 165.4L157.1 164L153.6 164.3L153.2 163.3L154.5 161.7L153.7 159.5L155.6 160.7L157.1 159.9L163.7 161L166.9 158.9L168.6 159.9L170.5 159.7L172.8 157.2Z" },
    { name: "Dadra & Nagar Haveli", bbox: [57.0, 202.1, 3.4, 3.6], d: "M57 203.1L59 202.1L59.8 202.7L58.6 204L60.4 204.2L60.1 205.7L57.7 205L57 203.1Z" },
    { name: "Daman & Diu", bbox: [32.0, 194.9, 24.5, 7.1], d: "M33 194.9L34.5 195.6L33.6 196.2L34.4 196.5L33.8 198.1L32 197.3L33 194.9Z" },
    { name: "Delhi", bbox: [100.6, 99.8, 5.6, 5.5], d: "M104.8 100.4L106.1 103L105 105.3L100.6 103.7L101.6 102.7L101.7 100.6L103.2 99.8L104.8 100.4Z" },
    { name: "Goa", bbox: [65.4, 257.0, 7.4, 10.3], d: "M67.6 257L69 259.1L71.8 258.5L72.8 262.9L71.8 263.3L72.3 265.9L71.3 267.3L69.5 267.4L68 265.4L67.7 262.2L66.6 261.5L67.6 261.6L67.8 261.4L66.6 260.9L65.4 257.7L67.6 257Z" },
    { name: "Gujarat", bbox: [4.4, 149.9, 69.9, 55.0], d: "M47.3 149.9L50.7 151L49.5 151.4L51.7 152.3L51.9 153.5L52.8 152.3L54.5 152.9L54.9 154.1L57 154.5L58 152.6L59 152.5L58.8 153.7L60.4 154L58.8 156.2L60.6 158.3L62 156.9L62.6 159.2L61.9 161L63.5 162L63.6 163L65.2 162.9L64.9 165L67.1 165L67.8 166.4L68.6 165.8L70.2 166.9L70.4 168.3L71.7 168.1L73 171.2L74.3 172.1L73.2 174.7L71.9 174.7L70.7 176.2L69.5 175.9L70.4 177.4L71.1 176.7L72.3 177.7L71.1 178.5L69.8 178.1L71 181.4L70.1 182.2L70.6 182.9L66.9 184.5L67.8 186.4L66.6 186.9L67.4 188.5L72.4 187.6L72.6 188.5L69.7 188.6L68.5 189.6L68.4 190.8L67.1 191.2L67 192.3L64.4 192.4L67.9 194.6L68.4 197.5L65.3 199.7L62.9 197.9L62.3 198.7L63.4 199.9L62.2 201.7L62.6 203.9L61.3 203.9L60.7 204.9L59.9 203.9L58.7 204.4L59.9 202.9L59.1 202.1L57 203.1L57.5 203.9L54.9 204.8L55.4 202.4L56.5 201.8L56.6 197.4L54.7 192.7L54.3 192.5L54.2 192.5L54.1 193.3L53.7 193.5L54 191.7L53.3 191.1L54.5 188.8L53.9 189.2L54.2 188.2L54.9 187.9L55 187.9L55 187.8L54.3 187.9L53.7 188.5L53.4 187.8L56 186.4L52.7 186.4L53.1 184.5L52.3 182.9L53.2 180L55.2 180.3L55.7 179.4L56.5 179.7L56.9 179.5L56.9 179.1L52.8 179L52.1 180L52.2 179.4L52 179.5L51.6 178.8L51.1 178.7L51.3 178.1L51.1 177.8L50.8 177.9L51.4 179.7L50.7 179.1L50.6 180.9L50.2 180.6L50.3 180.2L50 180L50.2 180.2L50.2 180.7L50.3 180.8L49.8 183.2L49.4 181.8L50 181.6L50.1 181.1L48.6 181.9L49.2 182.9L48.4 182.6L49.5 183.6L49.7 185.5L49.5 184.9L49 184.5L48.9 184.5L48.8 184.5L50.1 186.9L47.6 190.8L48 192L36.2 197.6L34.2 197.9L34.4 196.5L33.6 196.2L34.3 195.1L32.7 194.5L31.9 197.4L25.6 193.1L21.3 188.1L21.9 187.5L21.6 186.6L21.1 187.3L21 187L20.4 186.7L21.3 187.9L19.9 186.9L12.6 178.7L14.1 176.6L14.1 177.7L15.5 177.3L15.1 178.6L15.9 179.3L18.8 178.3L18.9 177.2L19.8 178.6L21.5 176.7L22.2 177.6L22.6 176.4L23 177L24.2 175.9L26.3 175.8L27.2 174.4L27.3 174.1L27.1 174L27.3 173.9L27.3 173.6L27.9 173.3L28.4 172L29.2 171.2L29.7 170.3L30 169.5L29.4 169.6L28.9 170L28.3 171.2L25.8 170.9L25.9 170.5L26.1 170.3L26.2 170.1L26.2 170L25.5 171L25.9 171.3L22.2 172.2L21.2 173.7L20.4 172.9L18.6 173.1L15.5 172.3L9.6 168.6L8.7 167.6L8.9 167.5L8.9 167.8L9.2 167.8L9.7 167.2L9.2 166.9L10.3 166.9L10.5 166.8L10.7 166.4L9.5 166.7L9.3 166.2L9 165.8L8.4 165.8L8.5 165.4L8.2 165.3L8 164.5L7.7 164.4L7.8 162.6L10.7 159.9L8.9 160.2L8.1 161.3L8 160.5L9.6 159.4L8.3 158.8L10.6 158.9L10.8 154.9L12.1 156L12.8 155.1L13.4 155.7L20 155.1L21.4 156.3L24.5 156.4L25.8 154.9L30.9 153.4L30.9 155.4L33.4 155.7L37.1 153.6L35.7 153.1L35.6 151.9L36.8 150.2L38.9 151.1L41.6 150.3L44.5 150.4L45.2 151.1L45.4 150.3L46.1 150.9L47.3 149.9Z" },
    { name: "Haryana", bbox: [74.2, 75.7, 34.8, 38.8], d: "M99.7 75.7L104.1 78.1L103.6 79.6L104.6 80.6L107.4 80.8L107.2 81.6L108 81L108.9 81.9L107 85.1L105.4 85.8L103.7 89.1L103.7 97.1L104.8 99.6L101.7 100.6L101.6 102.7L100.5 103.4L101 104.3L103.2 104.2L104.2 105.5L106.1 104.3L107.6 105.4L108.3 111L105 113L102.8 112.6L103.2 113.5L102.3 113.5L102 114.5L101 114L101.9 108.7L100.8 107.7L97.2 110.8L97.2 109.9L96.3 109.8L96.5 108.5L94.4 108.2L95 110L93.2 109.7L93 110.4L93.7 112.3L90.8 112L90.4 111.2L91.6 109.5L90.5 109.3L92.3 108.5L90.4 106L88.7 105.5L86.3 103L85.3 99.3L85.8 98.3L84.1 96.7L84.5 95.3L81 95.6L78.3 93.6L75.6 94.5L74.9 93L75.8 92.1L75.7 89.4L74.2 88.9L75.1 88L74.8 87L76.2 87.5L77.9 86.5L80 88.1L81.1 87.4L81.1 88.7L82.1 88.3L82.7 89.4L81.9 90.4L82.6 91.8L85.1 88.7L86.4 89.5L88.7 88.5L91.7 89.4L93.9 88L93.1 87.3L94.1 85.1L93.5 84.5L94.8 85.1L95.8 84L96.3 85.2L97.9 85.4L98.3 83.9L97.3 83.2L99.2 82.4L99.7 81.1L101.6 81.7L99.7 75.7Z" },
    { name: "Himachal Pradesh", bbox: [86.5, 47.6, 38.0, 34.2], d: "M100.2 47.6L101.4 50L103.9 50.6L106 52.6L110.3 50.7L113.3 55.4L117.6 53.3L117.8 54.9L116.6 56.3L118.4 56.3L119.3 57.4L118.4 59.4L120.1 59.8L120.1 60.9L122.1 62.4L121.2 64.9L122.7 67L121.3 68.2L124.6 73L123.2 73.1L122.3 71.9L118.7 72L117.5 70.9L112.2 72.5L110 77.2L111.4 80L108.7 81.8L103.7 79.8L104.1 78.1L101.3 75.6L98 74.3L98.3 71.8L96 71L95.3 69.1L94.5 70.6L93.2 70.7L90.1 63L86.5 61.4L87.5 60.4L87 59.6L90.5 57.3L89.6 56.3L90.3 53.3L88.9 51.7L91.1 51.6L95.6 48.2L98.2 48.5L100.2 47.6Z" },
    { name: "Jammu & Kashmir", bbox: [66.4, 20.4, 64.3, 38.7], d: "M112.4 21.3L114.7 20.7L113.4 22.2L116.2 30.1L119.8 31.1L124.4 34.4L124.1 35.8L121.3 37.5L122.2 41.2L121.4 42.5L125.4 47.7L129.2 48.3L128.5 50.7L130.6 53.4L130.7 55.1L128.1 56.6L126.9 56.3L125.8 57.9L124.4 58.3L122.2 56.7L121.8 54L116.9 56.7L117.6 53.3L113.3 55.4L110.3 50.7L106 52.6L103.9 50.6L101.4 50L99.9 47.3L99.4 48.2L95.6 48.2L90.6 51.8L89.1 51.2L90.4 54.7L85.7 59.1L80.9 56.6L76.8 56.6L76.1 55.1L76.7 52.3L74.9 53.5L72.5 51.4L72.9 50.2L69.1 48L71.1 44.9L68.5 41.8L71.4 40L71.9 38.7L71.4 37.9L67.7 37.8L68.7 35.2L67.9 34.1L66.4 33.9L68.4 31.5L68.5 30L70.6 30.1L73.2 28.8L88.4 32.2L96.5 28.9L98.8 29.3L99.6 27.3L102.3 27.1L102.6 25.9L104.1 25.7L111.5 20.4L112.4 21.3Z" },
    { name: "Jharkhand", bbox: [172.7, 142.2, 51.7, 40.6], d: "M220.1 142.2L222.3 143.4L222.3 145.3L224.5 147.6L222.7 149.2L223.6 149.7L223.3 151.1L223.7 151.3L223.1 151.8L222.2 151.4L222.8 152.5L222.6 153.5L222 154.8L220.7 155.5L221.3 156.6L220 156.5L220.4 156.9L220 157.4L219.1 157L219.3 157.9L218.5 158.3L218.7 158.6L216.3 157.9L216.9 159.6L216.4 159.5L216.3 160.5L215.1 160L215.5 160.6L215 160.9L212.5 159.8L212.3 160.6L211.3 160.4L211.3 162.2L207.4 162.8L205.8 165.4L204.1 164.7L204.1 163.6L203 163.4L202.6 163.8L203 164.5L200.9 165L201.3 166L200.6 168.1L201.6 168.8L202.9 168.7L204.9 170.5L208.5 170.6L207.3 171.3L207.6 171.6L207.1 173.1L209.4 174.3L209.7 175.5L211 175.5L211.4 176.6L210.9 177L211.9 177.6L211.7 178.5L212.4 179.4L211.3 179.2L211.4 179.8L210.8 179.9L208.1 178.3L207.3 178.8L205.6 177.1L203.7 176.6L202.9 175.6L202 176.9L202.6 177.3L202.4 178.3L203 178.7L202.2 179.5L202.8 180.2L201.4 182.8L199.8 182.5L200.1 181.5L200.6 181.5L200.3 181.1L199 181.8L195.8 180.5L193.9 182.4L192.4 181.2L191.1 181.4L192.6 178.9L192.1 176.7L190.2 177.4L186.1 177.4L185 178.2L183.5 178.4L180.3 176.1L181.1 174.8L182.7 174.4L182.8 173.6L184.4 172L184.6 171.1L184.4 170.7L182.7 170.7L182.4 170.1L181.9 170.8L181.7 169.4L180.6 168.7L181 166.4L179.9 165.8L180.3 162.8L179.6 162.9L179.5 163.6L177.7 163.2L176.9 160.6L175.4 160L174.8 158.1L172.7 157.2L173.6 155.2L173.3 154.6L174.1 154L173.6 153.5L173.5 152.4L178.8 152L180.2 150.7L181.5 152.6L181.9 151.9L182.2 152.3L182.3 151.7L183.6 151.6L183.9 152.4L183.5 153L185.7 155L186 153.9L187.6 153.7L189.1 152L189.5 153L190 152.8L190.2 153.9L192.2 153.1L192.4 153.8L194.5 152.1L197.1 152.1L197.8 151.2L198.8 151.4L198.6 150.2L199.6 148.5L201.1 148.8L201.9 149.6L203.1 149L202.9 149.5L203.9 149.9L204 151.2L206.1 151.4L205.6 152.9L207.5 154L208.1 152.2L209.2 151.1L209.9 151.7L211.1 151L211.4 151.6L212.6 151.9L212.8 150.7L214.2 151.1L214.5 148.6L215.3 148.1L215.6 145.6L216.9 145.3L217.2 143.7L218.8 144.1L219.1 142.7L219.6 143L220.1 142.2Z" },
    { name: "Karnataka", bbox: [69.6, 225.5, 50.3, 82.0], d: "M105 225.5L106.9 225.7L106.4 226.7L109.1 227.1L108.4 229.8L109.6 230.8L107.3 235.4L110 236.4L108 237.3L106.6 239.8L107.9 242.3L107 246.4L107.5 247.4L105 248.8L109 250.9L107.8 251.4L108 255.3L104.4 255L102.6 256.4L103.8 258.5L102.7 258.8L102 260.5L104.2 263.3L104.2 264.5L103.2 266.4L99.8 265.5L99.7 266.8L100.9 267.1L99.7 271.2L100.9 272.8L102.1 272.7L101.1 273.7L101.7 275.6L103.5 275.8L104.1 274.3L105.5 274.4L106.6 276.1L106.7 274.5L107.9 275.3L107.9 276.6L106.2 276.9L106.8 277.2L106 278.1L107.2 278.8L106.8 279.8L105.8 278.1L104 278.5L102.6 277.8L102.6 276.3L101.2 276.5L102.8 279.3L102.3 281.5L104.2 281.3L104.3 279.4L104.4 280.1L107.1 280.4L107.7 282.3L109.6 281.1L110.2 281.6L111.5 279.2L113.2 279L112.9 280.6L113.9 279.8L114.8 280.3L114.4 282.8L115.2 282.6L115.5 283.7L117.8 283.5L117.6 286.6L119.9 287.3L118.2 290.8L118.2 291.3L118.6 291.7L118.5 292.2L117.3 291.3L115.9 293.4L111.5 292.1L110.5 294.4L108.9 294.5L109.3 297.5L107.5 300L110.4 300.4L110.9 301.1L109.8 303.1L107.8 303.2L107 305.4L105.1 304.8L103.6 305.8L102.4 304.8L101.2 305L100.6 307.5L97.5 307.1L96.8 306L95.8 306.4L95.8 305.4L92.4 304.2L92.4 302.8L89.7 303.1L89 301.5L87.5 301.3L84.8 299L84.2 297.5L84.7 296.4L83.9 296.9L83.1 295.9L83.8 295.4L80.6 294.5L80 292.9L78.6 293.3L76 280.2L74.6 278.1L73.3 271.8L72.7 271.6L72.9 272.1L72.4 272.2L71.8 269.5L70 268.8L70.4 268.3L70.1 267.6L72 266.8L72.6 264.2L71.8 263.3L72.8 262.9L71.8 258.5L70.1 258.3L71.5 257L73 257.1L74.2 253.9L73.1 253.8L74.5 253.2L74.6 251.6L72.7 251.1L73.1 249.7L71.8 248.5L72.1 247.9L73.3 248.1L74.3 246.5L75.4 247.8L76.7 247.1L76.8 245.8L79.3 245.2L79.4 243.1L81.1 243L82.5 244.3L83.3 242.9L87.6 242.9L87.5 239.3L86.5 237.8L87.2 236.7L89 238L90 237.4L90.5 238.5L92.6 238L93.2 238.8L94 237.9L95.5 238.7L94.9 235.3L96.7 234.5L97.1 233.3L98.9 234.2L100 232.5L99.5 231.6L101.4 231.4L101.9 228.2L103.6 228.6L105 225.5Z" },
    { name: "Kerala", bbox: [78.6, 292.9, 28.1, 53.7], d: "M80.1 292.9L80.6 294.5L83.8 295.4L83.1 295.8L83.9 296.9L84.7 296.4L84.2 297.5L84.8 299L86.5 300.6L89 301.5L89.9 303.1L92.4 302.8L92.5 304.3L95.8 305.4L96.1 306.8L93.7 307.6L93.9 308.9L97.2 310.2L96.3 312.2L99.3 311.9L98.9 312.7L100.1 313.9L98.5 315.3L101.2 317.2L100.9 318.8L100.2 318.9L100.4 322.9L102 323.9L104.8 322.3L105.5 323.9L104.5 325.3L105.3 326.8L104.1 331.1L106.2 331.3L106.8 332.4L103.8 338.3L105 340L104.1 341.5L105.3 343.9L104.4 344.5L104.1 346.6L102.1 345.8L97.3 339.6L95 333.4L93.9 326.8L94.4 328.4L94.8 327.9L94.8 328.3L94.8 328.7L95.1 329.9L94.8 327.9L95.1 328.5L95.4 328.6L95.2 328.8L95.2 330L95.7 330.3L95.3 331.1L95.2 332.1L96.6 332.3L96.8 332L95.9 331.6L95.4 328L94.8 327.7L94.6 327.2L94.7 327L94.6 327.2L94.6 327.3L94.2 326L94 326L94.2 325.4L93.5 324.6L93.6 325.3L93.8 325.7L93.7 325.6L93.9 326L93.8 326.2L93.9 326.2L93.9 326.4L93.9 326.5L93.9 326.7L94 326.7L93.7 326.7L92 319.9L90.2 316.9L89.7 312.7L87 308.7L85.7 304.8L85.2 305.2L83.4 303.1L84.1 303.3L84.2 303.1L84.4 303.4L84.6 303.4L84.3 302.9L83.1 302.3L83.8 302.3L83.5 301.2L84.6 300.8L82.6 301.1L82.7 302.1L82.3 302.3L82.6 301.6L78.6 293.4L80.1 292.9Z" },
    { name: "Madhya Pradesh", bbox: [69.5, 124.0, 97.5, 69.5], d: "M117.5 124L119.8 125.3L121.4 124.8L124.5 126.2L124.4 127.5L126.1 130.3L124 132.7L124.6 133.4L123.1 136.8L121.8 137.4L122.4 138.9L118.3 139.6L116.8 141.9L118.4 144.9L117.1 145.3L117.1 146.4L115.3 148.1L116.5 150.4L115.9 152.1L117.7 155.1L119.1 153.7L122.3 156.2L124.2 154.2L123.3 150.7L121.8 151.1L122.2 148.6L120.4 146.8L119.8 143.3L118.2 142.9L120.7 141.1L122 142.1L122.5 141.2L121.9 141.2L121.6 140.4L122.8 141.2L123.3 139.7L124.4 141.9L123.2 141.7L122.2 142.8L122.9 143.7L123.2 142.3L124.1 142.2L123.2 144.5L124.6 144L124.7 143.1L124.9 144.7L125.6 144.1L126 145.1L127.7 145L127.7 143.4L128.5 143.8L127.5 143L128 142.3L128.5 143.2L128.7 142.9L130.1 143.2L129.1 145L130.1 145.4L130.9 144.3L134.1 145.2L134 143.5L138.6 141.3L140.5 144.3L138.9 145.6L139.2 146.4L141.2 145.9L141 145.2L142.5 145.5L142.3 145.1L142.4 144.5L143.2 145.7L144.4 145.7L143.5 144.8L144.9 145.1L145.5 144.1L144.7 147.1L147.7 147L148.3 147.7L149.2 147.2L149.9 144.4L152.2 145.5L153.2 144.1L153.6 145.7L156.9 146.3L157.5 148.4L160.2 148.5L159.9 149.5L160.7 149.1L161.3 151L162.5 151.2L162.7 149.9L163.9 150.6L165.3 150L166.9 151.2L165.9 151.7L166.5 154.9L165.3 156.8L167 158.8L165 160.3L163.5 161L157.1 159.9L155.9 160.7L154.2 159.3L153.5 159.7L154.5 161.7L153.2 163.3L153.6 164.3L157.1 164L157.7 165.4L160.1 166.5L159.7 168.7L157.3 169.5L157.3 170.9L155.4 171.9L155.4 174.4L153.7 175.9L151.3 177.1L150.5 176.1L148.1 177.1L146.9 181.6L145.8 181L144.8 185.4L143.7 185.9L143.1 190.4L140.2 189.9L138.6 187L134.8 188.1L132.8 187.2L130.6 187.9L130 186.3L127.2 185.7L127.1 186.6L123.6 187.3L123.9 188.6L118.3 188.4L117.7 187L112.8 189.8L108.9 190L107.8 189.9L107 188L109.1 187.9L108.4 186L107.7 185.1L105.5 185.2L100.1 187.2L100 188.8L98.2 190.4L98.2 192.1L96.7 192L95.4 193.5L93.2 193.4L92.3 189.9L82.6 189.5L79 186.8L75.2 186.2L73.9 182.1L72.2 183.2L70.6 183L70.1 182.2L71 181.4L69.8 178.1L71.1 178.5L72.3 177.7L71.1 176.7L70.4 177.4L69.5 175.9L70.7 176.2L71.9 174.7L73.2 174.7L74.3 172.1L72.6 169.6L77.3 167.9L74.7 166.5L75.8 164.9L79.4 162.8L79.1 159.9L80 158L78.9 155.3L77.4 155L78.5 152.8L76.9 152.3L78.1 150.3L77.9 148.9L78.9 150.5L80.3 149.1L78.4 148.9L78.2 146.8L80.6 148.1L81.9 145.9L84 145.9L83 147.7L84.7 148L83.5 148.6L82.4 147.5L82.5 149.7L89.4 149.6L90.2 152.9L88.9 152.7L88.2 153.5L89.3 155.4L88.4 156.7L89.4 157.5L87.9 158.8L85.8 157.8L85.2 159.4L86.6 160.8L87.7 161.3L87.9 159.6L88.8 160.2L91 159.2L90.8 158.1L92.7 157.3L93.3 154.4L93.6 155.8L96.5 155.6L97.1 156.4L98.9 155L99 156.3L101.2 156.8L101.7 155.9L100.3 152L101.4 151.9L102 152.9L103.1 151.6L102.7 149.9L100.2 148.6L101.8 147.9L100.7 146.3L106.8 145L106.4 141.4L105.5 141.3L104.6 142.7L99.8 142.7L97.5 141.1L96.6 137.8L97.8 135.9L99.5 135.5L103.7 131.5L111.4 127.7L112.3 126.5L114.4 126.2L114.7 124.8L117.5 124Z" },
    { name: "Maharashtra", bbox: [54.0, 182.0, 91.7, 77.1], d: "M73.8 182L75.6 186.4L79 186.8L83.5 189.7L92.3 189.9L92.7 192.9L94.4 193.5L98.2 192.1L98.2 190.4L100 188.8L100.1 187.2L105.5 185.2L107.7 185.1L108.4 186L109.1 187.9L107 188L107.8 189.9L108.9 190L112.8 189.8L117.7 187L118.3 188.4L123.9 188.6L123.6 187.3L127.1 186.6L127.2 185.7L130 186.3L130.6 187.9L132.8 187.2L134.8 188.1L138.6 187L140.2 189.9L143.2 190.7L140.6 193.2L142.2 198.2L141.1 199L142.7 199.2L142.6 202.4L140 203.5L140.1 204.7L141.8 205.6L141.5 207.2L140.3 207.2L141.3 208L140.1 208.9L141.8 208.6L143 211.1L145.7 212.8L144.5 213.3L145.1 214.1L144.1 215L142.5 214.7L142.1 213.6L141 214.4L138.7 218.6L139.6 220.7L137 222.3L134.6 220.4L135 218.1L134.2 217.2L135.1 216.4L135.4 213.6L133.4 211.3L129.8 212.4L127.3 211L126.6 212.9L124.1 211.8L124.3 210.6L123 210.5L122.9 209.3L119 208.9L116.9 207.4L117.6 209L116.5 210.4L116.9 212.9L115.5 213.5L115.4 215.6L112.9 214.3L111.9 214.8L111.8 217.3L110.8 218.1L112.8 220.5L110.5 222.3L110.6 223.7L109 223.8L108.2 225.3L108.7 226.7L106.4 226.7L106.9 225.7L105.9 225L103.6 228.6L101.9 228.2L101.4 231.4L99.5 231.6L100 232.5L98.9 234.2L97.1 233.3L96.7 234.5L94.9 235.3L95.5 238.7L94 237.9L93.2 238.8L92.6 238L90.5 238.5L90 237.4L89 238L87.2 236.7L86.5 237.8L87.5 239.3L87.6 242.9L83.3 242.9L82.5 244.3L81.1 243L79.4 243.1L79.3 245.2L76.8 245.8L76.7 247.1L75.4 247.8L74.3 246.5L73.3 248.1L72 247.9L73.1 249.7L72.7 251.2L74.7 252L74.4 253.4L73.1 253.8L74.2 253.9L73 257.1L71.5 257L69.3 259.1L67.6 256.9L65.4 257.7L64.4 255.5L62.9 253.7L62.4 249.5L61.4 248.2L62.2 247.8L61.4 247.2L60.7 242.1L61.1 242.3L61.4 241.9L60 238.8L60.6 238.7L59.7 237.5L59.3 232.4L58.2 231.1L58.4 229.9L57.1 227.8L57.5 227L58.8 228.6L58.8 226.5L58.3 226.8L58.2 227.2L56.9 226.1L56.2 222L56.4 220.7L57.7 220.7L56.8 219.6L57.4 218.7L57.6 218.8L58 218.7L58.2 218.5L58.2 218.4L57.4 217.7L55.7 219.7L56 216.2L55.6 216.8L55.4 216.4L55.6 216.3L55.6 216L56.1 215.4L56.1 215.2L55.4 216.1L55.5 212.1L54.7 211.9L54 208.1L54.4 206.9L55.1 207.3L54.9 204.8L56.5 203.7L59.9 205.8L61.3 203.9L62.6 204L62.2 201.7L63.4 199.9L62.3 198.6L63 197.8L65.3 199.7L68.4 197.5L67.9 194.6L66.5 194.3L66.2 193L65.2 193.1L64.4 192.4L67 192.3L68.5 189.6L72.7 187.9L67.4 188.5L66.6 186.9L67.8 186L66.9 184.5L73.8 182Z" },
    { name: "Manipur", bbox: [280.1, 138.6, 19.7, 21.5], d: "M297.9 138.6L297.7 140.2L299.1 140.9L298 143.8L299.8 144.8L299.8 146.1L295.1 154.3L293.3 160.2L289.5 159.2L288.8 158.3L286 159L284.3 157.1L283.2 158.1L283.1 157.4L281.5 157.9L280.1 157L281.6 148.7L282.6 148.7L284.9 143.2L285.7 142.7L287.1 144L289.7 139.6L291.7 139.2L294.9 140.5L297.9 138.6Z" },
    { name: "Meghalaya", bbox: [245.2, 133.1, 33.0, 12.9], d: "M267.6 133.1L268.4 134.4L272.6 133.5L271 135.1L271.8 135.5L271 138.3L273.5 137.4L275.6 139.7L276.5 139.3L275.6 140.8L278 142.4L278.2 143.8L275.1 144.7L274 146L270.1 144.1L265.3 144.9L261.2 143.9L252 144.7L245.2 142.9L245.6 139.9L247.2 139.1L245.8 137.5L248.3 134.9L252.3 134.2L252.7 135.6L253.5 134.9L254 135.6L257.5 135L258.5 135.7L258.1 136.5L260.3 136.1L260.6 137.7L261.8 136.3L263.1 136.3L264 135.9L263.4 135.9L264.5 134L265.6 135.5L266.3 133.7L267.6 133.1Z" },
    { name: "Mizoram", bbox: [272.1, 152.1, 13.2, 30.9], d: "M278.2 153.4L280.7 153.7L280.1 157L284.1 157.8L285.3 162.2L284.8 168.7L283.7 170.3L281.9 169.8L282.3 171.4L281.4 173.9L282.7 179.3L282.1 180.3L280.9 180L280.5 182.6L279.9 182L279.4 183L277.2 180.6L276 182.7L275.1 174.3L273.4 171.2L273.8 167.4L272.1 160.6L272.9 159.5L272.6 155.4L274 155.4L274.4 156.8L277.8 152.1L278.2 153.4Z" },
    { name: "Nagaland", bbox: [284.1, 121.9, 21.2, 22.0], d: "M304.8 121.9L305.3 126.2L303.4 128.9L304.1 129.7L304 133.1L304.7 133.4L302.9 135.5L303.2 137.2L301.6 139.6L298.5 140.8L297.7 140.2L297.9 138L295 140.5L291.7 139.2L289.7 139.6L287.2 143.9L286 143.5L285.5 141.2L284.1 139.8L289 134.8L289.2 136.6L291.3 135.4L291.6 132.3L294.6 127.7L295 128.8L296.7 126.4L299.9 125.1L301.8 123L302.9 123.3L304.8 121.9Z" },
    { name: "Odisha", bbox: [151.1, 176.0, 67.8, 56.7], d: "M203.4 176L207.3 178.8L208.1 178.3L210.5 179.8L210.5 180.7L213.3 181.5L214 184L216.2 182.9L216.6 184.8L218.8 185.7L219 187.1L214.8 188.2L211.6 192.1L213.3 196.5L211.7 197.1L210.9 199L214.1 197.9L210.7 200.7L211.1 202.4L207.6 204.5L208 204.5L207.6 205L207.6 205.1L207.7 205.2L207.7 205L207.9 204.9L208.1 204.4L208.7 204L208.3 204.4L207.9 205.1L207.4 205.7L207.1 205.7L206.8 206.7L205.7 205.7L205.7 205.8L205.5 205.6L205.4 205.7L205.3 205.8L205.1 206.1L206.3 206.7L206 207L206.5 207L201.4 208.4L196 210.9L188.9 217.1L187.6 216.5L186.8 218.2L186.5 217.6L184.9 218.2L185 219.4L183.7 221L179 220.7L176.1 216.6L175 218.3L174.2 217.6L174.2 219.1L172.5 218.5L173.5 220.4L171.4 221.8L170.6 221.1L169.2 222.8L170.1 223.9L169.3 225.1L169.7 225.9L168 226.1L166.9 225.1L165 227.7L163.3 224L162 225.5L161.7 226.6L162.4 226.7L161.4 228.1L162 228.8L161 230.6L158.3 229.7L153.7 232.6L151.1 232.7L152.7 227.3L155.2 226.3L157.4 223.7L156.7 222.6L158.9 221.9L160.7 219.5L159.8 216.9L160 213.4L158.2 212.4L158.7 209L156.3 207.5L156.5 206L157.3 205.2L158.3 206.3L160.6 206.4L161.8 208.4L162.9 207.6L164.6 208L164.5 209.1L165.8 208.4L165.9 206.5L162.3 205.7L162.8 201.3L161.6 199.8L161.8 195.8L163.1 196.5L165.1 192.6L168.6 192.3L170.5 193.2L172.1 189.9L173.6 190.2L172.8 188.5L173.4 187L174.5 186.9L173.8 186.3L174.3 185L175.6 184.3L175 182L176.1 179.9L180.3 178L180.2 176.1L183.5 178.4L192.1 176.7L192.6 178.9L191.2 181.5L192.4 181.2L193.9 182.4L195.4 180.5L199 181.8L200.3 181.1L199.8 182.5L201.4 182.8L203 178.7L202 176.7L203.4 176Z" },
    { name: "Punjab", bbox: [67.6, 55.5, 34.0, 36.4], d: "M89.8 55.5L90.5 57.4L87 59.6L87.5 60.4L86.5 61.4L90.1 63L93.2 70.7L94.5 70.6L95.3 69.1L96 71L98.2 71.7L98 74.3L100.7 76.9L98.9 77.4L100.8 78.2L101.6 81.7L99.7 81.1L99.2 82.4L97.3 83.2L98.3 83.9L97.9 85.4L96.3 85.2L95.8 84L94.8 85.1L93.5 84.5L94.1 85.1L93.1 87.3L93.9 88L91.7 89.4L88.7 88.5L86.4 89.5L85.1 88.7L82.6 91.8L81.9 90.4L82.7 89.4L82.1 88.3L81.1 88.7L81.1 87.4L80 88.1L77.9 86.5L76.1 87.6L67.8 86.8L68.6 84.2L67.6 81.8L75.2 73.6L76.7 73.3L74.6 72.7L76.1 68.9L75.3 68.4L74.7 65.7L75.6 63.8L79.2 61.6L82.8 61.4L84.1 59.6L83.7 58.3L85.4 58.3L85.7 59.1L89.8 55.5Z" },
    { name: "Rajasthan", bbox: [18.7, 84.1, 97.7, 85.6], d: "M67.8 86.7L74.8 87.1L75.1 88L74.2 88.9L75.7 89.4L75.8 92.1L74.9 93L75.6 94.5L78.3 93.6L81 95.6L84.5 95.3L84.1 96.7L85.8 98.3L85.3 99.3L86.3 103L88.7 105.5L90.4 106L92.3 108.5L90.5 109.3L91.6 109.5L90.4 111.2L90.8 112L93.7 112.3L93 110.4L93.2 109.7L95 110L94.4 108.2L96.5 108.5L96.3 109.8L97.2 109.9L97.2 110.8L100.2 107.8L101.2 107.9L101.9 108.7L101.3 114.5L103.2 113.5L102.8 112.6L105.6 112.8L106.1 116L107.2 117.6L109.2 118.3L109.8 120L107.9 121.3L110.8 122.1L107.1 124L107.3 125.4L107.9 124.2L110.7 123.1L113.7 124.1L114.8 122.9L116.4 123.3L115.5 124.9L114.6 124.8L114.4 126.2L112.3 126.5L111.4 127.7L103.7 131.5L99.5 135.5L97.8 135.9L96.6 137.8L97.5 141.1L99.8 142.7L104.6 142.7L105.5 141.3L106.4 141.4L106.8 145L100.7 146.3L101.8 147.9L100.2 148.6L102.7 149.9L103.1 151.6L102 152.9L101.4 151.9L100.3 152L101.7 155.9L101.2 156.8L99 156.3L98.9 155L97.1 156.4L96.5 155.6L93.6 155.8L93.3 154.4L92.7 157.3L90.8 158.1L91 159.2L88.8 160.2L87.9 159.6L87.7 161.3L86.6 160.8L85.2 159.4L85.8 157.8L87.9 158.8L89.4 157.5L88.4 156.7L89.3 155.4L88.2 153.5L88.9 152.7L90.2 152.9L89.4 149.6L82.5 149.7L82.4 147.5L83.5 148.6L84.7 148L83 147.7L84 145.9L81.9 145.9L80.6 148.1L78.4 146.7L78.4 148.9L80.3 149.4L78.9 150.5L77.9 148.9L78.1 150.3L76.9 152.3L78.5 152.8L77.4 155L78.9 155.3L80 158L79.1 159.9L79.4 162.8L75.8 164.9L74.7 166.5L77.3 167.9L72.6 169.6L68.7 165.9L67.8 166.4L67.1 165L64.9 165L65.2 162.9L63.6 163L63.5 162L61.9 161L62.6 159.2L62 156.9L60.6 158.3L58.8 156.2L60.4 154L58.8 153.7L58.9 152.5L57 154.5L54.9 154.1L54.5 152.9L52.8 152.3L51.9 153.5L51.7 152.3L49.5 151.4L50.7 151L48.6 151L47.3 149.9L46.1 150.9L45.4 150.3L45.2 151.1L44.5 150.4L38.9 151.1L36.9 150.4L34.4 144.7L32 141.7L31.9 138L27.6 138L25.5 135.1L26.3 127.8L22.4 127.3L18.7 124.7L19.9 120.3L24.7 115.7L26.2 112.4L28.6 110.3L30.7 110.2L32.9 113.8L34.3 114L45.6 110.9L46 108.9L48.8 106.1L51 101.2L57.2 98.1L60.9 91.7L62.2 87.1L68.6 84.1L67.8 86.7Z" },
    { name: "Sikkim", bbox: [224.9, 109.2, 9.9, 12.2], d: "M231.9 109.2L234 110.2L234.6 111.7L233.3 115.6L234.8 119L232.9 120.8L231 120.1L229.6 121.4L225.8 120.8L224.9 119.8L225.3 116.5L227 112.4L226.1 111L231.9 109.2Z" },
    { name: "Tamil Nadu", bbox: [93.7, 284.1, 45.8, 65.4], d: "M135.6 284.1L139.4 286L139.3 285.3L139.4 285.2L139.4 285.1L139.6 287.1L138.6 293.1L137.5 296.8L135.9 298.3L133.9 303.1L132.8 303.5L133 302.6L131.8 302.7L132.7 303.7L131.9 304L133.5 304.7L133 307.6L134.1 314.7L132.8 314.6L132.4 315.4L134.1 316.6L134.4 322.8L133.9 323.1L132.9 323.1L133.3 322.8L131.6 322L131.4 322.6L130.7 322.7L132 322.9L132.1 322.8L132.2 322.9L132.8 323.1L130.5 322.7L131.2 322.4L130.7 322.2L127.9 323.3L127.2 324.7L127.6 325.9L123.5 332.5L125 334.6L126.7 335L122.8 335.2L117.6 337.3L115.4 339.8L115.2 341.1L115.7 340.9L116 341.4L114.7 342.6L114.2 346L108.8 348.8L108.5 349.5L105.9 348.9L103.4 346.8L105.3 344L104.1 341.5L105 340L103.8 338.3L106.8 332.4L106.2 331.3L104.1 331.1L105.3 326.8L104.5 325.3L105.5 323.9L104.8 322.3L102 323.9L100.4 322.9L100.2 318.9L100.9 318.8L101.2 317.2L98.5 315.3L100.1 313.9L98.9 312.7L99.3 311.9L96.3 312.2L97.2 310.2L93.9 308.9L93.7 307.6L96.8 306L97.5 307.1L100.6 307.5L101.2 305L102.4 304.8L103.6 305.8L105.1 304.8L107 305.4L107.8 303.2L109.8 303.1L110.9 301.1L107.5 299.5L109.1 298.1L108.9 294.5L110.5 294.4L111.5 292.1L112.6 291.9L113.3 292.9L114 292.3L115.9 293.4L115.6 294.2L118.5 295.1L121.3 289.7L123.2 289.4L123.3 290.2L123.8 290.2L124.4 289.5L126.3 290.3L127 288.8L128 289.2L129.3 288.2L128.8 286.8L129.4 286.5L131.1 287.5L132.1 287L132.9 288.1L132.6 287.1L134.9 286.4L136.1 284.6L135.6 284.1Z" },
    { name: "Tripura", bbox: [259.9, 152.1, 13.0, 18.9], d: "M271.3 152.1L272.3 153.7L271.6 155.4L272.9 156.1L272.8 160L271.7 162.5L271.3 161.5L270.1 162.7L268.8 161.7L269 164.6L266.7 167.2L267.4 169.3L265 171.1L262.8 167L262.8 169.7L262.1 169.3L259.9 161.5L260.6 161.5L261.3 158.6L262.3 158.7L262.3 157.1L264.8 157.4L265.6 155.6L266.6 156.7L266.4 155.4L268.2 156.7L268.4 154.4L270.6 153.8L271.3 152.1Z" },
    { name: "Uttar Pradesh", bbox: [103.3, 81.5, 83.9, 78.4], d: "M108.9 81.5L112.7 83.4L110.2 87.9L111.2 90.2L113 89.9L113.4 91.8L117.2 88.8L118.1 89.1L120.2 91.7L123.8 92.9L121.4 94.6L123 95.3L123.5 96.6L126.1 96.8L126.4 98.1L128.6 98.8L129.2 100.1L133.2 99.7L133.3 100.7L134.1 100.3L135.4 101.8L137.1 100.5L141.5 103.8L141.4 102.4L142.1 102.1L149.2 106.1L150.4 108.8L151.8 108.5L156.7 112.1L158.8 111.3L163 114.3L165.9 113.7L166.2 116.4L171.2 117L172.7 118.4L173.5 116.6L176 116.8L179.3 118.5L180.8 123.7L182.9 124.1L182.8 125.5L184.9 126.9L181.2 126.7L180.8 127.9L179.2 128.2L179.2 129L182.2 129.9L182 131.4L180.4 131.5L180.3 132.3L182.1 134.5L186.1 135.9L187.3 137.7L185.7 138.3L183.9 137.5L183.4 138.5L181.3 137.8L178.4 141.2L172.9 144.2L173.1 148L175.1 150.9L173.5 152.4L174.1 154L171.2 159.3L168.4 159.9L165.4 156.9L166.5 154.9L165.9 153.8L165.9 151.7L166.9 151.8L166.5 150.7L162.8 149.9L162.5 151.2L161.3 151L160.7 149.1L159.9 149.5L160.2 148.5L157.5 148.4L156.9 146.3L153.6 145.7L153.2 144.1L152.2 145.5L149.9 144.4L149.2 147.2L148.3 147.7L147.7 147L144.7 147.1L145.5 144.1L144.9 145.1L143.5 144.8L144.4 145.7L143.2 145.7L142.4 144.5L142.5 145.5L138.8 146.1L140.5 144.3L138.6 141.3L134 143.5L134.1 145.2L130.9 144.3L130.1 145.4L129.1 145L130.1 143.2L128.5 143.2L127.9 142.3L128 144.8L126.1 145.1L125.6 144.1L124.9 144.7L124.7 143.1L124.6 144L123.2 144.4L124.1 142.2L123.2 142.3L122.9 143.7L122.2 142.8L123.2 141.7L124.4 141.9L123.5 141L123.8 139.7L122.7 140.3L123 140.8L122.8 141.2L121.6 140.4L122.5 141.2L122 142.1L120.7 141.1L118.2 142.9L119.8 143.3L120.4 146.8L122.2 148.6L121.8 151.1L123.3 150.7L124.2 154.2L122.3 156.2L119.1 153.7L118 155.1L117.3 154.7L117.5 153.8L115.9 152L116.5 150.4L115.3 148.1L117.1 146.4L117.1 145.3L118.4 144.9L116.8 141.9L118.3 139.6L122.4 138.9L121.8 137.4L123.1 136.8L124.6 133.4L124 132.7L126 130.6L126 129.1L124.4 127.5L124.5 126.2L121.4 124.8L119.8 125.3L117.4 123.9L115.8 124.4L115.9 123L113.7 124.1L110.7 123.1L107.1 125.2L107.1 124L110.6 122.5L110.8 122.1L108.1 121.6L109.8 120L109.2 118.3L107.2 117.6L105.8 115.1L105.4 112.7L108.3 111L107.6 109.4L108.4 107.4L105.6 103.7L106 101.8L104.5 100.8L103.3 91.2L104.5 87.3L107 85.1L108.9 81.5Z" },
    { name: "Uttarakhand", bbox: [108.6, 68.8, 38.5, 33.0], d: "M125.1 68.8L129.2 73.9L131.1 75.1L134.1 74.7L138.2 77.2L138.1 79.5L142.2 80.6L147.1 83.4L139.9 89.4L140.3 91.3L138.5 93.1L139.1 95.9L137.4 97.2L135.6 101.8L134.1 100.3L133.3 100.7L133.2 99.7L129.2 100.1L128.6 98.8L126.4 98.1L126.1 96.8L123.5 96.6L123 95.3L121.4 94.6L123.8 92.9L120.2 91.7L118.8 89.4L117.2 88.8L113.4 91.8L113 89.9L111.2 90.2L110.2 87.9L112.7 83.4L108.6 81.4L111.4 80L110 77.2L112.2 72.5L117.5 70.9L118.7 72L122.3 71.9L124 73.1L124.6 73L123.8 70.5L125.1 68.8Z" },
    { name: "West Bengal", bbox: [200.6, 119.8, 45.0, 68.1], d: "M224.9 187.4L225 187.6L224.9 187.5L224.9 187.4ZM230.3 187.2L230.7 187.5L230.7 187.9L230.1 187.7L230.3 187.2ZM226.6 187.3L226.9 187.4L226.8 187.7L226.6 187.3ZM234 187.1L234.5 187.3L234.8 187.7L234.1 187.8L234 187.1ZM232.9 187.5L232.9 187.1L233.2 187.2L233.1 187.3L233.1 187.5L232.9 187.5ZM230.7 186.7L231.3 187.2L230.9 187.6L230.7 187.4L230.8 187.3L230.9 187.2L230.9 187.1L230.4 187.2L230.7 186.7ZM234.7 186.5L234.7 186.6L234.6 186.5L234.7 186.5ZM233.3 186.6L233.6 187.3L233.1 187.5L233.2 187.2L232.9 186.7L233.3 186.6ZM235.5 186.7L235.8 187L235.4 187L235.4 186.3L235.4 186.4L235.5 186.6L235.5 186.7ZM231.9 186.4L231.8 186.6L231.9 186.3L231.9 186.4ZM231.1 186.1L231.3 186.5L231.5 186.9L231.4 187L230.9 186.7L231.1 186.4L231.1 186.1ZM231.3 186L231.5 186.2L231.3 186.5L231.2 186.2L231.3 186.1L231.3 186ZM235.6 186L235.7 186.6L236.2 187.1L235.5 186.7L235.5 186.4L235.3 186L235.6 186ZM233.7 185.9L233.6 186.5L232.9 186.2L233.2 186.2L233.7 185.9ZM228.1 186L228.7 186.6L228.3 187.1L228.3 186.3L228.1 186ZM229.8 185.9L230 186.3L229.7 187L229.4 186.2L229.8 185.9ZM232.5 185.8L232.6 186.2L233.1 186.6L232.8 186.7L232.4 186.2L232.5 185.8ZM227 185.7L226.9 186.2L227.3 186.7L227.1 187L227.1 187.2L226.8 186.2L227 185.7ZM236.5 185.7L236.9 186.7L236.4 187L236.2 186.8L236.2 186.1L236.1 186L236 185.9L236.5 185.7ZM236 186.6L235.9 185.8L236.1 185.8L236 185.9L236 186.6ZM230.8 185.6L231.3 186.1L231.2 186.2L231.1 185.9L230.9 185.7L230.8 185.7L230.9 186.8L230.5 185.9L230.8 185.6ZM227 185.7L226.9 185.6L227 185.6L227 185.7ZM234.6 185.5L235.2 186.1L235 186.8L234.5 186.1L234.6 185.5ZM229.3 185.6L229.3 186.5L229.6 186.9L229.2 187.3L229.2 185.8L228.9 185.7L229.3 185.6ZM227.2 185.3L228.2 186.3L228 187.6L227.2 187L227.4 186.8L227.3 186.4L226.9 186.1L227.2 185.3ZM235.1 185.3L235.5 185.5L235.7 185.5L235.5 185.7L235.7 185.9L235 185.8L235.1 185.3ZM228.6 185.3L228.9 185.3L228.8 185.4L228.8 185.6L228.8 185.7L229.2 185.8L228.8 186.2L228.5 185.9L228.6 185.7L228.6 185.3ZM235.9 185.4L236.2 185.3L236.5 185.7L236.1 185.8L236.1 185.6L235.9 185.4ZM233.2 186L234.4 185.3L234.2 187L233.8 185.9L233.2 186ZM228.8 185.4L229.1 185.5L228.8 185.6L228.8 185.4ZM226.9 185.2L227 185.3L226.9 185.3L226.9 185.2ZM231.2 185.7L231.3 185.4L231.6 185.7L231.2 185.7ZM228.1 185.3L227.8 185.7L228 185.1L228.1 185.3ZM230.4 185L230.3 185L230.4 184.9L230.4 185ZM235.3 185.3L236 185L235.8 185.1L235.8 185.2L235.9 185.4L236 185.7L235.9 185.8L235.7 185.4L235.3 185.3ZM231.5 184.9L231.8 185.5L231.5 185.9L231.7 185.6L231.3 185.3L231.5 184.9ZM227.7 184.9L227.9 185L227.9 185.2L227.7 184.9ZM226.8 184.9L226.7 184.9L226.8 184.8L226.8 184.9ZM229.9 184.9L229.9 185.6L229.6 185.9L229.5 185.2L229.9 184.9ZM232.7 184.7L232.8 185.1L233.2 185.3L233.1 185.4L233.1 185.6L233.4 185.7L232.9 185.8L233.2 186.1L232.9 186.2L233.1 186.4L233.1 186.5L232.7 186.1L232.5 185.5L232.7 184.7ZM226.6 184.8L226.7 184.8L226.6 184.9L226.6 184.8ZM230.8 184.7L231.1 185.6L230.8 185.5L230.5 185.8L230.8 184.7ZM229 185.1L229.5 184.8L229.7 184.8L229.4 185.2L229.5 185.8L229 185.1ZM236 185L236.1 184.7L236.1 185.3L235.9 185.2L236 185ZM233.1 184.6L233.1 185.1L232.9 185L233.1 184.6ZM233.9 184.5L234 185.2L233.5 185.4L233.9 184.5ZM233.5 185.5L233.1 185.2L233.3 185L233.5 184.5L233.5 185.5ZM234.9 184.5L235.2 184.6L235.1 184.6L235.1 184.7L235.1 184.8L235 184.9L234.9 185.3L234.7 185.4L234.9 184.5ZM229.8 184.6L230.3 184.7L229.8 184.7L229.8 184.6ZM235.1 184.4L235.4 184.5L235.6 184.6L235.2 184.9L235.2 185L235.4 185.1L235 185.2L234.9 185.3L235.2 184.6L235 184.4L235.1 184.4ZM231.3 184.2L231.6 184.4L231.5 184.6L231.6 184.8L231.3 184.2ZM230.5 184.3L230.6 184.3L230.6 184.4L230.5 184.3ZM228.2 184.4L228.7 184.1L228.6 184.5L228.8 184.8L229 185L228.6 185.3L228.5 185.5L228.6 185.7L228.3 185.9L228.2 184.9L227.6 184.7L228.2 184.4ZM234 185L234.3 184.1L234.5 184.2L234.5 184.3L234.6 184.8L234.7 185.1L234.7 185.4L234.9 185.7L234 185ZM226.3 183.9L226.6 185.5L226 186.9L225.2 186.3L226.3 183.9ZM233.4 184L233.6 183.9L233.5 184L234 184.1L233.6 184.9L233.5 184.5L233.3 184.5L233.5 184.1L233.4 184ZM235.6 183.7L236.2 184.4L235.5 185.1L235.2 185L235.6 184.7L235.6 183.7ZM231.7 183.6L231.8 184L232 184L231.9 185L231.7 184.4L231.4 184.1L231.7 183.6ZM233.8 183.6L234.1 183.8L234 184L233.7 184L233.8 183.8L233.8 183.6ZM231 183.6L231.1 184.1L230.9 184.6L230.7 184.2L230.8 184.1L230.9 183.8L230.9 183.7L230.8 183.6L231 183.6ZM229.5 183.5L229.5 183.6L229.4 183.6L229.5 183.5ZM229.7 183.5L230.2 184.1L229.7 184.6L229.9 184.9L229.1 184.4L229.7 183.5ZM232.7 183.5L233.4 184.1L233.3 184.2L233.2 185L233.1 184.6L232.6 184.7L232.8 184.4L232.5 184.3L232.7 183.5ZM226 183.5L226 183.8L225.9 183.6L226 183.5ZM230.2 183.5L230.2 183.7L230.1 183.6L230.2 183.5ZM231.7 183.6L232.2 183.5L231.8 184L231.7 183.6ZM226 183.4L226.4 183.4L226.2 183.6L226 183.4ZM234.1 183.4L234.7 183.4L234.9 183.3L235.6 184L235.4 184.2L235.4 184L235.3 183.8L235.2 183.8L235.3 184.3L235.2 184.2L235 184.1L234.9 183.8L234.8 183.9L235 184.2L235.2 184.2L234.6 184.7L234.5 184.2L233.9 183.3L234.1 183.4ZM233.4 184L232.9 183.4L233.6 183.4L233.7 183.8L233.4 184ZM226.5 183.3L226.7 183.2L226.6 183.4L226.5 183.3ZM232.9 183.3L233.1 182.9L233.6 183.3L232.9 183.3ZM233.2 182.3L233.1 182.5L233 182.6L233.2 182.3ZM232.1 182.2L232.7 182.4L232.3 183.1L231.7 182.9L232.1 182.2ZM226.3 182.1L225.7 183.2L225.3 183.5L225.6 182.5L226.3 182.1ZM233.2 182.2L234.8 182.3L234.8 183.2L233.1 182.9L233.7 182.8L233.2 182.2ZM233.2 182.1L233.4 181.8L233.4 182L233.6 182L233.2 182.1ZM234.8 181.9L234.7 182.2L234.2 181.9L234.7 181.8L234.6 181.7L234.8 181.9ZM236.1 181.8L236.7 182.4L236.5 183.2L235.9 183L236.2 182.4L235.6 182.5L236.1 181.8ZM231.8 181.7L231.8 181.8L231.7 181.7L231.8 181.7ZM233.4 181.9L234 181.8L234 182.1L233.4 181.9ZM234.2 181.5L234.4 181.6L234.7 181.8L234.3 181.9L234.1 182.1L234.2 181.7L233.9 181.6L234 181.6L234.2 181.5ZM234.7 181.3L234.7 181.7L234.4 181.6L234.4 181.4L234.6 181.4L234.7 181.3ZM232.4 181.4L232.6 181.3L232.5 181.5L232.4 181.4ZM233.1 181.7L233.8 181.4L234 181.4L234.1 181.6L233.1 181.7ZM233.8 180.9L234.2 181L234.1 181.3L234.4 181.4L234.2 181.4L234.1 181.5L233.9 181.1L233.7 181.4L233.8 180.9ZM234.2 180.4L234.8 180.6L234.9 181.3L234 180.9L234.3 180.7L234.2 180.4ZM235.3 180.1L235.7 180.9L235 181.6L235 182.1L235.3 182.4L235.2 181.7L235.5 181.7L235.4 181.8L235.6 181.9L235.6 182.5L236 182.7L235.8 183L236 183.6L234.9 182.5L234.8 181.6L235.2 180.9L234.7 180.4L235 180.5L235.3 180.1ZM235.9 180L236.1 180.6L236.4 180.8L236 181L236.3 181.8L236.2 181.8L236.2 181.7L236.2 181.5L236.1 181.5L235.6 181.9L235.9 180ZM232.5 179.9L233.5 180.4L233 180.8L232.3 181.4L232.8 182.3L232.1 182.1L231.8 181.1L232.5 179.9ZM234.1 180.1L234.2 180.1L234.2 179.9L234.3 180L234.1 180.4L234.3 180.7L232.6 181.6L234.1 180.4L234.1 180.3L234 179.9L234.1 180.1ZM234.9 180L235.4 180L235.1 180.3L234.9 180ZM233.8 179L233.6 179.7L233.7 179.9L233.9 180.1L234 180.1L234 180.4L233.1 180L233.8 179ZM234.2 178L235.2 178.8L235.4 179.7L234.9 179.8L234.6 179.2L234.5 179.1L234.4 179.2L234.4 179.1L234.2 178.9L234.1 178.9L234.4 179.2L234.6 179.2L234.9 179.8L234.8 180L235 180.4L234.7 180.3L234.5 180.3L234.4 180.1L234.6 180L234.6 179.9L234.1 179.8L234.5 179.4L234.1 179.8L234.1 179.9L234.2 179.9L234.6 179.9L234.6 180L234 179.9L233.9 179.9L233.9 180L233.7 179.7L234 179.4L233.8 179L233.7 179L233.8 178.6L233.7 178.4L234.2 178ZM235.7 177.8L236.1 178.8L235.8 179L236.9 180.5L236.6 180.9L236.1 179.9L235.3 179.3L235.6 177.7L235.5 177.5L235.7 177.8ZM234.3 177.6L234.5 177.6L234.5 177.8L234.7 178.4L234.3 177.6ZM233.4 176.4L233.8 176.6L233.8 176.9L234 177L233.9 177.2L234 177.2L233.9 177.2L233.7 177.1L233.7 176.9L233.4 176.4ZM234.4 175.9L234.7 176.8L234.8 177.4L235 177.6L234.6 177.9L234.7 177.9L234.7 178L234.5 177.8L234.6 177.6L234.3 177.3L234.4 176.5L234.3 176.4L234.1 176.3L234.3 176.3L234.4 176.1L234.4 176L234.4 175.9ZM235.1 175.6L235.2 175.7L235.1 175.7L235.1 175.6ZM235 175.6L235.9 177.2L235.5 177.5L235.4 178L235.2 177.4L235.2 178.7L234.7 177.8L235.1 177.7L235.1 177.5L234.8 177.4L235 177.3L234.7 176.8L235 175.6ZM235.2 174.9L235.2 175L235.1 174.9L235.2 174.9ZM226.2 120.9L229.6 121.4L231.3 120.1L233.7 120.8L234.4 121.1L234.5 123L235 122.4L235.5 123.3L236.2 123.1L237.3 124.7L240.1 124L241 124.7L243 125L242.9 125.8L245.4 126L245.5 129L244.3 130.9L243.8 130.8L243.6 131.8L244 131.9L243.6 132.1L244 132.3L243.5 132.5L243.5 131.7L243 131.7L243.2 132.3L242.5 132.5L242.9 133L242.5 133.2L243.1 133.7L242.6 133.6L242 134.8L240.7 133.9L239.8 134.3L237.7 132.8L236.9 129.6L235.5 128.8L235 130L236.7 131.3L235.5 131.5L234.6 130.9L234.2 131.6L233.1 130.2L232.6 130.4L231.7 128.7L230.9 128.9L229.6 127.8L229.4 126.8L228.9 127.3L228.5 128.7L228.7 129.1L228.8 128.6L230.1 128.9L230.6 130.1L229.8 129.9L228.7 131L228.7 131.8L226.8 132.7L226.8 134.1L225.7 135.5L226.1 136.8L227.8 136.7L229.8 138.5L229.7 139.2L230.8 140.3L232.5 140.8L233.8 140.2L234.1 142.1L236 142.9L235 144.4L234.2 143.9L233.7 144.3L232.6 143.9L229.7 144L229.8 146L229.2 147.1L228.6 147.1L228.6 147.7L228.4 148L227.7 147.9L227.3 146.9L226.3 147.2L226.7 148.1L224.9 150.4L226.4 152.3L228.5 153.8L232.9 155.1L232.5 157L232.8 158.5L233.3 158.6L232.9 159.4L231.2 160.1L231 162.7L233 164.6L233.6 164.5L233.1 166.7L232.5 166.8L232.8 167.4L235.8 167.9L234.4 169.3L234.2 170.4L235.5 172.3L235 173.3L235.3 174.5L234.8 174.3L234.4 174.4L234.4 174.1L234.2 173.9L233.8 173.9L233.8 173.5L233.8 173.4L233.8 173.5L233.9 173.5L234 173.5L234.1 173.6L234.2 173.5L234.2 173.4L233.7 173.4L233.7 173.6L233.8 173.9L234.3 174.1L234.4 174.4L234.9 174.3L235.1 175L235.4 175.1L235.2 175.6L234.7 175.6L234.4 175.8L234.1 176.3L234.2 177.2L233.3 175.7L233.3 176.2L232.6 176L232.4 176.1L232.4 176L232.3 176L232.3 175.9L232.2 175.8L232.3 175.5L232.3 175.3L232.2 175.8L232.4 176.1L233.4 176.3L233.7 177.1L233.9 177.2L234.2 177.2L234.5 178.1L234.2 178L233.9 178L232.9 180.1L232.6 179.9L232.2 179.8L231.8 179.8L232.1 179.5L232.4 178.9L232.4 178.5L232.2 178.3L231.8 179.7L231.9 179.9L232.2 180L231.6 181.1L231.5 180.5L231.1 180.1L231.5 180.5L231.4 180.8L231.6 181.1L231.7 181.7L231.8 181.8L231.8 181.9L231.5 182.1L231.5 181.8L231.4 181.6L231.4 181.5L231.4 181.6L231.4 181.7L231.5 181.8L231.4 182.1L231.6 182.2L231.5 183.4L231.2 183.7L230.8 182.7L231.1 183.6L230.8 183.6L230.6 184.2L230.2 183.9L230.6 183.4L230.6 183.2L230.6 183.1L230.2 182.8L230.5 182.5L230.7 182.7L230.8 182.6L230.9 182.4L230.9 182.1L230.9 182L230.2 182.8L230.5 183.4L230.1 183.5L230 183.7L230 182.9L229.9 182.8L229.7 182.8L229.9 182.3L229.7 182.5L229.7 182.8L230 182.9L229.9 183.4L229.4 183.5L229.3 183.8L229 183.6L229.3 183.4L229.1 182.8L228.9 182.8L229.1 184.8L228.7 184.5L228.9 183.6L228.8 183.5L228.7 183.3L228.7 184.1L227.7 183.8L228.2 184.2L227.6 184.7L227.6 184.8L227.7 184.9L227.9 185.3L227.5 184.8L227.9 185.3L227.8 185.6L226.6 183.8L226.7 183.3L226.5 182.9L227.2 181.5L227 180.4L225.5 179.9L225.9 178.7L225.3 179.8L224.6 179.5L224.2 177.5L223.9 177.2L223.5 177.1L224.1 178L224.1 179.3L224.5 179.8L224.8 180L226.3 180.2L226.9 181.2L225.4 182.2L225.1 181.6L224.7 181.2L224.3 181.2L225.3 182.3L224 184.8L222.4 186.1L219 187.1L218.6 185.3L216.5 184.6L216.2 182.9L215.5 182.7L214.7 184.1L214 184L213.8 181.9L211.8 181.3L211.3 180.6L210.5 180.7L210.5 179.8L211.4 179.8L211.3 179.2L212.4 179.4L212.4 178.9L211.7 178.5L211.9 177.6L211 177.3L210.8 176.7L211.4 176.4L211 175.5L209.7 175.5L209.4 174.3L207.1 173.1L207.6 171.6L207.3 171.3L208.3 171.1L208.5 170.6L204.8 170.5L202.9 168.7L201.6 168.8L200.6 168.1L200.6 167.2L201.3 166L201 164.8L203 164.5L202.9 163.4L204.1 163.6L204.1 164.7L205.8 165.4L207.4 162.8L211.3 162.2L211.3 160.4L212.3 160.6L212.5 159.8L215 160.9L215.5 160.6L215.1 160L216.3 160.5L216.4 159.5L216.9 159.6L216.3 157.9L218.7 158.6L218.5 158.3L219.3 157.9L219.1 157L220 157.4L220.4 156.9L220 156.5L221.3 156.5L220.7 155.5L222 154.8L222.6 153.5L222.8 152.5L222.2 151.4L223.1 151.8L223.7 151.3L223.3 151.1L223.6 149.7L222.7 149.2L224.5 147.6L222.2 145.2L222.4 143.8L222.9 144L223.2 143.1L222.1 141.5L223.9 140L225.1 140.6L225.6 140.4L225 139.4L225.3 138.1L223.6 137.2L223.8 136.2L222.8 135.9L222.6 135.4L223 133.9L224.4 133.4L224.3 132.6L225.5 132.3L228 130.2L226.7 128.5L227.3 127.8L225.9 128L226.9 125.1L226.3 122.6L224.7 121.1L224.9 119.8L226.2 120.9Z" },
    ],
  };
}