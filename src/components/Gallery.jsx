import { useEffect, useRef, useState } from "react";
import trophyVideo from "../assets/trophy.mp4";

// assets ki saari gallery photos (gallery1, gallery2 ...) apne aap aa jayengi
const files = import.meta.glob("../assets/gallery*.{png,jpg,jpeg,jfif,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});
const photos = Object.keys(files)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .map((key) => files[key]);

const css = `
@keyframes gUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: none; } }
@keyframes gZoom { from { opacity: 0; transform: scale(.85); } to { opacity: 1; transform: none; } }
.g-up { animation: gUp .9s ease both; }
.g-zoom { animation: gZoom .35s ease both; }
@media (prefers-reduced-motion: reduce) { .g-up, .g-zoom { animation: none; } }
`;

// scroll karne par element dheere se upar aata hai
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 motion-reduce:transition-none ${
        seen ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function Gallery() {
  const [active, setActive] = useState(null); // khuli hui photo ka number

  const move = (step) =>
    setActive((i) => (i + step + photos.length) % photos.length);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  const arrowCls =
    "absolute top-1/2 z-10 h-11 w-11 -translate-y-1/2 rounded-full bg-white/15 text-2xl text-white transition hover:bg-lime-300 hover:text-green-950";

  return (
    <div className="overflow-hidden bg-gradient-to-b from-green-50 via-white to-lime-50 px-5 pb-16 pt-28 lg:px-16 lg:pt-36">
      <style>{css}</style>

      <div className="mx-auto max-w-[1160px]">
        {/* heading + trophy */}
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="g-up">
            <h1 className="text-[clamp(23px,3.1vw,41px)] font-bold leading-[1.15] tracking-tight text-[#0f1f17]">
              Moments That{" "}
              <span className="bg-gradient-to-r from-green-700 to-lime-600 bg-clip-text text-transparent">
                Power Us.
              </span>
            </h1>
            <p className="mt-3 max-w-md text-[15px] leading-7 text-slate-600">
              Our people, our products and the milestones we are proud of. A
              look at life at Omni Power.
            </p>
          </div>

          <div className="g-up relative mx-auto w-fit" style={{ animationDelay: ".2s" }}>
            {/* tedha green card, hover par seedha */}
            <div className="group relative">
              <span className="absolute inset-0 -rotate-6 rounded-3xl bg-gradient-to-br from-lime-300 to-green-600 transition-transform duration-700 group-hover:rotate-0" />
              <video
                src={trophyVideo}
                autoPlay
                muted
                loop
                playsInline
                aria-label="Omni Power trophy video"
                className="relative max-h-[480px] w-auto max-w-full rotate-2 rounded-3xl border-4 border-white shadow-2xl shadow-green-900/20 transition-transform duration-700 group-hover:rotate-0"
              />
              <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-green-800 shadow-lg">
                🏆 A proud moment
              </span>
            </div>
          </div>
        </div>

        {/* photos */}
        <div className="mt-16 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {photos.map((src, i) => (
            <Reveal key={src} delay={(i % 3) * 150} className="mb-5 break-inside-avoid">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Photo ${i + 1} badi karke dekhein`}
                className="group relative block w-full overflow-hidden rounded-[18px_56px_18px_56px] border-4 border-white shadow-lg shadow-green-900/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <img
                  src={src}
                  alt={`Omni Power gallery ${i + 1}`}
                  loading="lazy"
                  className="block w-full transition-transform duration-700 group-hover:scale-110"
                />
                {/* hover par green parda aur plus */}
                <span className="absolute inset-0 flex items-center justify-center bg-green-900/50 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="flex h-12 w-12 scale-50 items-center justify-center rounded-full bg-lime-300 text-2xl text-green-950 transition-transform duration-500 group-hover:rotate-90 group-hover:scale-100">
                    +
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* badi photo (lightbox) */}
      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
        >
          <img
            key={active}
            src={photos[active]}
            alt={`Omni Power gallery ${active + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="g-zoom max-h-[85vh] max-w-full rounded-2xl object-contain"
          />
          <button type="button" aria-label="Band karein" onClick={() => setActive(null)} className="absolute right-4 top-4 h-11 w-11 rounded-full bg-white/15 text-2xl text-white hover:bg-white/30">
            ×
          </button>
          <button type="button" aria-label="Pichli photo" onClick={(e) => { e.stopPropagation(); move(-1); }} className={`left-3 ${arrowCls}`}>
            ‹
          </button>
          <button type="button" aria-label="Agli photo" onClick={(e) => { e.stopPropagation(); move(1); }} className={`right-3 ${arrowCls}`}>
            ›
          </button>
          <p className="absolute bottom-4 text-sm text-white/80">
            {active + 1} / {photos.length}
          </p>
        </div>
      )}
    </div>
  );
}