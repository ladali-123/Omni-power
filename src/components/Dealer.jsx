import { useEffect, useMemo, useRef, useState } from "react";

import { MAP_VIEW, STATES } from "./dealerMapData";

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
  // Madhya Pradesh
  ["Bhopal", "Bhopal", "Madhya Pradesh", 23.26, 77.41],
  ["Jabalpur", "Jabalpur", "Madhya Pradesh", 23.18, 79.99],
  // Maharashtra
  ["Mumbai", "Mumbai", "Maharashtra", 19.08, 72.88],
  // Rajasthan
  ["Jaipur", "Jaipur", "Rajasthan", 26.91, 75.79],
  // Delhi
  ["Delhi", "Delhi", "Delhi", 28.61, 77.21],
];

// yahan abhi dealer NAHI hai, dealership available hai: [city, lat, lng]
const OPEN_CITIES = [
  ["Srinagar", 34.08, 74.8], ["Ludhiana", 30.9, 75.85], ["Dehradun", 30.32, 78.03],
  ["Jodhpur", 26.24, 73.02],
  ["Lucknow", 26.85, 80.95], ["Varanasi", 25.32, 82.97], ["Ahmedabad", 23.02, 72.57],
  ["Indore", 22.72, 75.86], 
  ["Raipur", 21.25, 81.63], ["Bhubaneswar", 20.3, 85.82], ["Nagpur", 21.15, 79.09],
  ["Hyderabad", 17.39, 78.49], ["Vijayawada", 16.51, 80.65],
  ["Bengaluru", 12.97, 77.59], ["Chennai", 13.08, 80.27], ["Kochi", 9.93, 76.27],
];

// state ke rang (sab green family me)
const COLORS = {
  Bihar: "#15803d",
  Jharkhand: "#65a30d",
  "West Bengal": "#0d9488",
  Assam: "#0e7490",
  "Madhya Pradesh": "#047857",
  Maharashtra: "#4d7c0f",
  Rajasthan: "#0f766e",
  Delhi: "#166534",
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

              {/* dealership available points */}
              {OPEN_CITIES.map(([city, lat, lng]) => {
                const [x, y] = proj(lat, lng);
                return (
                  <g key={city} transform={`translate(${x} ${y})`}>
                    <path d={PIN} fill="#d97706" stroke="#fff" strokeWidth="1.7" transform={`scale(${(11 * k) / 20}) translate(-12 -22)`} />
                    <text y={6 * k} textAnchor="middle" fontSize={5.2 * k} fontWeight="600" fill="#92400e" stroke="#fff" strokeWidth={1.8 * k} paintOrder="stroke">
                      {city}
                    </text>
                    <title>{`${city} · Dealership available`}</title>
                  </g>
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
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-600" />
                Dealership available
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
                { label: "States Reached", value: activeNames.length, suffix: "", sub: "Across India" },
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