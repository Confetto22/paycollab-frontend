const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-white px-4 py-8 md:py-16 md:px-8 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-7xl flex flex-col-reverse lg:grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        {/* Left Column */}
        <div className="flex flex-col space-y-6 sm:space-y-8 max-w-[540px] z-10 w-full items-center lg:items-start text-center lg:text-left mt-4 lg:mt-0">
          <div className="flex justify-center w-full lg:hidden mb-[-0.5rem]">
            <svg
              className="w-5 h-5 text-[#1e2235]"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
              stroke="currentColor"
              fill="none"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </div>
          <h1 className="text-[2.75rem] font-extrabold tracking-tight text-[#1e2235] leading-[1.05] sm:text-6xl lg:text-[4rem]">
            Connect with your customers & take feedbacks.
          </h1>
          <p className="text-[1.05rem] sm:text-[1.1rem] text-[#424856] leading-relaxed font-medium">
            FramerBite gives you the blocks needed to create a truly
            professional website for your SaaS.
          </p>

          <div className="flex flex-col space-y-5 pt-3 w-full max-w-md lg:max-w-none mx-auto lg:mx-0">
            <form className="flex flex-col sm:flex-row w-full items-center gap-4 sm:gap-0 sm:justify-between sm:rounded-full sm:border sm:border-gray-300 sm:p-1.5 focus-within:border-[#5b61f8] focus-within:ring-1 focus-within:ring-[#5b61f8] bg-transparent sm:bg-white sm:shadow-sm transition-all duration-300">
              <input
                type="email"
                placeholder="Enter email address"
                className="w-full sm:w-auto flex-grow bg-white sm:bg-transparent px-6 py-[1.1rem] sm:py-2.5 text-[15.5px] sm:text-[15px] text-gray-700 outline-none placeholder:text-gray-500 rounded-full sm:rounded-none border border-gray-300 sm:border-none focus:border-[#5b61f8] focus:ring-1 focus:ring-[#5b61f8] sm:focus:ring-0 sm:focus:border-none shadow-sm sm:shadow-none"
                required
              />
              <div className="relative w-full sm:w-auto">
                <button
                  type="submit"
                  className="w-full sm:w-auto whitespace-nowrap rounded-full bg-[#5b61f8] hover:bg-[#4a50e7] px-7 py-[1.1rem] sm:py-3 text-[16px] sm:text-[15px] font-semibold text-white transition-colors shadow-md sm:shadow-sm"
                >
                  Get Started Now
                </button>
                {/* Made in Framer Badge (Mobile Only) */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-[15%] sm:hidden bg-white px-2.5 py-1.5 rounded-lg shadow-md flex items-center space-x-1.5 text-[10px] font-bold text-gray-800 border border-gray-100 z-20 pointer-events-none">
                  <svg
                    className="w-3 h-3 text-black"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M0 7L7 0V7L14 14H7L0 7Z" fill="currentColor" />
                    <path d="M7 0L14 7V14L7 7L0 0Z" fill="currentColor" />
                  </svg>
                  <span>Made in Framer</span>
                </div>
              </div>
            </form>

            <div className="hidden sm:flex items-center space-x-6 text-[14px] text-[#6d7587] font-medium pt-1">
              <div className="flex items-center space-x-2">
                <svg
                  className="w-4 h-4 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
                <span>No Credit Card Required</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg
                  className="w-4 h-4 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
                <span>Cancel Anytime</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}

        {/* Background Image Container */}
        <div className="relative w-full  max-w-[80%] md:max-w-full rounded-[1.5rem] lg:rounded-[2rem] overflow-hidden mx-auto aspect-6/7 md:aspect-7/6">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop"
            alt="Professional User"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
