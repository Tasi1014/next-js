import HomeFooter from "@/components/Footer/HomeFooter";
import Hero from "@/components/Hero/Hero";





const navLinks = ["Collections", "New Arrivals", "Shop All", "Journal", "Sustainability"];

const collections = [
  { label: "Women", img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop" },
  { label: "Men", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop" },
  { label: "Accessories", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop" },
];

const products = [
  { name: "The Signature Tee", price: "$120.00", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop" },
  { name: "Modern Tailored Trouser", price: "$240.00", img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=600&auto=format&fit=crop" },
  { name: "Structured Leather Mini", price: "$350.00", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=600&auto=format&fit=crop" },
  { name: "Cashmere Blend Knit", price: "$195.00", img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=600&auto=format&fit=crop" },
];

export default function Home() {
  return (
    <div className="font-sans bg-white text-[#1d1b20]">

      {/* ── HERO ── */}
      <Hero/>

      {/* ── COLLECTIONS ── */}
      <section className="max-w-[1440px] mx-auto px-16 py-20">
        <div className="grid grid-cols-3 gap-6">
          {collections.map(({ label, img }) => (
            <div key={label} className="relative rounded-2xl overflow-hidden h-[420px] cursor-pointer group">
              <img
                src={img}
                alt={label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.55) 30%, transparent 70%)" }}
              />
              <div className="absolute bottom-7 left-6">
                <p className="text-white text-[22px] font-bold mb-2">{label}</p>
                <span className="text-white text-[11px] font-bold tracking-[0.12em] uppercase border-b-2 border-[#c9a74d] pb-0.5">
                  Shop Collection
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURED ESSENTIALS ── */}
      <section className="bg-[#f2ecf4] py-20 px-16">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-[36px] font-extrabold">Featured Essentials</h2>
            <a href="#" className="text-xs font-bold tracking-[0.1em] uppercase text-[#4f378a] no-underline hover:opacity-70 transition-opacity">
              View All
            </a>
          </div>

          <div className="grid grid-cols-4 gap-6">
            {products.map(({ name, price, img }) => (
              <div key={name} className="group bg-white rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.06)] cursor-pointer">
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={img}
                    alt={name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="flex items-center gap-2 px-6 py-3 bg-[#4f378a] text-white text-sm font-semibold rounded-full cursor-pointer border-none">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                      </svg>
                      Add to Cart
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm font-semibold mb-1">{name}</p>
                  <p className="text-sm text-[#49454f]">{price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROMO BANNER ── */}
      <section className="bg-[#4f378a] py-6 px-16">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
            </svg>
            <span className="text-white text-base font-extrabold tracking-widest uppercase">
              Flat 30% Off Winter Essentials
            </span>
          </div>
          <button className="px-7 py-3 bg-transparent text-white border-2 border-white text-sm font-bold rounded-md cursor-pointer hover:bg-white/10 transition-colors">
            Claim Offer
          </button>
        </div>
      </section>

      {/* ── OUR STORY ── */}
      <section className="py-24 px-16">
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 gap-20 items-center">
          <div className="rounded-2xl overflow-hidden h-[480px]">
            <img
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=800&auto=format&fit=crop"
              alt="Our Story"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-bold tracking-[0.15em] uppercase text-[#4f378a] mb-4">Our Story</p>
            <h2 className="text-[40px] font-extrabold leading-[1.2] mb-6">Quality without compromise.</h2>
            <p className="text-[15px] leading-[1.7] text-[#49454f] mb-5">
              PEAK was founded on the belief that luxury should be defined by material integrity and timeless design
              rather than logos. Our commitment to sustainability ensures that every piece is crafted with care for
              both the wearer and the planet.
            </p>
            <p className="text-[15px] leading-[1.7] text-[#49454f] mb-8">
              We source only the finest natural fibers and work with family-owned mills to create a wardrobe that lasts a lifetime.
            </p>
            <a href="#" className="text-sm font-bold text-[#1d1b20] no-underline border-b-2 border-[#1d1b20] pb-0.5 hover:opacity-60 transition-opacity">
              Learn More About Our Ethics
            </a>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="bg-[#f2ecf4] py-20 px-16">
        <div className="max-w-[1440px] mx-auto grid grid-cols-3 gap-12 text-center">
          {[
            {
              title: "Free Shipping",
              desc: "Complimentary delivery on all orders over $150.",
              icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4f378a" strokeWidth="2">
                  <rect x="1" y="3" width="15" height="13"/><path d="m16 8 5 1 2 5-2 2h-5"/>
                  <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
                </svg>
              ),
            },
            {
              title: "Eco-Friendly",
              desc: "Plastic-free packaging and carbon-neutral shipping.",
              icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4f378a" strokeWidth="2">
                  <path d="M17 8C8 10 5.9 16.17 3.82 19.5"/><path d="M9.5 3.4a10 10 0 0 1 11 14.5"/>
                  <path d="M12 12a4 4 0 0 1-4 4"/>
                </svg>
              ),
            },
            {
              title: "24/7 Support",
              desc: "Dedicated assistance for all your style needs.",
              icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4f378a" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.34a2 2 0 0 1 2-1.17h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.72a16 16 0 0 0 6 6l1.12-1.12a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              ),
            },
          ].map(({ title, desc, icon }) => (
            <div key={title}>
              <div className="w-16 h-16 rounded-full bg-[#e9ddff] flex items-center justify-center mx-auto mb-5">
                {icon}
              </div>
              <h3 className="text-lg font-bold mb-2.5">{title}</h3>
              <p className="text-sm text-[#49454f] leading-[1.6]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      

    </div>
  );
}
