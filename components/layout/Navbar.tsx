import Link from "next/link";

const Navbar = () => {
  return (
    <header className="w-full bg-white px-4 md:px-8 lg:px-16 py-4 flex items-center justify-between border-b border-gray-100/0">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <svg
          className="w-8 h-8 text-[#5b61f8]"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 2C12.5523 2 13 2.44772 13 3V9.58L19.16 6.02C19.64 5.75 20.25 5.91 20.53 6.39C20.8 6.87 20.64 7.48 20.16 7.75L14 11.31L20.16 14.86C20.64 15.14 20.8 15.75 20.53 16.23C20.25 16.7 19.64 16.86 19.16 16.59L13 13.03V19.59C13 20.14 12.5523 20.59 12 20.59C11.4477 20.59 11 20.14 11 19.59V13.03L4.84 16.59C4.36 16.86 3.75 16.7 3.47 16.23C3.2 15.75 3.36 15.14 3.84 14.86L10 11.31L3.84 7.75C3.36 7.48 3.2 6.87 3.47 6.39C3.75 5.91 4.36 5.75 4.84 6.02L11 9.58V3C11 2.44772 11.4477 2 12 2Z" />
        </svg>
        <span className="text-[24px] font-bold text-[#1e2235] tracking-tight">
          BlazeX
        </span>
      </div>

      {/* Navigation Links */}
      <nav className="hidden md:flex items-center space-x-10">
        <div className="flex items-center space-x-1 cursor-pointer group">
          <span className="text-[15px] font-[600] text-[#1e2235]">
            All Pages
          </span>
          <svg
            className="w-4 h-4 text-[#1e2235] mt-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M19 9l-7 7-7-7"
            ></path>
          </svg>
        </div>
        <Link
          href="#"
          className="text-[15px] font-[600] text-[#1e2235] hover:text-[#5b61f8] transition-colors"
        >
          Pricing
        </Link>
        <Link
          href="#"
          className="text-[15px] font-[600] text-[#1e2235] hover:text-[#5b61f8] transition-colors"
        >
          Contact
        </Link>
        <Link
          href="#"
          className="text-[15px] font-[600] text-[#1e2235] hover:text-[#5b61f8] transition-colors"
        >
          About
        </Link>
      </nav>

      {/* Action Buttons */}
      <div className="flex items-center space-x-8">
        <Link
          href="#"
          className="hidden md:block text-[15px] font-[600] text-[#1e2235] hover:text-[#5b61f8] transition-colors"
        >
          Sign In
        </Link>
        <button className="bg-[#5b61f8] hover:bg-[#4a50e7] text-white px-7 py-3 rounded-full text-[15px] font-semibold transition-colors shadow-sm">
          Get This Template
        </button>
      </div>
    </header>
  );
};

export default Navbar;
