import { useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import battery1 from "../assets/battery1.png";
import battery2 from "../assets/battery2.png";
import battery3 from "../assets/battery3.png";

// Apna WhatsApp number: 91 + 10 digit (bina + ya space)
const WHATSAPP_NUMBER = "";

const inputCls = "w-full rounded-xl border border-green-200 px-4 py-3 text-base text-neutral-900 outline-none focus:border-green-600";

export function EnquiryPopup({ battery, onClose }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const send = (e) => {
    e.preventDefault();
    if (!name.trim() || !/^\d{10}$/.test(phone)) return setError("Enter your name and a 10-digit mobile number.");
    if (!WHATSAPP_NUMBER) return setError("Enquiry is not available yet (WhatsApp number missing).");
    const text = `Battery enquiry\nName: ${name}\nMobile: ${phone}\nBattery: ${battery || "General enquiry"}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    onClose();
  };

  return createPortal(
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
      <form onSubmit={send} noValidate className="w-full max-w-sm space-y-3 rounded-3xl bg-white p-6 shadow-2xl">
        <h3 className="text-xl font-extrabold text-neutral-900">Enquire Now</h3>
        {battery && <p className="text-sm text-neutral-600">{battery}</p>}
        <input autoFocus className={inputCls} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
        <input className={inputCls} type="tel" maxLength={10} placeholder="Mobile number" value={phone} onChange={(e) => setPhone(e.target.value)} />
        {error && <p role="alert" className="text-sm font-semibold text-red-600">{error}</p>}
        <button type="submit" className="w-full rounded-full bg-green-700 py-3 font-semibold text-white hover:bg-green-800">
          Send on WhatsApp
        </button>
        <button type="button" onClick={onClose} className="w-full text-sm text-neutral-500">
          Close
        </button>
      </form>
    </div>,
    document.body
  );
}

const products = [
  {
    badge: "#1 Best Seller",
    name: "LFP Lithium Battery 48V 30Ah",
    specs: "48V · 30Ah · LFP · Long Life",
    img: battery1,
  },
  {
    badge: "Top Choice",
    name: "LFP Lithium Battery 60V 30Ah",
    specs: "60V · 30Ah · LFP · Safe & Reliable",
    img: battery2,
  },
  {
    badge: "Long Range",
    name: "LFP Lithium Battery 72V 30Ah",
    specs: "72V · 30Ah · LFP · Smart BMS",
    img: battery3,
  },
  {
    badge: "Lightweight",
    name: "NMC Lithium Battery 60V 40Ah",
    specs: "60V · 40Ah · NMC · Lightweight",
    img: battery1,
  },
];

export default function Products() {
  // jis card par click, usi par green border
  const [selected, setSelected] = useState(0);
  const [enquiry, setEnquiry] = useState(""); // khali = popup band

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-green-50 via-white to-green-50 pb-16 pt-10 lg:pb-24 lg:pt-12">
      {/* very soft glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-60 w-[60%] -translate-x-1/2 rounded-full bg-green-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-8 lg:px-24">
        {/* heading */}
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-green-600">
            HIGHEST-SELLING MODELS
          </p>
          <h2 className="mt-3 whitespace-nowrap text-[clamp(1.2rem,5vw,2.25rem)] font-extrabold tracking-tight text-neutral-900">
            Our Most Trusted{" "}
            <span className="bg-gradient-to-r from-green-700 to-lime-500 bg-clip-text text-transparent">
              Battery Models
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-neutral-600">
            Chosen by riders and fleet owners for safe, long-lasting performance.
          </p>
        </div>

        {/* cards: sab ek line me */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {products.map((p, idx) => {
            const active = selected === idx;
            return (
              <article
                key={p.name}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                onClick={() => setSelected(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(idx);
                  }
                }}
                className={`group relative flex cursor-pointer flex-col rounded-3xl border-2 bg-white p-3 outline-none transition-all duration-300 hover:shadow-xl hover:shadow-green-700/10 focus-visible:ring-2 focus-visible:ring-green-400 ${
                  active
                    ? "border-green-600 shadow-lg shadow-green-700/15 ring-2 ring-green-200"
                    : "border-green-100 shadow-sm"
                }`}
              >
                {/* badge */}
                <span
                  className={`inline-block w-fit rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider transition-colors duration-300 ${
                    active
                      ? "border-green-700 bg-green-700 text-white"
                      : "border-green-200 bg-green-50 text-green-700"
                  }`}
                >
                  {p.badge}
                </span>

                {/* image */}
                <div className="relative my-0 flex h-60 items-center justify-center">
                  <div className="absolute h-48 w-48 rounded-full bg-green-400/10 blur-2xl transition-transform duration-500 group-hover:scale-125" />
                  <img
                    src={p.img}
                    alt={p.name}
                    className="relative z-10 h-full w-full object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* info */}
                <div className="mt-auto">
                  <h3 className="text-base font-bold text-neutral-900">{p.name}</h3>
                  <p className="mt-1 text-xs text-neutral-500">{p.specs}</p>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setEnquiry(p.name);
                    }}
                    onKeyDown={(e) => e.stopPropagation()}
                    className="mt-3 w-full rounded-full bg-green-700 py-2 text-sm font-semibold text-white transition-all hover:bg-green-800 active:scale-95"
                  >
                    Enquire Now
                  </button>

                  <Link
                    to="/products"
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => e.stopPropagation()}
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-green-700 transition-all group-hover:gap-3"
                  >
                    View Details <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* view all button */}
        <div className="mt-12 flex justify-center">
          <Link to="/products" className="btn btn-solid" style={{ "--btn": "#15803d" }}>
            View All Products →
          </Link>
        </div>
      </div>

      {enquiry && <EnquiryPopup battery={enquiry} onClose={() => setEnquiry("")} />}
    </section>
  );
}