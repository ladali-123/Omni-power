import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import nmc from "../../assets/nmc.png";
import { EnquiryPopup } from "../ProductList";

const TITLE = "LFP vs NMC Battery for Electric Scooter: Which One to Buy?";
const DESCRIPTION =
  "LFP or NMC lithium battery for your electric scooter? Compare life, safety, range, weight and price, with advice from Omni Power, a battery maker in Patna, Bihar.";

// Sirf code me (page par nahi dikhte)
const KEYWORDS = [
  "LFP vs NMC",
  "Electric scooter battery",
  "Lithium ion battery",
  "E-scooter battery price",
  "Battery manufacturer in Patna",
  "Lithium battery in Bihar",
  "Battery dealership",
  "Omni Power",
];

const sections = [
  ["basics", "What LFP and NMC mean"],
  ["compare", "Side-by-side comparison"],
  ["price", "Price example"],
  ["range", "Range you can expect"],
  ["choose", "Which one suits you"],
  ["care", "Charging and care"],
  ["buying", "Before you buy"],
  ["why", "Why choose Omni Power"],
  ["faq", "Common questions"],
];

const rows = [
  ["Battery life (charge cycles)", "Usually longer", "Good, usually shorter than LFP"],
  ["Weight and size", "Heavier and bigger", "Lighter and compact"],
  ["Heat safety", "More stable in heat", "Needs a good BMS and care"],
  ["Daily charging", "Comfortable with full charge", "Best kept around 80–90% for long life"],
  ["Omni Power rate (new cells)", "₹15/Watt + 18% GST", "₹15/Watt + 18% GST"],
  ["Omni Power service and service warranty", "1 year", "1 year"],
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
    "How much warranty do you give?",
    "Both LFP and NMC packs come with 1 year of service and service warranty from Omni Power.",
  ],
  [
    "What does the BMS do?",
    "The battery management system watches the cells and protects the pack against overcharging, deep discharge and overheating.",
  ],
  [
    "How much range will I get?",
    "It depends on the pack’s capacity, your weight, load, road, speed and tyre pressure. Tell us your scooter model and daily distance, and we will suggest a pack.",
  ],
];

const H2 = ({ id, children }) => (
  <h2 id={id} className="mt-14 scroll-mt-28 text-2xl font-extrabold text-neutral-900">
    {children}
  </h2>
);
const P = ({ children }) => <p className="mt-4 hyphens-auto text-justify text-[15px] leading-7 text-neutral-700">{children}</p>;

export default function LfpVsNmcBlog() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const oldTitle = document.title;
    document.title = TITLE;

    const setMeta = (name, value) => {
      let meta = document.querySelector(`meta[name="${name}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = name;
        document.head.appendChild(meta);
      }
      const old = meta.content;
      meta.content = value;
      return () => (meta.content = old);
    };

    const restoreDescription = setMeta("description", DESCRIPTION);
    const restoreKeywords = setMeta("keywords", KEYWORDS.join(", "));
    window.scrollTo(0, 0);

    return () => {
      document.title = oldTitle;
      restoreDescription();
      restoreKeywords();
    };
  }, []);

  // Google ke liye structured data
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: TITLE,
      description: DESCRIPTION,
      author: { "@type": "Organization", name: "Omni Power" },
      publisher: { "@type": "Organization", name: "Omni Power" },
      datePublished: "2026-12-24",
      keywords: KEYWORDS.join(", "),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];

  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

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

        <img
          src={nmc}
          alt="Omni Power LFP and NMC lithium battery packs for electric scooters"
          className="mt-6 h-auto w-full rounded-2xl"
        />

        <div className="mt-8 border-l-4 border-lime-400 bg-green-50 p-5">
          <p className="font-bold text-neutral-900">Short answer</p>
          <p className="mt-1 text-justify text-[15px] leading-7 text-neutral-700">
            Choose LFP for long life and heavy daily use. Choose NMC when you need a lighter pack that fits a small
            battery box.
          </p>
        </div>

        <P>
          “Sir, LFP lein ya NMC?” Customers and dealers ask us this almost every day. The honest answer is that
          neither one is best for everybody. It depends on how far you ride, how much space your scooter has and how
          long you plan to keep it.
        </P>
        <P>
          We make lithium-ion battery packs in Patna, so here is the comparison in plain words, without heavy
          technical talk.
        </P>

        <nav aria-label="In this article" className="mt-8 rounded-2xl border border-green-100 p-5">
          <p className="font-bold text-neutral-900">In this article</p>
          <div className="mt-2 grid gap-x-6 sm:grid-cols-2">
            {sections.map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => goTo(id)}
                className="py-1.5 text-left text-sm text-green-800 hover:underline"
              >
                {label}
              </button>
            ))}
          </div>
        </nav>

        <H2 id="basics">What do LFP and NMC mean?</H2>
        <P>
          Both are lithium-ion batteries, the same broad family that powers phones and laptops. The difference is in
          the material used on the positive side of the cell. LFP stands for lithium iron phosphate, while NMC stands
          for lithium nickel manganese cobalt oxide.
        </P>
        <P>
          That one change in material affects a lot. LFP is known for long life and better stability in heat, but it
          stores less energy for the same weight. NMC stores more energy in less space, which makes the pack lighter
          and smaller, but it needs more careful charging and heat protection.
        </P>
        <P>
          A battery pack is many small cells joined together, with a battery management system (BMS) to protect them.
          So the quality of the cells, the joints and the BMS matters as much as the chemistry you pick.
        </P>

        <H2 id="compare">LFP vs NMC at a glance</H2>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-green-100">
          <table className="w-full min-w-[520px] text-left text-[13px]">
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
        <p className="mt-2 text-[11px] text-neutral-500">
          Rates are for our new-cell packs at the time of writing and can change with the market. Warranty terms apply.
        </p>

        <H2 id="price">What will a pack cost? An example</H2>
        <P>
          Capacity in watt-hours is roughly voltage × Ah, so a 60V 30Ah pack is about 1,800 watt-hours. At our current
          rate of ₹15 per watt-hour, a pack of this size works out to ₹27,000, or ₹31,860 with 18% GST. The rate is
          the same for LFP and NMC.
        </P>
        <P>
          This is only an example. The exact voltage differs between LFP and NMC packs, so ask us for a quote for
          your scooter.
        </P>

        <H2 id="range">How far will it take you?</H2>
        <P>
          Many e-scooters use about 25 to 35 watt-hours per kilometre, so a 1,800 watt-hour pack may give roughly 50
          to 70 km. A pillion rider, heavy load, high speed, bad roads or low tyre pressure will reduce it.
        </P>

        <H2 id="choose">Which one suits you?</H2>
        <P>
          If you use your scooter for delivery work or long daily routes, LFP is usually the better choice, because
          you charge often and longer cycle life matters most. It also suits people who plan to keep the scooter for
          many years, as long as the bigger pack fits.
        </P>
        <P>
          If your battery box is small, or you want more range without much extra weight, go for NMC. For short
          market or school trips either one works, so decide by your budget and the space available.
        </P>

        <H2 id="care">Charging and care for either battery</H2>
        <P>
          Always use the charger meant for your battery, and let the pack cool for a while after a ride before
          plugging it in. Charge in a dry, airy place away from direct sun, and try not to run the battery until it
          is completely empty.
        </P>
        <P>
          If the scooter will stand unused for weeks, leave the battery partly charged and check it every month. In
          the rainy season, keep water away from the pack and its connectors.
        </P>
        <P>
          Get the battery checked if range drops suddenly, the scooter cuts off while the meter still shows charge,
          or charging time changes a lot. If the pack swells, smokes or smells of burning, stop using and charging it
          at once and call a technician.
        </P>

        <H2 id="buying">Check these before you buy</H2>
        <P>
          Make sure the voltage matches your motor and controller, and that the capacity covers your daily distance
          with some margin. Measure the length, width and height of your battery box before ordering.
        </P>
        <P>
          The pack should have a BMS and a matching charger. Also ask for the bill and the warranty terms in writing.
        </P>

        <H2 id="why">Why choose Omni Power?</H2>
        <P>
          We are a battery maker based in Patna with our own manufacturing unit, so you can visit us, see the packs
          and talk directly to the people who build them. We offer both LFP and NMC, which means our advice can start
          from your daily ride and your battery box.
        </P>
        <P>
          Our prices are clear, every pack comes with 1 year of service and service warranty, and our service covers
          175+ pincodes. Riders and dealers can reach us easily on WhatsApp for help before and after buying.
        </P>

        <H2 id="faq">Common questions</H2>
        <div className="mt-4 space-y-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="rounded-xl border border-green-100 bg-green-50/50 p-4">
              <summary className="cursor-pointer text-[15px] font-semibold text-neutral-900">{q}</summary>
              <p className="mt-2 text-justify text-sm leading-7 text-neutral-700">{a}</p>
            </details>
          ))}
        </div>

        {/* enquiry banner */}
        <div className="mt-12 rounded-3xl bg-green-900 p-7 text-center text-white sm:p-10">
          <h2 className="text-2xl font-extrabold">Still confused? Let us pick the right pack for you</h2>
          <p className="mx-auto mt-3 max-w-md text-[15px] leading-7 text-green-50">
            Tell us your scooter model and daily kilometres, and our team will help you find a battery that matches
            your need. Dealer enquiries are welcome.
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

        <H2>Visit Omni Power in Patna</H2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <address className="rounded-2xl border border-green-100 p-5 text-sm not-italic leading-7 text-neutral-700">
            <b className="block text-neutral-900">Battery manufacturing unit</b>
            Pillar No. 163, near Bairiya Bus Stand, Pahari, Patna, Bihar 800030
          </address>
          <address className="rounded-2xl border border-green-100 p-5 text-sm not-italic leading-7 text-neutral-700">
            <b className="block text-neutral-900">Corporate office</b>
            Saguna Khagaul Road, opposite Zudio Store, Balaji Nagar, New Tarachak, Kaliket Nagar, Patna, Bihar 801503
          </address>
        </div>
      </div>

      {open && <EnquiryPopup battery="LFP vs NMC blog enquiry" onClose={() => setOpen(false)} />}
    </article>
  );
}