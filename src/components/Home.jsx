import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import battery1 from "../assets/battery1.png";
import battery2 from "../assets/battery2.png";

const slides = [
  {
    pill: "LFP Battery",
    tag: "48V – 72V · LFP · LONG LIFE",
    title: ["Safe Power for", "Every Scooter"],
    desc: "LFP packs built for heavy daily use, with a smart BMS and a long cycle life.",
    badge: "LFP Scooter Battery",
    stat: "1 Year Support",
    color: "#16a34a", dark: "#15803d", tint: "#f0fdf4", img: battery1,
  },
  {
    pill: "NMC Battery",
    tag: "48V – 72V · NMC · HIGH DENSITY",
    title: ["Light Weight,", "More Pickup"],
    desc: "Compact NMC packs that deliver strong pickup in a lighter, smaller body.",
    badge: "NMC Scooter Battery",
    stat: "Custom Ah Available",
    color: "#0d9488", dark: "#0f766e", tint: "#f0fdfa", img: battery2,
  },
  {
    pill: "48V · 30Ah",
    tag: "48V / 30Ah · DAILY RIDER",
    title: ["Everyday Rides,", "Zero Worry"],
    desc: "A reliable 48V pack for city commutes and daily running.",
    badge: "48V / 30Ah",
    stat: "70 – 80 km Range",
    color: "#65a30d", dark: "#4d7c0f", tint: "#f7fee7", img: battery1,
  },
  {
    pill: "60V · 30Ah",
    tag: "60V / 30Ah · EXTENDED RANGE",
    title: ["Go Further", "On One Charge"],
    desc: "More voltage for longer rides and steadier power on every road.",
    badge: "60V / 30Ah",
    stat: "90 – 100 km Range",
    color: "#ea580c", dark: "#c2410c", tint: "#fff7ed", img: battery2,
  },
  {
    pill: "72V · 30Ah",
    tag: "72V / 30Ah · MAX PERFORMANCE",
    title: ["Maximum Range,", "Maximum Power"],
    desc: "Our top-range pack for riders who want the longest distance.",
    badge: "72V / 30Ah",
    stat: "110 – 120 km Range",
    color: "#7c3aed", dark: "#6d28d9", tint: "#f5f3ff", img: battery1,
  },
];

const trust = ["Smart BMS Protection", "Warranty Support", "Pan India Service"];

export default function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const s = slides[i];

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section
      className="relative min-h-screen overflow-hidden transition-colors duration-700"
      style={{ background: `linear-gradient(135deg, ${s.tint}, #ffffff 70%)` }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-4 pb-14 pl-8 pr-4 pt-32 lg:grid-cols-2 lg:gap-2 lg:pb-20 lg:pl-16 lg:pr-4 lg:pt-40">
        {/* LEFT */}
        <div key={i} className="fade-up">
          <p
            className="text-xs font-semibold tracking-[0.18em] transition-colors duration-700"
            style={{ color: s.color }}
          >
            {s.tag}
          </p>

          <h1 className="mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight text-neutral-900 md:text-5xl">
            {s.title[0]}
            <br />
            {s.title[1]}
          </h1>

          <div
            className="mt-5 h-1 w-16 rounded-full"
            style={{ background: `linear-gradient(90deg, ${s.dark}, ${s.color}80)` }}
          />

          <p className="mt-5 max-w-sm text-base leading-relaxed text-neutral-600">
            {s.desc}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/products" className="btn btn-solid" style={{ "--btn": s.dark, fontSize: 13 }}>
              View LFP &amp; NMC Battery →
            </Link>
            <Link to="/enquire" className="btn btn-outline" style={{ "--btn": s.dark, fontSize: 13 }}>
              Enquire Now
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs text-neutral-600">
            {trust.map((t) => (
              <span key={t} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.color }} />
                {t}
              </span>
            ))}
          </div>

          {/* 5 rounded pills */}
          <div className="mt-7 flex max-w-lg flex-wrap gap-2.5">
            {slides.map((x, idx) => {
              const active = idx === i;
              return (
                <button
                  key={x.pill}
                  type="button"
                  onClick={() => setI(idx)}
                  className="rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300"
                  style={
                    active
                      ? { background: s.dark, color: "#fff", borderColor: s.dark }
                      : { background: "rgba(255,255,255,.6)", color: "#525252", borderColor: "#e5e5e5" }
                  }
                >
                  {x.pill}
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT: mobile par sabse pehle */}
        <div className="relative order-first flex min-h-[340px] items-center justify-center lg:order-none lg:-ml-8 lg:min-h-0">
          {/* floating badge */}
          <div
            key={`b${i}`}
            className="fade-up absolute right-0 top-0 z-10 rounded-xl bg-white px-4 py-2.5 shadow-md"
          >
            <p className="text-xs font-bold text-neutral-900">{s.badge}</p>
            <p className="text-[11px] font-medium" style={{ color: s.color }}>
              {s.stat}
            </p>
          </div>

          {/* rings */}
          <div
            className="absolute h-[320px] w-[320px] rounded-full border transition-colors duration-700 md:h-[440px] md:w-[440px]"
            style={{ borderColor: `${s.color}33` }}
          />
          <div
            className="absolute h-[230px] w-[230px] rounded-full border transition-colors duration-700 md:h-[310px] md:w-[310px]"
            style={{ borderColor: `${s.color}22` }}
          />
          <div
            className="absolute h-56 w-56 rounded-full blur-3xl transition-colors duration-700 md:h-72 md:w-72"
            style={{ background: `${s.color}22` }}
          />

          {/* product image */}
          <img
            key={`i${i}`}
            src={s.img}
            alt={s.badge}
            className="fade-up floaty relative z-10 w-[88%] max-w-lg drop-shadow-2xl"
          />

          {/* orbiting ball */}
          <div className="orbit pointer-events-none absolute z-20 h-[320px] w-[320px] md:h-[440px] md:w-[440px]">
            <span
              className="absolute left-1/2 top-0 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-700"
              style={{ background: s.color, boxShadow: `0 0 12px 2px ${s.color}88` }}
            />
          </div>
        </div>
      </div>

      {/* dots */}
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setI(idx)}
            aria-label={`slide ${idx + 1}`}
            className="h-1.5 rounded-full transition-all duration-500"
            style={{ width: idx === i ? 28 : 6, background: idx === i ? s.color : "#d4d4d4" }}
          />
        ))}
      </div>

      {/* WhatsApp button */}
      <a
        href="https://wa.me/918069641162"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-xl text-white shadow-xl transition hover:scale-110"
      >
        💬
      </a>
    </section>
  );
}