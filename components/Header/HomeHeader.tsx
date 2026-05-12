import { FiShoppingCart } from "react-icons/fi";



export default function HomeHeader(){
    const navLinks = ["Collections", "New Arrivals", "Shop All", "Journal", "Sustainability"];
    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-[#e6e0e9]">
        <div className="max-w-1440px mx-auto px-8 flex items-center h-16 gap-10">
          {/* Logo */}
          <a href="/" className="text-[22px] font-extrabold tracking-wide text-[#1d1b20] no-underline shrink-0 hover:scale-110 transition-all duration-300">
            PEAK
          </a>

          {/* Center Nav */}
          <div className="flex-1 flex justify-center gap-8">
            {navLinks.map((label, i) => (
              <a
                key={label}
                href="#"
                className={`text-xs  font-semibold tracking-[0.1em] uppercase no-underline hover:scale-110 transition-all duration-300 pb-0.5 ${
                  i === 0
                    ? "text-[#4f378a] border-b-2 border-[#4f378a]"
                    : "text-[#49454f] hover:text-[#4f378a]"
                }`}
              >
                {label}
              </a>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-2">
            <button className="p-2 hover:text-[#4f378a] hover:scale-110 transition-all duration-300 bg-transparent border-none cursor-pointer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1d1b20" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
            <button className="p-2 hover:text-[#4f378a] hover:scale-110 transition-all duration-300 bg-transparent border-none cursor-pointer relative">
              <FiShoppingCart size={20} />
            </button>
            <button className="cursor-pointer text-white font-bold bg-[#4f378a] px-3 py-1 rounded-md hover:scale-110 transition-all duration-300 animate-bounce">
              Login
            </button>
          </div>
        </div>
      </nav>
    )
}