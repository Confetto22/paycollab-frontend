const HowItWorks = () => {
  const works = [
    {
      id: "01",
      title: "Create account",
      text: "FramerBite gives you the blocks needed to create a truly professional.",
    },
    {
      id: "02",
      title: "Connect your website",
      text: "FramerBite gives you the blocks needed to create a truly professional.",
    },
    {
      id: "03",
      title: "Take feedback",
      text: "FramerBite gives you the blocks needed to create a truly professional.",
    },
  ];

  return (
    <section className="py-16 px-8 max-w-7xl mx-auto flex flex-col items-center justify-center">
      <h2 className="md:text-6xl text-4xl font-bold mb-12 text-center">
        How It Works?
      </h2>
      <div className="works grid grid-cols-1 md:grid-cols-3 gap-11">
        {works.map((work) => (
          <div
            className="flex flex-col items-center border-b-2 hover:border-blue-500 ease-in duration-200 border-gray-200 pb-12 px-6 gap-4 justify-center max-w-sm text-center"
            key={work.title}
          >
            <div className=" font-bold  py-3 px-3 rounded-sm bg-[#b3fc69]">
              <span className="text-black text-xl">{work.id}</span>
            </div>
            <h3 className="text-xl font-bold">{work.title}</h3>
            <p className="text-md text-gray-500">{work.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
