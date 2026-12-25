import logo from "../assets/omni.png"; // <- apne project ke hisaab se path badal lena

/* ====== LINKS / DETAILS YAHAN BADLO ====== */
const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Blog", href: "/blog" },
];

const MAP_SRC =
  "https://maps.google.com/maps?q=Omni+Power+Lithium+battery+manufacturing+%26+servicing,+Pillar+no.+163,+Pahari,+Patna+800030&z=16&output=embed";
const DIRECTIONS =
  "https://www.google.com/maps/dir//Omni+Power+-+Lithium+battery+manufacturing+%26+servicing,+Pillar+no.+163,+near+Bairiya+bus+stand,+Pahari,+Patna,+Bihar+800030/@25.5810517,85.190827,16z/data=!4m8!4m7!1m0!1m5!1m1!1s0x39f2a13efd3d77b5:0xfc61c5dd467dd6ed!2m2!1d85.190827!2d25.5810517";
/* ========================================= */

const Svg = ({ children, className = "h-4 w-4" }) => (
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

/* Brand-color filled icons */
const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/omni-power-16166643a/",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <circle cx="12" cy="12" r="12" fill="#0A66C2" />
        <rect x="6.6" y="10" width="2.3" height="7" fill="#fff" />
        <circle cx="7.75" cy="7.6" r="1.35" fill="#fff" />
        <path d="M11 10h2.2v1c.4-.7 1.2-1.2 2.4-1.2 2.2 0 2.8 1.4 2.8 3.4V17h-2.3v-3.3c0-.9-.1-1.8-1.2-1.8s-1.4.9-1.4 1.8V17H11z" fill="#fff" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/omnipower4india/",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <defs>
          <linearGradient id="igGrad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#FEDA75" />
            <stop offset="35%" stopColor="#FA7E1E" />
            <stop offset="65%" stopColor="#D62976" />
            <stop offset="100%" stopColor="#4F5BD5" />
          </linearGradient>
        </defs>
        <rect x="0.5" y="0.5" width="23" height="23" rx="7" fill="url(#igGrad)" />
        <rect x="5.5" y="5.5" width="13" height="13" rx="4" fill="none" stroke="#fff" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" strokeWidth="1.8" />
        <circle cx="16.2" cy="7.8" r="1" fill="#fff" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61591582741409",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <circle cx="12" cy="12" r="12" fill="#1877F2" />
        <path d="M13.5 21v-7.5h2.5l.5-3h-3V8.7c0-.9.3-1.5 1.6-1.5h1.5V4.5c-.3 0-1.2-.1-2.2-.1-2.3 0-3.9 1.4-3.9 4v2.1H8v3h2.5V21z" fill="#fff" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@Omni_Power",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <rect x="0.5" y="4" width="23" height="16" rx="5" fill="#FF0000" />
        <path d="M10 8.9v6.2l5.4-3.1z" fill="#fff" />
      </svg>
    ),
  },
];

const Pin = () => (
  <Svg className="mt-1 h-4 w-4 shrink-0 text-lime-400">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </Svg>
);

function Heading({ children }) {
  return (
    <h3 className="mb-5 text-lg font-bold text-white">
      {children}
      <span className="mt-1.5 block h-[3px] w-9 rounded-full bg-lime-400" />
    </h3>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#042b14] text-[15px] leading-relaxed text-green-50/90">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pb-10 pt-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-[1.2fr_.6fr_1.25fr_1.05fr] lg:gap-10 lg:px-8">
        {/* brand */}
        <div>
          <a href="/" className="inline-block rounded-lg bg-white px-3 py-2 shadow-sm">
            <img src={logo} alt="Omni Power" className="block h-9 w-auto sm:h-10" />
          </a>
          <p className="mt-6 max-w-xs">
            Premium LFP and NMC lithium batteries for electric scooters, with Smart BMS protection and
            dependable service.
          </p>
          <div className="mt-6 flex gap-2.5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/30"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* quick links */}
        <div>
          <Heading>Quick Links</Heading>
          <ul className="flex flex-col gap-2.5">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="transition-colors hover:text-lime-400">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* contact */}
        <div>
          <Heading>Contact Us</Heading>
          <div className="flex flex-col gap-4">
            <div className="flex gap-3">
              <Pin />
              <p>
                <strong className="block font-bold text-white">Manufacturing &amp; Service</strong>
                Pillar No. 163, near Bairiya Bus Stand, Pahari, Patna 800030, Bihar
              </p>
            </div>
            <div className="flex gap-3">
              <Pin />
              <p>
                <strong className="block font-bold text-white">Corporate Office</strong>
                Saguna Khagaul Rd, Near ZUDIO, Patna, India 801503
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Svg className="h-4 w-4 shrink-0 text-lime-400">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </Svg>
              <a href="tel:+918069641162" className="transition-colors hover:text-lime-400">
                +91 80696 41162
              </a>
            </div>
          </div>
        </div>

        {/* map */}
        <div className="sm:col-span-2 lg:col-span-1">
          <Heading>Find Us</Heading>
          <iframe
            loading="lazy"
            title="Omni Power map"
            src={MAP_SRC}
            className="block h-44 w-full rounded-lg border border-green-600 sm:h-48"
          />
          <a
            href={DIRECTIONS}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block font-bold text-lime-400 transition-opacity hover:opacity-80"
          >
            Get Directions →
          </a>
        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t border-[#1d4a2c]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-4 text-sm lg:px-8">
          <span>© {new Date().getFullYear()} Omni Power</span>
          <span className="flex gap-5">
            <a href="/privacy-policy" className="transition-colors hover:text-lime-400">
              Privacy Policy
            </a>
            <a href="/terms" className="transition-colors hover:text-lime-400">
              Terms &amp; Conditions
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

