import { Link } from "react-router-dom";
import aboutVideo from "../assets/about.mp4";

const shape =
  "rounded-[16px_64px_16px_64px] lg:rounded-[20px_90px_20px_90px]";

const para =
  "max-w-[60ch] text-justify hyphens-auto text-[15px] leading-7 text-slate-600";

const cards = [
  {
    title: "Our Mission",
    text: "To provide dependable energy solutions through quality products, advancing technology and better service, while building lasting relationships with our dealers and customers.",
    // target icon
    icon: "M12 2a10 10 0 1 0 10 10M12 6a6 6 0 1 0 6 6M12 12l9-9M16 3h5v5",
    shape: "rounded-[18px_56px_18px_56px]",
  },
  {
    title: "Our Vision",
    text: "To establish Omni Power as one of India’s most trusted and recognised names in lithium battery technology.",
    // eye icon
    icon: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
    shape: "rounded-[56px_18px_56px_18px]",
  },
];

// Hover (mobile par tap) se card green ho jata hai
function InfoCard({ title, text, icon, shape }) {
  return (
    <article
      tabIndex={0}
      className={`group relative isolate overflow-hidden border border-green-100 flex items-start gap-4 bg-white p-5 shadow-lg shadow-green-900/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-green-900/25 focus:-translate-y-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-lime-400 motion-reduce:transition-none lg:gap-5 lg:px-8 lg:py-6 ${shape}`}
    >
      {/* icon ke peeche se green rang phailta hai */}
      <span className="absolute left-5 top-5 -z-10 h-12 w-12 rounded-full bg-green-700 transition-transform duration-700 ease-out group-hover:scale-[32] group-focus:scale-[32] motion-reduce:transition-none lg:left-8 lg:top-6" />

      {/* bada halka icon, corner me */}
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="absolute -bottom-8 -right-8 h-28 w-28 text-green-600/10 transition-all duration-700 group-hover:-rotate-12 group-hover:text-white/15 group-focus:-rotate-12 group-focus:text-white/15">
        <path d={icon} />
      </svg>

      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white transition-transform duration-700 group-hover:rotate-[360deg] group-focus:rotate-[360deg] motion-reduce:transition-none">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-6 w-6">
          <path d={icon} />
        </svg>
      </div>

      <div>
      <h3 className="mb-2 text-xl font-bold text-green-900 transition-colors duration-500 group-hover:text-white group-focus:text-white">
        {title}
      </h3>
      <p className="relative text-justify hyphens-auto text-[15px] leading-6 text-slate-600 transition-colors duration-500 group-hover:text-white group-focus:text-white">
        {text}
      </p>
      </div>
    </article>
  );
}

// src/assets me comp1, comp2, comp3 naam ki photos rakhein
const pics = import.meta.glob(
  "../assets/*.{jpg,jpeg,png,webp,avif,jfif,JPG,JPEG,PNG,WEBP,AVIF,JFIF}",
  { eager: true, query: "?url", import: "default" }
);
// "comp2", "Comp2", "comp 2", "comp-2" sab chalega
const pic = (n) =>
  Object.entries(pics).find(([path]) =>
    new RegExp(`/comp[ _-]?${n}\\b[^/]*$`, "i").test(path)
  )?.[1];

// message yahan badlein
const founder = {
  name: "Abhishek Anand",
  role: "Founder, Omni Power",
  quote: "A battery is a promise that you will reach home.",
  text: "When we started Omni Power in 2023, I kept one person in mind: the rider whose day’s earning depends on his vehicle. If the battery stops, his work stops. That is why we would rather grow steadily than cut corners. I want every dealer and customer to feel that when something goes wrong, we will pick up the phone and stand with them.",
};

const managers = [
  {
    n: 2,
    name: "Aman Bhagat",
    role: "Chief Manager",
    quote: "Good quality is what happens when nobody skips a step.",
    text: "My job is to make sure that what we promise is what reaches the customer. That means checking the small things, listening to our service team and fixing a problem at its root. Trust is built one battery at a time.",
  },
  {
    n: 3,
    name: "Sneha Surbhi",
    role: "Manager",
    quote: "Behind every order there is a person waiting.",
    text: "I like to know who we are working for. A dealer needs a clear answer and a rider needs quick help. When our team treats each call as their own problem, people come back, and they bring others with them.",
  },
];

function Photo({ n, alt, className = "" }) {
  return (
    <div className={`group relative ${className}`}>
      {/* peeche patli outline, hover par photo ke paas aati hai */}
      <span className="absolute inset-0 translate-x-3 translate-y-3 border border-green-700 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:translate-y-1.5" />
      <img
        src={pic(n)}
        alt={alt}
        className="relative aspect-[4/5] w-full bg-green-50 object-cover object-top"
      />
    </div>
  );
}

function Name({ name, role }) {
  return (
    <div className="mt-5 flex items-center gap-3">
      <span className="h-0.5 w-10 bg-green-700" />
      <p className="leading-tight">
        <span className="block font-semibold text-[#0f1f17]">{name}</span>
        <span className="text-sm text-slate-500">{role}</span>
      </p>
    </div>
  );
}

function Team() {
  return (
    <section className="bg-white px-5 py-14 lg:py-20">
      <div className="mx-auto max-w-[1000px]">
        <h2 className="border-b border-[#0f1f17] pb-4 font-serif text-3xl text-[#0f1f17] lg:text-4xl">
          The people behind Omni Power
        </h2>

        {/* Founder: badi photo */}
        <div className="mt-10 grid items-center gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16">
          <Photo n={1} alt={founder.name} className="mx-auto w-full max-w-[340px]" />
          <div>
            <blockquote className="font-serif text-3xl italic leading-snug text-green-900 lg:text-4xl">
              “{founder.quote}”
            </blockquote>
            <p className="mt-5 text-justify hyphens-auto leading-7 text-slate-600">
              {founder.text}
            </p>
            <Name {...founder} />
          </div>
        </div>

        {/* Managers: chhoti photo ke saath do column */}
        <div className="mt-14 grid border-t border-green-200 md:grid-cols-2">
          {managers.map((m, i) => (
            <div
              key={m.n}
              className={`pt-10 ${i ? "md:border-l md:border-green-200 md:pl-10" : "md:pr-10"}`}
            >
              <Photo n={m.n} alt={m.name} className="w-40" />
              <blockquote className="mt-8 font-serif text-2xl italic leading-snug text-green-900">
                “{m.quote}”
              </blockquote>
              <p className="mt-4 text-justify hyphens-auto leading-7 text-slate-600">
                {m.text}
              </p>
              <Name {...m} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <>
      {/* About */}
      <section
        id="about"
        className="overflow-hidden bg-gradient-to-br from-green-50 via-white to-lime-50 px-5 pb-10 pt-14 text-[#0f1f17] lg:pb-12 lg:pt-20"
      >
        <div className="mx-auto grid max-w-[1160px] items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-green-700">
              About Omni Power
            </p>
            <h2 className="mb-6 text-[clamp(27px,3.5vw,43px)] font-bold leading-[1.15] tracking-tight">
              Powering Today.
              <span className="block bg-gradient-to-r from-green-700 to-lime-600 bg-clip-text text-transparent">
                Empowering Tomorrow.
              </span>
            </h2>
            <p className={`mb-4 ${para}`}>
              Omni Power is a growing name in the battery industry, delivering
              reliable, high-performance{" "}
              <strong className="font-semibold text-[#0f1f17]">
                LFP and NMC lithium battery solutions
              </strong>{" "}
              for mobility, businesses and everyday needs.
            </p>
            <p className={`mb-4 ${para}`}>
              Our sales, technical, service and management teams work together so
              that every dealer, partner and rider gets a dependable product and
              responsive after-sales support.
            </p>
            <p className={para}>
              Since 2023, we have focused on quality, innovation and trust. We
              continue to strengthen our presence in India through better
              technology, dealer partnerships and improved service standards.
            </p>
            <Link
              to="/products"
              className="mt-7 inline-block rounded-full bg-green-700 px-6 py-3 text-[15px] font-semibold text-white shadow-lg shadow-green-700/25 hover:bg-green-800"
            >
              Explore our batteries
            </Link>
          </div>

          <div className="relative mx-auto w-full max-w-[460px] pb-2.5 pr-2.5">
            {/* patla, halka green frame */}
            <div
              className={`absolute bottom-0 left-5 right-0 top-5 bg-gradient-to-br from-lime-300 to-green-500 opacity-70 ${shape}`}
            />
            <video
              src={aboutVideo}
              autoPlay
              muted
              loop
              playsInline
              aria-label="About Omni Power video"
              className={`relative block aspect-square w-full border-[3px] border-white bg-green-900 object-cover shadow-xl shadow-green-900/15 ${shape}`}
            />
            {/* chhota badge */}
            <div className="absolute bottom-8 left-2 rounded-xl border-l-[3px] border-lime-600 bg-white/95 px-3 py-2 shadow-md lg:-left-3">
              <span className="block text-sm font-medium text-green-700">
                Since 2023
              </span>
              <span className="block text-[11px] font-light text-slate-600">
                Quality, Innovation and Trust
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision: halka background */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-green-50 px-6 pb-8 pt-4 lg:px-16 lg:pt-6">
        {/* separator: line ke beech bijli icon */}
        <div aria-hidden="true" className="mx-auto mb-6 flex max-w-[1160px] items-center gap-4">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-green-500" />
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-700 text-white ring-4 ring-green-100">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></svg>
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-green-500" />
        </div>
        {/* peeche bada halka naam */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-16 select-none whitespace-nowrap text-center text-[clamp(36px,7vw,88px)] font-black leading-none text-green-600/[0.06]">
          OMNI POWER
        </span>

        <div className="relative mx-auto max-w-[1160px]">
          <h2 className="text-center text-2xl font-extrabold text-[#0f1f17] lg:text-3xl">
            What drives <span className="text-green-700">us forward</span>
          </h2>
          {/* lehrati line */}
          <svg viewBox="0 0 200 16" fill="none" aria-hidden="true" className="mx-auto mb-6 mt-2 w-36">
            <path d="M2 10Q27 0 52 8T102 8T152 8T198 6" stroke="#65a30d" strokeWidth="3" strokeLinecap="round" />
          </svg>

          <div className="grid items-start gap-5 md:grid-cols-2">
            {cards.map((c) => (
              <InfoCard key={c.title} {...c} />
            ))}
          </div>

          <p className="mx-auto mt-8 w-fit rounded-full border border-green-200 bg-white px-5 py-2 text-center text-sm font-medium text-green-800 shadow-md shadow-green-900/5">
            We don’t just power vehicles. We power progress and possibilities.
          </p>
        </div>
      </section>

      <Team />
    </>
  );
}