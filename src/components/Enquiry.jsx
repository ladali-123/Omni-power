import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import contact from "../assets/contact.png";

// Apna WhatsApp number yahan likhein: 91 + 10 digit (bina + ya space)
const WHATSAPP_NUMBER = "";

const effects = `
@keyframes in-left { from { opacity: 0; transform: translateX(-40px); } }
@keyframes in-right { from { opacity: 0; transform: translateX(40px); } }
.in-left { animation: in-left .6s ease backwards; }
.in-right { animation: in-right .6s ease backwards; }
@media (prefers-reduced-motion: reduce) { .in-left, .in-right { animation: none; } }
`;

// Khali chhodenge to page par nahi dikhega
const CONTACT = { Phone: "", Email: "", Address: "" };

const types = {
  Personal: "Battery for your own scooter or e-rickshaw.",
  Dealer: "Stock Omni Power batteries at your shop.",
  Business: "Bulk packs for your fleet or company.",
};

const steps = [
  ["Share details", "Fill the form with your need."],
  ["Send on WhatsApp", "Your details open as a ready message."],
  ["Get guidance", "Discuss your requirement and next steps."],
];

const faqs = [
  ["Which battery should I choose?", "Match the voltage of your vehicle. A higher Ah gives more range. Tell us your model in the message."],
  ["Is the range guaranteed?", "No. It is an estimate and depends on load, road and riding style."],
];

const field =
  "mt-1 w-full rounded-xl border border-green-200 bg-green-50/40 px-4 py-3 text-base text-neutral-900 outline-none transition focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-100";

export default function Enquiry() {
  const [params] = useSearchParams();
  const battery = params.get("battery") || "";
  const [form, setForm] = useState({ name: "", phone: "", city: "", battery, message: "", business: "", quantity: "" });
  const [type, setType] = useState("Personal");
  const [error, setError] = useState("");

  const change = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const send = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !/^\d{10}$/.test(form.phone)) {
      return setError("Enter your name and a 10-digit mobile number.");
    }
    if (!WHATSAPP_NUMBER) {
      return setError("Enquiry is not available yet (WhatsApp number missing).");
    }
    setError("");
    const extra = type === "Personal" ? "" : `\nBusiness: ${form.business}\nQuantity: ${form.quantity}`;
    const text = `${type} enquiry${extra}\nName: ${form.name}\nMobile: ${form.phone}\nCity: ${form.city}\nRequirement: ${form.battery}\nMessage: ${form.message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  const input = (key, label, props) => (
    <label className="block text-sm font-semibold text-neutral-700">
      {label}
      <input className={field} value={form[key]} onChange={change(key)} {...props} />
    </label>
  );

  return (
    <section className="bg-gradient-to-b from-green-50 via-white to-green-50 px-4 pb-20 pt-28 sm:px-8 lg:px-24 lg:pt-32">
      <style>{effects}</style>
      <div className="mx-auto max-w-6xl">
        <Link to="/products" className="text-sm font-semibold text-green-700 hover:underline">
          ← Back to products
        </Link>

        <div className="mt-4 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-green-600">OMNI POWER</p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight text-neutral-900 sm:text-4xl">
            Let’s find the right battery for you
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-neutral-600">
            LFP and NMC lithium battery packs for personal riders, dealers and businesses.
          </p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {Object.entries(types).map(([name, text]) => (
            <button
              key={name}
              type="button"
              aria-pressed={type === name}
              onClick={() => setType(name)}
              className={`rounded-2xl border-2 p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                type === name ? "border-green-600 bg-green-50" : "border-green-100 bg-white"
              }`}
            >
              <b className="block text-neutral-900">{name} enquiry</b>
              <span className="text-sm text-neutral-600">{text}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 grid overflow-hidden rounded-3xl bg-white shadow-2xl shadow-green-900/10 md:grid-cols-2">
          <div className="in-left flex flex-col items-center justify-center gap-4 bg-gradient-to-b from-green-100 to-green-50 p-6">
            <img src={contact} alt="Contact Omni Power" className="max-h-56 w-full object-contain md:max-h-[460px]" />
            {Object.entries(CONTACT).map(
              ([label, value]) =>
                value && (
                  <p key={label} className="text-sm text-neutral-700">
                    <b>{label}:</b> {value}
                  </p>
                )
            )}
          </div>

          <form onSubmit={send} noValidate className="in-right space-y-4 p-6 sm:p-10">
            <div>
              <h2 className="text-2xl font-extrabold text-neutral-900">{type} Enquiry</h2>
              <p className="mt-1 text-sm text-neutral-600">Share your details and send your enquiry on WhatsApp.</p>
            </div>
            {input("name", "Your name", { autoComplete: "name" })}
            <div className="grid gap-4 sm:grid-cols-2">
              {input("phone", "Mobile number", { type: "tel", maxLength: 10, autoComplete: "tel-national" })}
              {input("city", "City", { autoComplete: "address-level2" })}
            </div>
            {type !== "Personal" && (
              <div className="grid gap-4 sm:grid-cols-2">
                {input("business", type === "Dealer" ? "Shop name" : "Company name")}
                {input("quantity", "Quantity needed", { inputMode: "numeric" })}
              </div>
            )}
            {input("battery", "Requirement (optional)", { placeholder: "e.g. scooter battery, dealership" })}
            <label className="block text-sm font-semibold text-neutral-700">
              Message (optional)
              <textarea rows={3} className={field} value={form.message} onChange={change("message")} />
            </label>
            {error && <p role="alert" className="text-sm font-semibold text-red-600">{error}</p>}
            <button type="submit" className="w-full rounded-full bg-green-700 py-3 font-semibold text-white transition-all duration-200 hover:bg-green-800 hover:shadow-lg hover:shadow-green-700/30 active:scale-95">
              Send Enquiry on WhatsApp
            </button>
          </form>
        </div>

        <h2 className="mt-16 text-center text-2xl font-extrabold text-neutral-900">How it works</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title} className="rounded-2xl bg-green-700 p-5 text-white">
              <span className="text-3xl font-extrabold text-lime-300">{i + 1}</span>
              <h3 className="mt-2 font-bold">{title}</h3>
              <p className="mt-1 text-sm text-green-50">{text}</p>
            </li>
          ))}
        </ol>

        <h2 className="mt-16 text-center text-2xl font-extrabold text-neutral-900">Common questions</h2>
        <div className="mx-auto mt-6 max-w-3xl space-y-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="rounded-2xl border border-green-100 bg-white p-4">
              <summary className="cursor-pointer font-semibold text-neutral-900">{q}</summary>
              <p className="mt-2 text-sm text-neutral-600">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}