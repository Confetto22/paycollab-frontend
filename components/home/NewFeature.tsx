import { CheckIcon, ChevronRight } from "lucide-react";
import Link from "next/link";
const NewFeature = () => {
  const features = [
    "Mobile app easy management & access",
    "BlazeX of features for handle the card easily",
    "Strong security team",
  ];
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-11 max-w-7xl mx-auto py-16 px-8">
      <div className=" flex flex-col items-start justify-center gap-5 md:gap-1">
        <h3 className="uppercase text-[#5969fc] font-bold text-sm md:mb-4">
          New Feature
        </h3>
        <h2 className="text-4xl md:text-6xl font-bold md:max-w-lg md:mb-12 leading-[2.5rem] md:leading-[4rem]">
          Your digital revolution starts
        </h2>
        <p className="text-md md:text-2xl md:leading-10 text-black/70 md:max-w-lg">
          FramerBite gives you the blocks needed to create a truly professional
          website for your SaaS is a long established fact that a reader.
        </p>
        <div className="md:mt-10 flex flex-col md:flex-row items-center gap-5">
          <Link
            href={"#"}
            className="bg-[#5969fc] text-white py-3 px-6 rounded-full"
          >
            More About PayCollab
          </Link>
          <Link href={"#"} className="flex items-center group py-1">
            Request A Free Demo{" "}
            <ChevronRight
              size={18}
              className="relative group-hover:left-4 ease-in-out duration-300 left-0"
            />
          </Link>
        </div>
      </div>
      <div className="bg-[url('https://framerusercontent.com/images/DIeWrmEkdVpB7G83egOYGwxS0.png?width=1230&height=1284')] bg-cover bg-center md:aspect-4/4 aspect-4/5 px-7 py-8 flex items-end justify-start rounded-2xl">
        <div className="flex flex-col items-start justify-start gap-3 w-full">
          {features.map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-2 bg-white px-2 rounded-full py-2"
            >
              <span>
                <CheckIcon className="w-5 h-5 text-white bg-[#e97a57] rounded-full p-1" />
              </span>
              <h3 className="md:text-sm text-xs">{feature}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewFeature;
