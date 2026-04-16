import { CheckIcon } from "lucide-react";
import Link from "next/link";

const imageBadges = [
  "Mobile app easy management & access",
  "PayCollab features to handle the card easily",
  "Strong security system",
];

const highlights = [
  "Seamless searching",
  "Get top 5% experts for your project",
  "Protected payment system",
];

const InnovateSection = () => {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-11 px-6 md:grid-cols-2 md:gap-14 md:px-8">
        <div className="relative w-full">
          <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl md:aspect-4/4">
            <img
              src="https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=1200&auto=format&fit=crop"
              alt="Person using the PayCollab app on a smartphone"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex flex-col items-start gap-3 md:bottom-7 md:left-7 md:right-auto">
            {imageBadges.map((label) => (
              <div
                key={label}
                className="flex max-w-full items-center gap-2 rounded-full bg-white py-2 pl-2 pr-4 shadow-md ring-1 ring-black/5"
              >
                <CheckIcon
                  className="h-5 w-5 shrink-0 rounded-full bg-[#e97a57] p-1 text-white"
                  strokeWidth={3}
                  aria-hidden
                />
                <p className="text-xs font-medium text-[#1a1d2f] md:text-sm">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6 md:gap-8">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#1a1d2f] md:text-4xl md:leading-[1.15] lg:text-[2.75rem]">
            Innovate your way to success with PayCollab
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-gray-600 md:text-lg">
            FramerBite gives you the blocks needed to create a truly
            professional website for your SaaS.
          </p>
          <ul className="flex flex-col gap-4">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckIcon
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#e97a57]"
                  strokeWidth={2.5}
                  aria-hidden
                />
                <span className="text-[15px] font-medium text-[#1a1d2f] md:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>
          <div className="pt-2">
            <Link
              href="#"
              className="inline-flex rounded-full bg-[#5d75f5] px-8 py-3.5 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-[#4c64e8]"
            >
              Get Started with PayCollab
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InnovateSection;
