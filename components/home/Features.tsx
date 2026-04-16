import {
  ArrowRightLeft,
  ChevronRight,
  CreditCard,
  Globe2,
  Shield,
} from "lucide-react";
import Link from "next/link";

const cardDescription =
  "FramerBite gives you the blocks needed to create a truly professional website for your SaaS.";

const features = [
  {
    title: "Global Payment",
    description: cardDescription,
    icon: (
      <div className="relative inline-flex">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
          <CreditCard className="h-7 w-7" strokeWidth={1.75} />
        </span>
        <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-xl bg-lime-200 text-lime-900 shadow-sm ring-2 ring-white">
          <Globe2 className="h-4 w-4" strokeWidth={2} />
        </span>
      </div>
    ),
  },
  {
    title: "Multiple currency",
    description: cardDescription,
    icon: (
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
        <span className="relative flex items-center">
          <span className="absolute -left-2 flex h-7 w-7 items-center justify-center rounded-full bg-lime-200 text-xs font-bold text-lime-900 ring-2 ring-white">
            €
          </span>
          <ArrowRightLeft className="h-6 w-6 text-sky-700" strokeWidth={2} />
          <span className="absolute -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-lime-200 text-xs font-bold text-lime-900 ring-2 ring-white">
            $
          </span>
        </span>
      </span>
    ),
  },
  {
    title: "Online Payment",
    description: cardDescription,
    icon: (
      <div className="relative inline-flex">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
          <CreditCard className="h-7 w-7" strokeWidth={1.75} />
        </span>
        <span className="absolute -right-1 -top-1 flex h-9 w-9 items-center justify-center rounded-xl bg-lime-200 text-lime-900 shadow-sm ring-2 ring-white">
          <Shield className="h-5 w-5" strokeWidth={2} aria-hidden />
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-[11px] font-bold leading-none">
            $
          </span>
        </span>
      </div>
    ),
  },
];

const Features = () => {
  return (
    <section className="relative overflow-hidden bg-gray-50 py-16 md:py-20">
      <div
        className="pointer-events-none absolute -bottom-8 right-0 h-48 w-64 opacity-[0.35] md:h-64 md:w-80"
        aria-hidden
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            rgb(147 197 253 / 0.5) 0px,
            rgb(147 197 253 / 0.5) 1px,
            transparent 1px,
            transparent 10px
          )`,
        }}
      />
      <div
        className="pointer-events-none absolute bottom-6 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-red-500 md:bottom-8"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-12 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#1a1a1a] md:text-4xl">
              PayCollab Features
            </h2>
            <p className="mt-3 text-base text-gray-600 md:text-lg">
              FramerBite gives you the blocks to create a truly professional
              website.
            </p>
          </div>
          <Link
            href="#"
            className="inline-flex w-fit shrink-0 items-center gap-1 rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-[#1a1a1a] shadow-sm transition-colors hover:border-gray-400 hover:bg-gray-50"
          >
            Explore All
            <ChevronRight className="h-4 w-4 text-gray-500" aria-hidden />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {features.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-2xl bg-white p-6  md:p-8"
            >
              <div className="mb-5">{item.icon}</div>
              <h3 className="text-lg font-bold text-[#1a1a1a] md:text-xl">
                {item.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600 md:text-[15px]">
                {item.description}
              </p>
              <Link
                href="#"
                className="mt-6 inline-flex items-center gap-0.5 text-sm font-semibold text-blue-500 hover:text-blue-600"
              >
                Learn More
                <ChevronRight className="h-4 w-4" aria-hidden />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
