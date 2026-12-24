import { useEffect, useRef, useState } from "react";
import nmc from "../assets/nmc.png";

/* ====== BLOG POSTS ======
   image: assets se import ki hui photo, ya art: "compare" | "care" | "bms"
   Blog likh lo to us post se  soon: true  hata do, card click hone lagega. */
const posts = [
  {
    title: "LFP vs NMC: Which Lithium Battery Is Right for Your Electric Scooter?",
    excerpt:
      "Both chemistries power today's e-scooters, but they differ in life, safety and cost. Here is how to pick the right one for your daily ride.",
    href: "/blog/lfp-vs-nmc",
    image: nmc,
    c1: "#15803d",
    c2: "#4ade80",
  },
  {
    title: "7 Simple Habits That Make Your EV Battery Last Years Longer",
    excerpt: "Easy charging and storage habits to protect your battery and your range.",
    href: "/blog/battery-life-tips",
    art: "care",
    soon: true,
    c1: "#0f766e",
    c2: "#2dd4bf",
  },
  {
    title: "Why Smart BMS Protection Matters for Every Electric Scooter Rider",
    excerpt: "How a Smart BMS guards your pack against overcharge, overheating and short circuits.",
    href: "/blog/smart-bms",
    art: "bms",
    soon: true,
    c1: "#4d7c0f",
    c2: "#a3e635",
  },
];
const VIEW_ALL_HREF = "/blog";

// upar wali wave ka rang = upar wale section ka bg
const TOP_COLOR = "#ffffff";
/* ========================================= */

const WAVE = "M0 0H1440V40C1320 70 1200 75 1080 55C900 25 780 20 600 45C420 70 220 70 0 35Z";

function Wave({ color }) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-10 w-full sm:h-16"
    >
      <path d={WAVE} fill={color} />
    </svg>
  );
}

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

const Icon = ({ children, className = "h-4 w-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const Arrow = ({ className }) => (
  <Icon className={className}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </Icon>
);

/* professional line art: patli lines, ek hi accent rang */
const ART = {
  // do discharge curves ka graph
  compare: (
    <g fill="none" strokeLinecap="round">
      <path d="M80 50V155H320" stroke="#fff" strokeOpacity=".35" />
      <path d="M80 80C120 98 150 96 210 99S290 106 320 140" stroke="#a3e635" strokeWidth="2.5" />
      <path d="M80 62C140 82 220 108 320 148" stroke="#fff" strokeOpacity=".7" strokeWidth="2" strokeDasharray="6 6" />
      <g fontSize="10" letterSpacing="2" stroke="none">
        <text x="290" y="100" fill="#a3e635">LFP</text>
        <text x="130" y="68" fill="#fff" fillOpacity=".7">NMC</text>
      </g>
    </g>
  ),
  // charge level ring
  care: (
    <g fill="none" strokeLinecap="round">
      <circle cx="200" cy="100" r="54" stroke="#fff" strokeOpacity=".15" strokeWidth="6" />
      <circle cx="200" cy="100" r="54" stroke="#a3e635" strokeWidth="6" strokeDasharray="272 340" transform="rotate(-90 200 100)" />
      <circle cx="200" cy="100" r="70" stroke="#fff" strokeOpacity=".2" strokeDasharray="2 8" />
      <path d="M205 74l-22 31h16l-4 21 22-31h-16z" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
    </g>
  ),
  // BMS chip aur circuit
  bms: (
    <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
      <path d="M165 85H120L100 65H60M165 115H120L100 135H60M235 85h45l20-20h40M235 115h45l20 20h40M165 100H80M235 100h85" strokeOpacity=".3" />
      <rect x="165" y="65" width="70" height="70" rx="8" strokeWidth="2" />
      <path d="M200 80l18 7v12c0 11-8 18-18 22-10-4-18-11-18-22V87zM192 100l6 6 11-12" stroke="#a3e635" strokeWidth="2" />
    </g>
  ),
};

/* SVG cover */
function Cover({ post }) {
  return (
    <div
      className="relative h-44 overflow-hidden sm:h-48"
      style={{ background: "linear-gradient(135deg, #0a0f0d, #0f2e1f)" }}
    >
      {post.image ? (
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <svg
          viewBox="0 0 400 200"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className="relative h-full w-full transition-transform duration-500 group-hover:scale-105"
        >
          <path d="M0 50H400M0 100H400M0 150H400M100 0V200M200 0V200M300 0V200" stroke="#fff" strokeOpacity=".05" />
          {ART[post.art]}
        </svg>
      )}
    </div>
  );
}

export default function Blog() {
  const [ref, seen] = useInView();

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-br from-green-100 via-lime-50 to-emerald-100 pb-12 pt-20 sm:pb-14 sm:pt-24 lg:pb-16 lg:pt-28"
    >
      {/* soft colour blobs */}
      <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-green-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-lime-200/30 blur-3xl" />

      <Wave color={TOP_COLOR} />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-24">
        {/* heading */}
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-green-600">
            LATEST FROM OMNI POWER
          </p>
          <h2 className="mt-3 text-[clamp(1.35rem,5vw,2.25rem)] font-extrabold tracking-tight text-neutral-900">
            Battery Insights &amp;{" "}
            <span className="bg-gradient-to-r from-green-700 to-lime-500 bg-clip-text text-transparent">
              Rider Updates
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-neutral-600 sm:text-base">
            Guides, tips and news to help you get more out of every charge.
          </p>
        </div>

        {/* cards */}
        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {posts.map((p, idx) => {
            const Card = p.soon ? "div" : "a"; // coming soon card click nahi hoga
            return (
              <Card
                key={p.title}
                href={p.soon ? undefined : p.href}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/80 bg-white/80 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-green-700/15"
                style={{
                  opacity: seen ? 1 : 0,
                  transform: seen ? undefined : "translateY(18px)",
                  transition: `opacity .6s ease ${idx * 120}ms, transform .6s ease ${idx * 120}ms, box-shadow .3s`,
                }}
              >
                <Cover post={p} />

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="line-clamp-2 text-[17px] font-bold leading-snug text-neutral-900 transition-colors group-hover:text-green-700">
                    {p.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-neutral-600">{p.excerpt}</p>

                  {p.soon ? (
                    <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-red-500">
                      <Icon className="h-4 w-4">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </Icon>
                      Coming Soon
                    </span>
                  ) : (
                    <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-green-700">
                      Read More
                      <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  )}
                </div>

                {/* bottom accent line */}
                <span
                  className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  style={{ background: `linear-gradient(90deg, ${p.c1}, ${p.c2})` }}
                />
              </Card>
            );
          })}
        </div>

        {/* view all */}
        <div className="mt-9 text-center">
          <a
            href={VIEW_ALL_HREF}
            className="group inline-flex items-center gap-2 rounded-full bg-green-700 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-green-700/20 transition-all hover:bg-green-800 hover:shadow-lg"
          >
            View All Articles
            <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}