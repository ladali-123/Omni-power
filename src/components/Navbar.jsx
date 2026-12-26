import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../assets/omni.png"; // apne folder ke hisaab se path check kar lena

// href apne routes ke hisaab se badal lena
const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
];

const linkCls =
  "group relative whitespace-nowrap py-1 text-base font-medium hover:text-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700";

const ctaCls =
  "inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-br from-green-700 to-green-800 px-5 py-2 text-base font-semibold text-white shadow-lg shadow-green-800/25 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700";

const Icon = ({ d }) => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // page badle to upar se shuru ho
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    const onResize = () => window.innerWidth >= 1024 && close();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const items = (
    <>
      {links.map((l) => (
        <NavLink
          key={l.label}
          to={l.href}
          end={l.href === "/"}
          className={({ isActive }) => `${linkCls} ${isActive ? "text-green-700" : "text-gray-800"}`}
          onClick={close}
        >
          {({ isActive }) => (
            <>
              {l.label}
              {/* underline: active par full, hover par animate */}
              <span
                className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-green-700 transition-all duration-300 ${
                  isActive ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </>
          )}
        </NavLink>
      ))}
      <Link to="/enquire" className={ctaCls} onClick={close}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        </svg>
        Enquire Now
      </Link>
    </>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* white background + neeche ek hi line (sirf scroll par) */}
      <div
        className={`absolute inset-0 -z-10 overflow-hidden bg-white transition-all duration-300 ${
          scrolled ? "shadow-md" : ""
        }`}
      >
        {/* track: halki line */}
        <div
          className={`absolute bottom-0 left-0 h-[2px] w-full bg-green-100 transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />
        {/* scroll progress: green line */}
        <div
          className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-green-500 to-green-700 transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* content */}
      <div className="mx-auto flex min-h-[72px] max-w-[1480px] items-center justify-between px-5 lg:min-h-[84px] lg:px-[8%]">
        <Link to="/" className="flex">
          <img src={logo} alt="Omni Power" className="h-11 w-auto lg:h-14" />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">{items}</nav>

        <button
          type="button"
          className="p-2 text-gray-800 lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Menu kholen"
          aria-expanded={open}
        >
          <Icon d="M4 6h16M4 12h16M4 18h16" />
        </button>
      </div>

      {/* mobile overlay */}
      <div
        className={`fixed inset-0 bg-black/40 transition-all duration-300 motion-reduce:transition-none lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        onClick={close}
      />

      {/* mobile drawer */}
      <nav
        className={`fixed bottom-0 right-0 top-0 flex w-max max-w-[85vw] flex-col items-end gap-6 overflow-y-auto bg-white pb-6 pl-8 pr-5 pt-5 transition-all duration-300 motion-reduce:transition-none lg:hidden ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <button type="button" className="p-2 text-gray-800" onClick={close} aria-label="Menu band karen">
          <Icon d="M6 6l12 12M18 6L6 18" />
        </button>
        {items}
      </nav>
    </header>
  );
}