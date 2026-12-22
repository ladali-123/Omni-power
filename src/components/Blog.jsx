import { useEffect, useRef, useState } from "react";

/* ====== APNE BLOG POSTS YAHAN DAALO ======
   image: public folder ka path (jaise "/blog/blog-1.jpg") ya import ki hui image.
   Image na ho ya load na ho to green gradient cover apne aap dikhega. */
const posts = [
  {
    category: "Battery Guide",
    date: "June 2026",
    title: "LFP vs NMC: Which Lithium Battery Is Right for Your Electric Scooter?",
    excerpt:
      "Both chemistries power today's e-scooters, but they differ in life, safety and cost. Here is how to pick the right one for your daily ride.",
    href: "/blog/lfp-vs-nmc",
    image: "/blog/blog-1.jpg",
    c1: "#15803d",
    c2: "#4ade80",
  },
  {
    category: "Maintenance",
    date: "May 2026",
    title: "7 Simple Habits That Make Your EV Battery Last Years Longer",
    excerpt:
      "Charging routines, temperature and storage all affect battery health. Follow these easy habits to protect your investment and your range.",
    href: "/blog/battery-life-tips",
    image: "/blog/blog-2.jpg",
    c1: "#0f766e",
    c2: "#2dd4bf",
  },
  {
    category: "Technology",
    date: "April 2026",
    title: "Why Smart BMS Protection Matters for Every Electric Scooter Rider",
    excerpt:
      "A Smart BMS guards against overcharge, overheating and short circuits. Learn what it does and why it is the heart of a safe battery pack.",
    href: "/blog/smart-bms",
    image: "/blog/blog-3.jpg",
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
      className={`pointer-events-none absolute inset-x-0 z-0 top-0 h-10 w-full sm:h-16`}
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

/* image, ya image na mile to green gradient cover */
function Cover({ post }) {
  const [failed, setFailed] = useState(!post.image);
  return (
    <div className="relative h-44 overflow-hidden sm:h-48">
      {failed ? (
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
          style={{
            background: `radial-gradient(circle at 20% 20%, ${post.c2}88 0%, transparent 55%), linear-gradient(135deg, ${post.c1}, ${post.c2})`,
          }}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />
          <Icon className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 text-white/40">
            <rect x="2" y="7" width="18" height="10" rx="2" />
            <path d="M22 11v2" />
            <path d="M6 11v2M10 11v2" />
          </Icon>
        </div>
      ) : (
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 to-transparent" />
      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold tracking-wide text-green-800 shadow-sm backdrop-blur">
        {post.category}
      </span>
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
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-lime-300/30 blur-3xl" />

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
          {posts.map((p, idx) => (
            <a
              key={p.title}
              href={p.href}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/80 bg-white/80 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-green-700/15"
              style={{
                opacity: seen ? 1 : 0,
                transform: seen ? undefined : "translateY(18px)",
                transition: `opacity .6s ease ${idx * 120}ms, transform .6s ease ${idx * 120}ms, box-shadow .3s`,
              }}
            >
              <Cover post={p} />

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-3 text-xs text-neutral-500">
                  <span className="flex items-center gap-1.5">
                    <Icon className="h-3.5 w-3.5">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <path d="M16 2v4M8 2v4M3 10h18" />
                    </Icon>
                    {p.date}
                  </span>
                </div>

                <h3 className="mt-3 line-clamp-2 text-[17px] font-bold leading-snug text-neutral-900 transition-colors group-hover:text-green-700">
                  {p.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-neutral-600">{p.excerpt}</p>

                <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-green-700">
                  Read More
                  <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
              </div>

              {/* bottom accent line */}
              <span
                className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                style={{ background: `linear-gradient(90deg, ${p.c1}, ${p.c2})` }}
              />
            </a>
          ))}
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