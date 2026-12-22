import { useEffect, useRef, useState } from "react";

/* ====== APNE REAL REVIEWS YAHAN DAALO (abhi placeholder hain) ====== */
const reviews = [
  {
    quote:
      "The Omni Power e-rickshaw battery has transformed our fleet operations. Quick charging means our vehicles spend more time on the road and less time at the charging station.",
    name: "Rent Energies",
    role: "E-Rickshaw Fleet Operator",
  },
  {
    quote:
      "Purchased dual batteries for our dealership and the reliability has been outstanding. Our customers keep coming back for Omni Power products.",
    name: "Aakash Gupta",
    role: "Authorised Dealer, Patna",
  },
  {
    quote:
      "Using the e-scooter battery for multiple weeks now. The range on long rides is excellent and the charging is very quick.",
    name: "Sunil Bansal",
    role: "Daily Commuter",
  },
  {
    quote:
      "Service team reached our doorstep the same day and fixed the issue without any fuss. That kind of support is rare in this industry.",
    name: "Priya Sharma",
    role: "Delivery Fleet Owner",
  },
  {
    quote:
      "We switched our entire scooter line to Omni Power LFP packs. Smart BMS protection gives us confidence, and the quality has been consistent batch after batch.",
    name: "Rohit Verma",
    role: "OEM Partner",
  },
];

const AUTOPLAY_MS = 6000;
/* ==================================================================== */

const Stars = ({ className = "h-4 w-4" }) => (
  <div className="flex gap-0.5" aria-label="5 out of 5 stars">
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} viewBox="0 0 24 24" className={`${className} text-amber-400`} fill="currentColor" aria-hidden="true">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ))}
  </div>
);

const Chevron = ({ dir }) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={dir === "left" ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
  </svg>
);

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

export default function Testimonials() {
  const [ref, seen] = useInView();
  const n = reviews.length;
  const [index, setIndex] = useState(0);
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [paused, setPaused] = useState(false);
  const startX = useRef(0);

  const go = (i) => setIndex(((i % n) + n) % n);

  // autoplay
  useEffect(() => {
    if (paused || dragging || !seen) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % n), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused, dragging, seen, n]);

  // swipe / drag: sabhi teeno cards par chalta hai
  const moved = useRef(false);
  const onDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    startX.current = e.clientX;
    moved.current = false;
    setDx(0);
    setDragging(true);
  };
  const onMove = (e) => {
    if (!dragging) return;
    const d = e.clientX - startX.current;
    if (Math.abs(d) > 6) moved.current = true;
    setDx(d);
  };
  const onUp = () => {
    if (!dragging) return;
    if (dx < -40) go(index + 1);
    else if (dx > 40) go(index - 1);
    setDx(0);
    setDragging(false);
  };
  const swipe = {
    onPointerDown: onDown,
    onPointerMove: onMove,
    onPointerUp: onUp,
    onPointerCancel: onUp,
    onPointerLeave: onUp,
    onDragStart: (e) => e.preventDefault(),
  };

  return (
    <section ref={ref} className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
      <style>{`@keyframes tfade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
      <div className="pointer-events-none absolute -right-24 top-24 h-64 w-64 rounded-full bg-green-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-64 w-64 rounded-full bg-lime-100/70 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-24">
        {/* heading */}
        <div
          className="text-center"
          style={{
            opacity: seen ? 1 : 0,
            transform: seen ? "none" : "translateY(14px)",
            transition: "opacity .7s ease, transform .7s ease",
          }}
        >
          <p className="text-[11px] font-semibold tracking-[0.18em] text-green-600">CUSTOMER STORIES</p>
          <h2 className="mt-3 text-[clamp(1.35rem,5vw,2.25rem)] font-extrabold tracking-tight text-neutral-900">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-green-700 to-lime-500 bg-clip-text text-transparent">
              EV Pioneers
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-neutral-600 sm:text-base">
            Real feedback from riders, dealers and fleet owners who power their journey with Omni.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] lg:gap-x-6 lg:gap-y-5">
          {/* carousel */}
          <div
            className="order-1 min-w-0 lg:col-start-1 lg:row-start-1"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative h-full overflow-hidden rounded-3xl border border-green-100 bg-gradient-to-br from-green-50 via-white to-lime-50 shadow-sm">
              {/* watermark quote */}
              <svg
                viewBox="0 0 24 24"
                className="pointer-events-none absolute right-5 top-5 h-16 w-16 text-green-200/60 sm:h-20 sm:w-20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M9.5 5C6.5 5 4 7.5 4 10.5V19h7v-7H7.2c.2-1.7 1.3-2.9 2.8-3.4L9.5 5zm10 0c-3 0-5.5 2.5-5.5 5.5V19h7v-7h-3.8c.2-1.7 1.3-2.9 2.8-3.4L19.5 5z" />
              </svg>

              <div
                className="flex h-full cursor-grab select-none active:cursor-grabbing"
                style={{
                  touchAction: "pan-y",
                  transform: `translateX(calc(${-index * 100}% + ${dx}px))`,
                  transition: dragging ? "none" : "transform .55s cubic-bezier(.22,1,.36,1)",
                }}
                {...swipe}
              >
                {reviews.map((r, i) => (
                  <figure
                    key={r.name}
                    aria-hidden={i !== index}
                    className="relative flex w-full shrink-0 flex-col justify-center p-5 sm:p-7 lg:p-8"
                  >
                    <div>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-700 text-white shadow-md shadow-green-700/25">
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                          <path d="M9.5 5C6.5 5 4 7.5 4 10.5V19h7v-7H7.2c.2-1.7 1.3-2.9 2.8-3.4L9.5 5zm10 0c-3 0-5.5 2.5-5.5 5.5V19h7v-7h-3.8c.2-1.7 1.3-2.9 2.8-3.4L19.5 5z" />
                        </svg>
                      </span>
                      <div className="mt-4">
                        <Stars />
                      </div>
                      <blockquote className="mt-3 text-base font-medium leading-relaxed text-neutral-800 sm:text-[17px] lg:text-lg">
                        “{r.quote}”
                      </blockquote>
                    </div>

                    <figcaption className="mt-5 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-green-600 to-lime-400 text-base font-bold text-white">
                        {r.name.charAt(0)}
                      </span>
                      <span>
                        <span className="block text-sm font-bold text-neutral-900 sm:text-base">{r.name}</span>
                        <span className="block text-xs text-neutral-500 sm:text-sm">{r.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

          </div>

          {/* side reviews: next two, click to open */}
          <div
            className="order-3 grid min-w-0 cursor-grab select-none gap-3 active:cursor-grabbing sm:grid-cols-2 sm:gap-4 lg:col-start-2 lg:row-span-1 lg:row-start-1 lg:grid-cols-1 lg:grid-rows-2"
            style={{
              touchAction: "pan-y",
              transform: `translateX(${dx * 0.25}px)`,
              transition: dragging ? "none" : "transform .4s ease",
            }}
            onClickCapture={(e) => {
              if (moved.current) {
                e.preventDefault();
                e.stopPropagation();
                moved.current = false;
              }
            }}
            {...swipe}
          >
            {[1, 2].map((off) => {
              const i = (index + off) % n;
              const r = reviews[i];
              return (
                <button
                  key={r.name}
                  type="button"
                  onClick={() => go(i)}
                  style={{ animation: "tfade .5s ease both" }}
                  className="group flex flex-col justify-between rounded-2xl border border-green-100 bg-gradient-to-br from-white to-green-50/70 p-4 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-300 hover:shadow-lg hover:shadow-green-700/10 sm:p-5"
                >
                  <div>
                    <Stars className="h-3.5 w-3.5" />
                    <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-neutral-700">“{r.quote}”</p>
                  </div>
                  <div className="mt-2.5 flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-green-600 to-lime-400 text-sm font-bold text-white">
                      {r.name.charAt(0)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold text-neutral-900">{r.name}</span>
                      <span className="block truncate text-xs text-neutral-500">{r.role}</span>
                    </span>
                    <Chevron dir="right" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* pagination */}
          <div className="order-2 flex items-center justify-between gap-3 lg:col-start-1 lg:row-start-2">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-green-200 bg-white text-green-800 transition-colors hover:bg-green-700 hover:text-white"
            >
              <Chevron dir="left" />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                {reviews.map((r, i) => (
                  <button
                    key={r.name}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Go to review ${i + 1}`}
                    aria-current={i === index}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === index ? "w-8 bg-green-600" : "w-2 bg-green-200 hover:bg-green-300"
                    }`}
                  />
                ))}
              </div>
              <span className="hidden text-xs font-semibold tabular-nums text-neutral-400 sm:block">
                {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
              </span>
            </div>

            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-green-200 bg-white text-green-800 transition-colors hover:bg-green-700 hover:text-white"
            >
              <Chevron dir="right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}