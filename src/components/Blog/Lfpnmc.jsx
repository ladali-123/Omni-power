import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import nmc from "../assets/nmc.png";
import { EnquiryPopup } from "./ProductList";

const TITLE = "LFP vs NMC Battery for Electric Scooter: Which One to Buy?";
const DESCRIPTION =
  "LFP or NMC lithium battery for your electric scooter? Compare life, safety, weight and price, with advice from Omni Power, a battery maker in Patna, Bihar.";

const TAGS = [
  "LFP vs NMC",
  "Electric scooter battery",
  "Lithium ion battery",
  "E-scooter battery price",
  "Battery manufacturer in Patna",
  "Lithium battery in Bihar",
  "Battery dealership",
  "Omni Power",
];

const rows = [
  ["Battery life (charge cycles)", "Usually longer", "Good, usually shorter than LFP"],
  ["Weight and size", "Heavier and bigger", "Lighter and compact"],
  ["Heat safety", "More stable in heat", "Needs a good BMS and care"],
  ["Daily charging", "Comfortable with full charge", "Best kept around 80–90% for long life"],
  ["Omni Power rate (new cells)", "₹12.7/Watt + 18% GST", "₹13.7/Watt + 18% GST"],
  ["Omni Power support", "5 years support coverage", "4 years support, 2 years one-time replacement"],
];

const faqs = [
  [
    "Which battery is better for an electric scooter in Bihar?",
    "If you want long life and you ride every day in summer heat, LFP is a strong choice. If space is tight or you want a lighter pack, NMC makes more sense.",
  ],
  [
    "Can I replace my NMC battery with an LFP battery?",
    "Often yes, but the size, voltage, controller and charger all have to match. Please get your scooter checked before changing the battery type.",
  ],
  [
    "Can I use my old charger with a new lithium battery?",
    "Only if it matches the new battery’s chemistry and voltage. LFP and NMC packs need different charging voltages.",
  ],
  [
    "How much range will I get?",
    "It depends on the pack’s capacity, your weight, load, road, speed and tyre pressure. Tell us your scooter model and daily distance, and we will suggest a pack.",
  ],
];

const H2 = ({ children }) => <h2 className="mt-12 text-2xl font-extrabold text-neutral-900">{children}</h2>;
const P = ({ children }) => <p className="mt-4 leading-8 text-neutral-700">{children}</p>;

export default function LfpVsNmcBlog() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const oldTitle = document.title;
    document.title = TITLE;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    const oldDescription = meta.content;
    meta.content = DESCRIPTION;
    window.scrollTo(0, 0);
    return () => {
      document.title = oldTitle;
      meta.content = oldDescription;
    };
  }, []);

  // Google ke liye structured data
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: TITLE,
    description: DESCRIPTION,
    author: { "@type": "Organization", name: "Omni Power" },
    publisher: { "@type": "Organization", name: "Omni Power" },
    datePublished: "2026-12-24",
    keywords: TAGS.join(", "),
  };

  return (
    <article className="bg-white px-5 pb-20 pt-28 lg:pt-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-3xl">
        <Link to="/blog" className="text-sm font-semibold text-green-700 hover:underline">
          ← All articles
        </Link>

        <h1 className="mt-4 text-3xl font-black leading-tight text-neutral-900 sm:text-4xl">
          LFP vs NMC: which lithium battery is right for your electric scooter?
        </h1>
        <p className="mt-3 text-sm text-neutral-500">By the Omni Power team, Patna</p>

        <img
          src={nmc}
          alt="Omni Power LFP and NMC lithium battery packs for electric scooters"
          className="mt-6 h-auto w-full rounded-2xl"
        />

        <P>
          “Sir, LFP lein ya NMC?” Customers and dealers ask us this almost every day. The honest answer is that
          neither one is best for everybody. It depends on how far you ride, how much space your scooter has and how
          long you plan to keep it.
        </P>
        <P>
          We make lithium-ion battery packs in Patna, so here is the comparison in plain words, without heavy
          technical talk.
        </P>

        <H2>What do LFP and NMC mean?</H2>
        <P>
          Both are lithium-ion batteries. The difference is in the material inside the cell. LFP stands for lithium
          iron phosphate. NMC stands for lithium nickel manganese cobalt oxide. That one change affects weight,
          life, safety and price.
        </P>

        <H2>LFP vs NMC at a glance</H2>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-green-100">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-green-800 text-white">
              <tr>
                <th className="p-3">Point</th>
                <th className="p-3">LFP</th>
                <th className="p-3">NMC</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([point, a, b]) => (
                <tr key={point} className="border-t border-green-100 even:bg-green-50/60">
                  <th className="p-3 font-semibold text-neutral-900">{point}</th>
                  <td className="p-3 text-neutral-700">{a}</td>
                  <td className="p-3 text-neutral-700">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-neutral-500">
          Rates are for our new-cell packs at the time of writing and can change with the market. Warranty terms apply.
        </p>

        <H2>Choose LFP if you want your battery to last</H2>
        <P>
          LFP suits riders who use the scooter daily, such as delivery work, shop visits or a long office route. It
          handles repeated charging well and stays stable in heat. The trade-off is that it is heavier and needs more
          room for the same capacity, so check your battery box first.
        </P>

        <H2>Choose NMC if weight and space matter</H2>
        <P>
          NMC packs more energy into a smaller, lighter box. If your scooter has a tight battery compartment, or you
          want more capacity without much extra weight, NMC is practical. Use the correct charger and avoid leaving
          it in strong sun.
        </P>

        <H2>Five habits that protect either battery</H2>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-neutral-700">
          <li>Use only the charger meant for your battery.</li>
          <li>Let the battery cool for a while after a ride before charging.</li>
          <li>Do not keep running it until it is completely empty.</li>
          <li>Charge in a dry, airy place, away from direct sun.</li>
          <li>If you see swelling, a burning smell or unusual heat, stop using it and call a technician.</li>
        </ul>

        <H2>Common questions</H2>
        <div className="mt-4 space-y-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="rounded-xl border border-green-100 bg-green-50/50 p-4">
              <summary className="cursor-pointer font-semibold text-neutral-900">{q}</summary>
              <p className="mt-2 leading-7 text-neutral-700">{a}</p>
            </details>
          ))}
        </div>

        {/* enquiry banner */}
        <div className="mt-12 rounded-3xl bg-gradient-to-br from-green-900 to-green-700 p-7 text-center text-white sm:p-10">
          <h2 className="text-2xl font-extrabold">Still confused? Let us pick the right pack for you</h2>
          <p className="mx-auto mt-3 max-w-md text-green-50">
            Tell us your scooter model and daily kilometres. Enquire now and our team will help you find a battery
            that matches your need. Dealer enquiries are welcome.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-full bg-lime-300 px-6 py-3 font-bold text-neutral-900 transition hover:bg-lime-200 active:scale-95"
            >
              Enquire now
            </button>
            <a
              href="https://wa.me/917739197557"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/60 px-6 py-3 font-bold transition hover:bg-white/10"
            >
              WhatsApp us
            </a>
          </div>
        </div>

        <ul aria-label="Tags" className="mt-8 flex flex-wrap gap-2">
          {TAGS.map((t) => (
            <li key={t} className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-semibold text-green-800">
              #{t}
            </li>
          ))}
        </ul>

        <H2>Visit Omni Power in Patna</H2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <address className="rounded-2xl border border-green-100 p-5 not-italic leading-7 text-neutral-700">
            <b className="block text-neutral-900">Battery manufacturing unit</b>
            Pillar No. 163, near Bairiya Bus Stand, Pahari, Patna, Bihar 800030
          </address>
          <address className="rounded-2xl border border-green-100 p-5 not-italic leading-7 text-neutral-700">
            <b className="block text-neutral-900">Corporate office</b>
            Saguna Khagaul Road, opposite Zudio Store, Balaji Nagar, New Tarachak, Kaliket Nagar, Patna, Bihar 801503
          </address>
        </div>
      </div>

      {open && <EnquiryPopup battery="LFP vs NMC blog enquiry" onClose={() => setOpen(false)} />}
    </article>
  );
}