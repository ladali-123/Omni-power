import { useState } from "react";
import emailjs from "@emailjs/browser";
import battery1 from "../assets/battery1.png";
import battery2 from "../assets/battery2.png";
import battery3 from "../assets/battery3.png";

// Photos baad me badalni ho to upar ke 3 imports badlein; cards par baari-baari lagti hain
const images = [battery1, battery2, battery3];

// [pack, kWh, price with GST, range km]
const categories = [
  {
    id: "lfp",
    title: "Fresh LFP Cells",
    features: ["5 years support coverage", "Rate: ₹12.7/Watt + 18% GST"],
    packs: [
      ["48V 30Ah", "1.440", "21,580", 80],
      ["60V 30Ah", "1.800", "26,975", 100],
      ["72V 30Ah", "2.160", "32,370", 120],
    ],
  },
  {
    id: "nmc-fresh",
    title: "Fresh NMC Cells",
    features: [
      "4 years support coverage",
      "2 years replacement warranty (1 time)",
      "2 years servicing warranty",
      "Rate: ₹13.7/Watt + 18% GST",
    ],
    packs: [
      ["48V 30Ah", "1.440", "23,279", 58],
      ["48V 40Ah", "1.920", "31,038", 77],
      ["48V 50Ah", "2.400", "38,798", 96],
      ["60V 30Ah", "1.800", "29,098", 72],
      ["60V 40Ah", "2.400", "38,798", 96],
      ["60V 50Ah", "3.000", "48,498", 120],
      ["72V 30Ah", "2.160", "34,918", 86],
    ],
  },
  {
    id: "nmc-good",
    title: "Good as New NMC Cells",
    features: [
      "36 months protection support",
      "18 months replacement warranty",
      "18 months servicing warranty",
      "Rate: ₹11.7/Watt + 18% GST",
    ],
    packs: [
      ["48V 32Ah", "1.536", "21,205", 61],
      ["48V 40Ah", "1.920", "26,507", 77],
      ["48V 50Ah", "2.400", "33,134", 96],
      ["60V 32Ah", "1.920", "26,507", 77],
      ["60V 40Ah", "2.400", "33,134", 96],
      ["60V 50Ah", "3.000", "41,418", 120],
      ["72V 30Ah", "2.304", "31,808", 92],
    ],
  },
  {
    id: "nmc-refurb",
    title: "Refurbished NMC Cells",
    features: [
      "18 months protection support",
      "6 months replacement warranty",
      "6 months repairing warranty",
      "6 months servicing warranty",
      "Rate: ₹9.7/Watt + 18% GST",
    ],
    packs: [
      ["48V 32Ah", "1.536", "17,582", 61],
      ["48V 40Ah", "1.920", "21,976", 77],
      ["48V 50Ah", "2.400", "27,470", 96],
      ["60V 32Ah", "1.920", "21,976", 77],
      ["60V 40Ah", "2.400", "27,470", 96],
      ["60V 50Ah", "3.000", "34,338", 120],
      ["72V 30Ah", "2.304", "24,723", 92],
    ],
  },
];

const effects = `
@keyframes up { from { opacity: 0; transform: translateY(24px); } }
.card-in { animation: up .6s ease backwards; }
@media (prefers-reduced-motion: reduce) { .card-in { animation: none; } }
`;

/* ====== ENQUIRY POPUP: email + WhatsApp ====== */
const SERVICE_ID = "service_lghmnxa";
const TEMPLATE_ID = "template_khu7tcf";
const PUBLIC_KEY = "AhXiwZ-aCccJUSDjI";
const WHATSAPP_NUMBER = "917739197557";

const field =
  "mt-1 w-full rounded-xl border border-green-200 bg-green-50/40 px-3 py-2 text-base text-neutral-900 outline-none focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-100";

const popupEffects = `
@keyframes pop-fade { from { opacity: 0; } }
@keyframes pop-in { from { opacity: 0; transform: translateY(30px) scale(.94); } }
.pop-bg { animation: pop-fade .25s ease; transition: opacity .25s ease; }
.pop-card { animation: pop-in .35s cubic-bezier(.22,1,.36,1); transition: transform .25s ease; }
.pop-out { opacity: 0; pointer-events: none; }
.pop-out .pop-card { transform: translateY(20px) scale(.95); }
@media (prefers-reduced-motion: reduce) { .pop-bg, .pop-card { animation: none; transition: none; } }
`;

export function EnquiryPopup({ battery = "", onClose }) {
  const [form, setForm] = useState({ name: "", phone: "", city: "", message: "" });
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const change = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const [closing, setClosing] = useState(false);
  const close = () => {
    setClosing(true);
    setTimeout(() => onClose?.(), 250); // animation poora hone ke baad band
  };

  const send = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !/^\d{10}$/.test(form.phone)) {
      return setStatus("Enter your name and a 10-digit mobile number.");
    }
    setSending(true);
    setStatus("");

    // WhatsApp pehle kholte hain, warna browser popup block kar sakta hai
    const text = `Product enquiry\nName: ${form.name}\nMobile: ${form.phone}\nCity: ${form.city}\nBattery: ${battery}\nMessage: ${form.message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { ...form, battery, type: "Product", business: "-", quantity: "-" },
        { publicKey: PUBLIC_KEY }
      );
      setStatus("Thank you! Your enquiry has been sent.");
      setForm({ name: "", phone: "", city: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("Email could not be sent. Please send the WhatsApp message.");
    } finally {
      setSending(false);
    }
  };

  const input = (key, label, props) => (
    <label className="block text-sm font-semibold text-neutral-700">
      {label}
      <input className={field} value={form[key]} onChange={change(key)} {...props} />
    </label>
  );

  return (
    <div
      className={`pop-bg fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm ${closing ? "pop-out" : ""}`}
      onClick={close}
    >
      <style>{popupEffects}</style>
      <form
        onSubmit={send}
        noValidate
        onClick={(e) => e.stopPropagation()}
        className="pop-card relative max-h-[90vh] w-full max-w-sm overflow-y-auto rounded-3xl bg-white shadow-2xl shadow-green-950/40"
      >
        <div className="relative bg-gradient-to-br from-neutral-900 to-green-900 px-5 py-4">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xl text-white transition hover:rotate-90 hover:bg-white/25"
          >
            ×
          </button>
          <h2 className="text-lg font-extrabold text-white">Enquire Now</h2>
          <p className="pr-8 text-xs font-semibold text-lime-400">{battery || "Omni Power batteries"}</p>
        </div>

        <div className="space-y-2.5 p-5">
          {input("name", "Your name", { autoComplete: "name" })}
          <div className="grid grid-cols-2 gap-2.5">
            {input("phone", "Mobile number", { type: "tel", maxLength: 10, autoComplete: "tel-national" })}
            {input("city", "City", { autoComplete: "address-level2" })}
          </div>
          {input("message", "Message (optional)")}
          {status && <p role="status" className="text-xs font-semibold text-green-800">{status}</p>}
          <button
            type="submit"
            disabled={sending}
            className="w-full rounded-full bg-gradient-to-r from-green-700 to-lime-600 py-2.5 text-sm font-bold text-white transition hover:shadow-lg hover:shadow-green-700/30 active:scale-95 disabled:opacity-60"
          >
            {sending ? "Sending..." : "Send Enquiry →"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function ProductList() {
  const [selected, setSelected] = useState("");
  const [enquiry, setEnquiry] = useState(null); // null = popup band
  const enquire = (battery = "") => setEnquiry(battery);

  return (
    <section className="min-h-screen bg-gradient-to-b from-green-50 via-white to-green-50 px-6 pb-12 pt-28 sm:px-12 lg:px-24 xl:px-32">
      <style>{effects}</style>
      <div className="mx-auto max-w-[1400px]">
        {/* title: bina box ke */}
        <div className="card-in text-center">
          <h1 className="mt-5 text-3xl font-black tracking-tight text-neutral-900 sm:text-3xl lg:text-4xl">
            Power That Keeps You{" "}
            <span className="bg-gradient-to-r from-green-700 to-lime-500 bg-clip-text text-transparent">Moving</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-neutral-600 text-sm">
            LFP and NMC lithium battery packs with clear prices, GST included.
          </p>
        </div>

        {/* cell type: chhote cards */}
        <h2 className="mt-8 text-center text-1xl font-bold text-neutral-900">Choose Your Cell Type</h2>
        <div className="mx-auto mt-2 h-1 w-8 rounded-full bg-lime-500" />
        <div className="mx-auto mt-6 grid max-w-5xl grid-cols-2 gap-6 lg:grid-cols-4">
          {categories.map((c) => (
            <div key={c.id} className="rounded-xl border border-green-100 border-t-4 border-t-green-700 bg-white p-3 shadow-sm transition-transform duration-300 hover:-translate-y-1">
              <h3 className="text-sm font-bold text-neutral-900">{c.title}</h3>
              <ul className="mt-1 text-[11px] leading-5 text-neutral-600">
                {c.features.map((f) => (
                  <li key={f}>✓ {f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 className="mt-14 text-center text-2xl font-extrabold text-neutral-900">Explore Battery Packs</h2>
        <div className="mx-auto mt-2 h-1 w-12 rounded-full bg-lime-500" />

        {/* 24 cards ek hi grid me: har line barabar (2, 3, 4 ya 6) */}
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {categories
            .flatMap((c) => c.packs.map((pack) => [c, pack]))
            .map(([c, [pack, kwh, price, km]], i) => {
              const key = `${c.id}-${pack}`;
              const [volt, ah] = pack.split(" ");
              const bars = Math.round((km / 120) * 10); // 120 km = full charge
              return (
                <article
                  key={key}
                  onClick={() => setSelected(key)}
                  style={{ animationDelay: `${(i % 6) * 80}ms` }}
                  className="card-in group relative flex cursor-pointer flex-col pt-2 transition-transform duration-300 hover:-translate-y-2"
                >
                  {/* battery ke terminal */}
                  <span className="absolute left-6 top-0 h-3 w-8 rounded-t-md bg-neutral-800" />
                  <span className="absolute right-6 top-0 h-3 w-8 rounded-t-md bg-lime-500" />

                  <div
                    className={`relative flex flex-1 flex-col overflow-hidden rounded-2xl border-2 bg-white transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-green-900/20 ${
                      selected === key ? "border-lime-500 ring-4 ring-lime-200" : "border-neutral-800"
                    }`}
                  >
                    <div className="relative bg-gradient-to-br from-neutral-900 to-green-950 p-3">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-lime-400">{c.title}</span>
                      <span aria-hidden="true" className="absolute right-2 top-6 text-5xl font-black text-white/10">{volt}</span>
                      <img
                        src={images[i % images.length]}
                        alt={`${c.title} ${pack}`}
                        className="relative mt-1 h-28 w-full object-contain drop-shadow-[0_10px_12px_rgba(163,230,53,0.3)] transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-3">
                      <h3 className="text-lg font-black text-neutral-900">
                        {volt} <span className="text-green-700">{ah}</span>
                      </h3>
                      <div aria-hidden="true" className="mt-2 flex gap-0.5">
                        {Array.from({ length: 10 }, (_, n) => (
                          <span key={n} className={`h-2 flex-1 rounded-sm ${n < bars ? "bg-lime-500" : "bg-neutral-200"}`} />
                        ))}
                      </div>
                      <p className="mt-1 text-[11px] text-neutral-500">{km} km range* · {kwh} kWh</p>
                      <p className="mt-2 border-t-2 border-dashed border-neutral-200 pt-2 text-lg font-extrabold text-neutral-900">
                        ₹{price} <span className="text-[10px] font-medium text-neutral-500">with GST</span>
                      </p>
                      <button
                        type="button"
                        className="mt-2 rounded-lg bg-neutral-900 py-2 text-xs font-bold text-lime-400 transition-all duration-200 group-hover:bg-lime-400 group-hover:text-neutral-900 active:scale-90"
                        onClick={() => enquire(`${c.title} ${pack}`)}
                      >
                        Enquire Now →
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
        </div>

        <p className="mt-8 text-center text-xs text-neutral-500">
          *Range is an estimate. Rates may change anytime due to market conditions.
        </p>
      </div>

      {enquiry !== null && <EnquiryPopup battery={enquiry} onClose={() => setEnquiry(null)} />}
    </section>
  );
}