import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/* ====== APNE DETAILS YAHAN BADLO ====== */
const PHONE_LABEL = "+91 80696 41162";
const PHONE_HREF = "tel:+918069641162";
const WHATSAPP_HREF = "https://wa.me/918069641162";
const CONTACT_HREF = "/enquire";

const topics = [
  { label: "Dealer Partnership", note: "Join our network", href: "/contact?topic=dealer", icon: "store" },
  { label: "Investor Relations", note: "Growth & reports", href: "/contact?topic=investor", icon: "trend" },
  { label: "Product Catalogue", note: "Models & specs", href: "/contact?topic=catalogue", icon: "book" },
  { label: "OEM Inquiry", note: "Bulk manufacturing", href: "/contact?topic=oem", icon: "factory" },
  { label: "Service Support", note: "Doorstep help", href: "/contact?topic=service", icon: "wrench" },
];
/* ====================================== */

const paths = {
  bolt: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />,
  arrow: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  ),
  chat: <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />,
  store: (
    <>
      <path d="M3 9l1-5h16l1 5" />
      <path d="M3 9v11h18V9" />
      <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  trend: (
    <>
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </>
  ),
  book: (
    <>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </>
  ),
  factory: (
    <>
      <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M17 18h1M12 18h1M7 18h1" />
    </>
  ),
  wrench: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  ),
};

const Icon = ({ name, className = "h-4 w-4" }) => (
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
    {paths[name]}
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

export default function ContactCTA() {
  const [ref, seen] = useInView();
  const fade = (delay) => ({
    opacity: seen ? 1 : 0,
    transform: seen ? "none" : "translateY(16px)",
    transition: `opacity .7s ease ${delay}ms, transform .7s ease ${delay}ms`,
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-emerald-100 via-green-50 to-lime-50 px-4 py-12 sm:px-8 lg:px-24 lg:py-16"
    >
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[28px] bg-gradient-to-br from-[#042b14] via-green-900 to-green-800 shadow-2xl shadow-green-900/30">
        {/* decoration: glow, dots, rings */}
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-lime-400/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage: "linear-gradient(to right, transparent, #000 40%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, #000 40%, transparent)",
          }}
        />
        <svg
          viewBox="0 0 400 400"
          className="pointer-events-none absolute -right-24 top-1/2 hidden h-[460px] w-[460px] -translate-y-1/2 text-lime-300/15 lg:block"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <circle cx="200" cy="200" r="190" strokeWidth="1.2" />
          <circle cx="200" cy="200" r="140" strokeWidth="1.2" strokeDasharray="4 8" />
          <circle cx="200" cy="200" r="90" strokeWidth="1.2" />
        </svg>

        <div className="relative grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-12 lg:p-14">
          {/* left: message + actions */}
          <div className="text-center lg:text-left">
            <div style={fade(0)} className="flex justify-center lg:justify-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-lime-300/30 bg-lime-300/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-lime-200">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-300 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-300" />
                </span>
                LET'S TALK
              </span>
            </div>

            <h2
              style={fade(100)}
              className="mt-5 text-[clamp(1.5rem,4.5vw,2.5rem)] font-extrabold leading-[1.1] tracking-tight text-white"
            >
              Ready to Power Your
              <span className="block bg-gradient-to-r from-lime-200 via-lime-300 to-yellow-200 bg-clip-text pb-1 text-transparent">
                Electric Journey?
              </span>
            </h2>

            <p
              style={fade(200)}
              className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-green-100/80 sm:text-base lg:mx-0"
            >
              Connect with our team for personalized battery solutions, bulk pricing, dealer partnerships,
              or investor inquiries.
            </p>

            <div style={fade(300)} className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start">
              <Link
                to={CONTACT_HREF}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-lime-300 px-6 py-3 text-sm font-bold text-green-950 shadow-lg shadow-lime-400/20 transition-all hover:bg-lime-200 hover:shadow-lime-300/30"
              >
                Get In Touch
                <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/15"
              >
                <Icon name="chat" />
                WhatsApp
              </a>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 px-2 py-2 text-sm font-medium text-green-100/90 transition-colors hover:text-lime-300"
              >
                <Icon name="phone" />
                {PHONE_LABEL}
              </a>
            </div>
          </div>

          {/* right: inquiry tiles */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {topics.map((t, i) => (
              <a
                key={t.label}
                href={t.href}
                style={fade(250 + i * 90)}
                className={`group flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.07] p-3.5 backdrop-blur-sm transition-colors hover:border-lime-300/50 hover:bg-white/[0.13] ${
                  i === topics.length - 1 ? "sm:col-span-2" : ""
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lime-300/15 text-lime-300 transition-colors group-hover:bg-lime-300 group-hover:text-green-950">
                  <Icon name={t.icon} className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-white">{t.label}</span>
                  <span className="block truncate text-xs text-green-100/60">{t.note}</span>
                </span>
                <Icon
                  name="arrow"
                  className="h-4 w-4 shrink-0 text-green-100/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-lime-300"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}