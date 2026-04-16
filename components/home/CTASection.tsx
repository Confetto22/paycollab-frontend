const CTASection = () => {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="flex flex-col items-stretch gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="max-w-xl text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] md:text-4xl">
              Ready to jump in?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#64748b] md:text-lg">
              FramerBite gives you the blocks needed to create a truly
              professional website for your SaaS.
            </p>
          </div>

          <div className="relative w-full max-w-xl lg:max-w-[min(100%,28rem)] lg:shrink-0">
            <form
              className="flex w-full flex-col gap-4 sm:flex-row sm:items-stretch sm:gap-0 sm:rounded-full sm:border sm:border-gray-300 sm:bg-white sm:p-1.5 sm:shadow-sm sm:transition-all sm:duration-300 sm:focus-within:border-[#5065f6] sm:focus-within:ring-1 sm:focus-within:ring-[#5065f6]"
              action="#"
              method="post"
            >
              <label htmlFor="cta-email" className="sr-only">
                Email address
              </label>
              <input
                id="cta-email"
                name="email"
                type="email"
                placeholder="Enter email address"
                required
                autoComplete="email"
                className="w-full flex-1 rounded-full border border-gray-300 bg-white px-6 py-[1.1rem] text-[15px] text-gray-800 shadow-sm outline-none placeholder:text-gray-500 focus:border-[#5065f6] focus:ring-1 focus:ring-[#5065f6] sm:border-none sm:bg-transparent sm:py-2.5 sm:shadow-none sm:focus:ring-0"
              />
              <div className="w-full sm:w-auto sm:shrink-0">
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#5065f6] px-7 py-[1.1rem] text-[15px] font-semibold text-white shadow-md transition-colors hover:bg-[#4357d9] sm:py-3 sm:shadow-sm"
                >
                  Get Started Now
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
