import { Link } from "react-router-dom";
import nmc from "../assets/nmc.png";

const articles = [
  {
    category: "Battery Guide",
    title: "LFP vs NMC: Which Lithium Battery Is Right for Your Electric Scooter?",
    excerpt:
      "Both chemistries power today's e-scooters, but they differ in life, safety and cost. Learn how to choose the right battery for your daily ride.",
    href: "/blog/lfp-vs-nmc",
    image: nmc,
  },
];

export default function Blogpage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-white">
      <header className="mx-auto max-w-6xl px-5 pb-10 pt-28 text-center sm:px-8 lg:px-12">
        <h1 className="text-[35px] font-black tracking-tight text-neutral-900 sm:text-[45px]">
          Our <span className="text-green-700">Blog</span>
        </h1>
        <span className="mx-auto mt-1 block h-0.5 w-16 rounded-full bg-gradient-to-r from-green-700 to-lime-400" />
        <p className="mx-auto mt-3 max-w-xl text-[13px] leading-6 text-neutral-600 sm:text-sm">
          Battery tips and buying guides for your electric ride.
        </p>
      </header>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 lg:px-12" aria-labelledby="latest-articles">
        <div className="mb-6 flex items-center gap-4">
          <h2 id="latest-articles" className="text-[19px] font-extrabold text-neutral-900">
            Latest Articles
          </h2>
          <span className="h-px flex-1 bg-green-200" />
          <p className="text-[11px] text-neutral-500">
            {articles.length} {articles.length === 1 ? "article" : "articles"}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Link
              key={article.href}
              to={article.href}
              className="group flex flex-col overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-green-900/10"
            >
              <div className="aspect-[16/10] overflow-hidden bg-green-50">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-green-700">
                  {article.category}
                </span>
                <h3 className="mt-2 text-[15px] font-bold leading-snug text-neutral-900 group-hover:text-green-800">
                  {article.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-5 text-neutral-600">{article.excerpt}</p>
                <span className="mt-auto pt-4 text-[13px] font-bold text-green-800">
                  Read article <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}