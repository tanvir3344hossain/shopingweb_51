export default function EasyFashionHomepage() {
  const latestPanjabi = [
    {
      name: "Easy Karukaj Panjabi",
      price: "৳2,250",
      image:
        "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Classic Sky Blue Panjabi",
      price: "৳2,450",
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Black Premium Panjabi",
      price: "৳2,180",
      image:
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Off White Elegant Panjabi",
      price: "৳2,300",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
    },
  ];

  const categoryTiles = [
    {
      title: "Easy Panjabi",
      image:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80",
      span: "col-span-1",
    },
    {
      title: "Easy Shirt",
      image:
        "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=900&q=80",
      span: "col-span-1",
    },
  ];

  const shirts = [
    {
      name: "Full Sleeve Classic Fit Shirt",
      price: "৳1,650",
      image:
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Printed Casual Shirt",
      price: "৳1,450",
      image:
        "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Navy Texture Shirt",
      price: "৳1,780",
      image:
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Check Classic Shirt",
      price: "৳1,590",
      image:
        "https://images.unsplash.com/photo-1603252109612-24fa03d1450f?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Summer Floral Shirt",
      price: "৳1,550",
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Purple Casual Shirt",
      price: "৳1,690",
      image:
        "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Festive Print Shirt",
      price: "৳1,820",
      image:
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Green Check Shirt",
      price: "৳1,760",
      image:
        "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=900&q=80",
    },
  ];

  const features = [
    {
      title: "Free Delivery",
      desc: "Inside Dhaka city and selected areas.",
    },
    {
      title: "Easy Policies",
      desc: "Exchange support in an easy way.",
    },
    {
      title: "Secure Payment",
      desc: "100% trusted payment methods.",
    },
    {
      title: "Over Thousands Style",
      desc: "Everything you need in one place.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f4f4] text-gray-900">
      <header className="bg-[#32b65d] text-white text-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2">
          <p>Easy Fashion inspired homepage demo</p>
          <p>Call us: +8801 701 123 930</p>
        </div>
      </header>

      <nav className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#32b65d] text-xl font-bold text-white">
              E
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-wide">EASY</h1>
              <p className="text-xs text-gray-500">Men's Fashion Store</p>
            </div>
          </div>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#" className="text-sm font-medium hover:text-[#32b65d]">Home</a>
            <a href="#collections" className="text-sm font-medium hover:text-[#32b65d]">Collections</a>
            <a href="#shirts" className="text-sm font-medium hover:text-[#32b65d]">Shirts</a>
            <a href="#about" className="text-sm font-medium hover:text-[#32b65d]">About</a>
            <a href="#contact" className="text-sm font-medium hover:text-[#32b65d]">Contact</a>
          </div>

          <button className="rounded-xl bg-[#32b65d] px-4 py-2 text-sm font-semibold text-white shadow hover:scale-[1.02] transition">
            Outlets
          </button>
        </div>
      </nav>

      <main>
        <section className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 pt-4 md:grid-cols-12">
          <div className="relative overflow-hidden rounded-[28px] md:col-span-12">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1600&q=80"
              alt="Hero fashion"
              className="h-[520px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-transparent" />
            <div className="absolute left-8 top-1/2 max-w-xl -translate-y-1/2 text-white md:left-14">
              <p className="mb-3 text-sm uppercase tracking-[0.35em] text-white/80">
                Easy Fit Premium
              </p>
              <h2 className="text-4xl font-extrabold leading-tight md:text-6xl">
                Polo T-Shirt
              </h2>
              <p className="mt-4 max-w-md text-sm text-white/85 md:text-base">
                Modern men’s fashion landing page with hero banner, category blocks,
                featured products, and a clean footer.
              </p>
              <div className="mt-6 flex gap-3">
                <button className="rounded-2xl bg-[#32b65d] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105">
                  Shop Now
                </button>
                <button className="rounded-2xl border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-black">
                  View Lookbook
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="collections" className="mx-auto max-w-7xl px-4 py-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {categoryTiles.map((item) => (
              <div
                key={item.title}
                className={`group relative overflow-hidden rounded-[24px] ${item.span}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-[360px] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-3xl font-extrabold uppercase tracking-wide">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-6">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h3 className="text-2xl font-bold">Latest Panjabi Collections</h3>
              <p className="text-sm text-gray-500">New arrival festive styles</p>
            </div>
            <button className="rounded-xl border px-4 py-2 text-sm font-medium hover:border-[#32b65d] hover:text-[#32b65d]">
              View All
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {latestPanjabi.map((item) => (
              <div
                key={item.name}
                className="overflow-hidden rounded-[22px] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <img src={item.image} alt={item.name} className="h-72 w-full object-cover" />
                <div className="p-4">
                  <h4 className="line-clamp-1 font-semibold">{item.name}</h4>
                  <p className="mt-1 text-sm text-gray-500">{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-6">
          <div className="relative overflow-hidden rounded-[28px] bg-[#dfeadb] px-6 py-12 md:px-12">
            <div className="grid items-center gap-8 md:grid-cols-3">
              <img
                src="https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80"
                alt="Jeans 1"
                className="mx-auto h-80 rounded-[24px] object-cover shadow-lg"
              />
              <div className="text-center">
                <p className="text-sm uppercase tracking-[0.3em] text-[#32b65d]">Autumn Winter</p>
                <h3 className="mt-2 text-5xl font-extrabold text-[#2d7c34]">JEANS</h3>
                <p className="mt-4 text-gray-600">Simple promo banner section like the reference design.</p>
              </div>
              <img
                src="https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80"
                alt="Jeans 2"
                className="mx-auto h-80 rounded-[24px] object-cover shadow-lg"
              />
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-6 md:grid-cols-3">
          <div className="rounded-[22px] bg-[#4caf50] p-5 text-white shadow">
            <p className="text-sm uppercase tracking-widest">Contact Us</p>
            <h4 className="mt-2 text-xl font-bold">Customer Support</h4>
            <p className="mt-2 text-white/85">+8801 701 123 930</p>
          </div>
          <div className="rounded-[22px] bg-white p-5 shadow">
            <p className="text-sm uppercase tracking-widest text-pink-500">Instagram</p>
            <h4 className="mt-2 text-xl font-bold">Visit Our Instagram Page</h4>
            <p className="mt-2 text-gray-600">Add social promo box here.</p>
          </div>
          <div className="rounded-[22px] bg-[#64d36f] p-5 text-white shadow">
            <p className="text-sm uppercase tracking-widest">WhatsApp</p>
            <h4 className="mt-2 text-xl font-bold">Service on WhatsApp</h4>
            <p className="mt-2 text-white/85">+8801 701 123 930</p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-6">
          <div className="relative overflow-hidden rounded-[28px]">
            <img
              src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1600&q=80"
              alt="Just in banner"
              className="h-[420px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/25" />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 text-2xl shadow-xl">
                ▶
              </button>
            </div>
          </div>
        </section>

        <section id="shirts" className="mx-auto max-w-7xl px-4 py-8">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#32b65d]">
              New Collection
            </p>
            <h3 className="mt-2 text-3xl font-extrabold uppercase">Just In</h3>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {shirts.map((item) => (
              <div
                key={item.name}
                className="overflow-hidden rounded-[20px] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <img src={item.image} alt={item.name} className="h-72 w-full object-cover" />
                <div className="p-4">
                  <h4 className="text-sm font-semibold leading-5">{item.name}</h4>
                  <p className="mt-1 text-sm text-gray-500">{item.price}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button className="rounded-2xl bg-[#32b65d] px-6 py-3 text-sm font-semibold text-white shadow transition hover:scale-105">
              Load More
            </button>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {features.map((item) => (
              <div key={item.title} className="rounded-[20px] bg-white p-6 text-center shadow-sm">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#ecf8ef] text-2xl">
                  ✦
                </div>
                <h4 className="font-bold text-[#2d7c34]">{item.title}</h4>
                <p className="mt-2 text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="relative mt-10 overflow-hidden bg-[#131313] text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80"
            alt="Footer background"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-6 px-4 py-16 md:grid-cols-4">
          <div className="rounded-[24px] bg-black/40 p-6 backdrop-blur-sm">
            <h3 className="text-3xl font-extrabold text-[#32b65d]">EASY</h3>
            <p className="mt-4 text-sm leading-6 text-white/75">
              Easy Fashion Ltd. provides modern men’s clothing with a stylish,
              premium, and clean online shopping experience.
            </p>
          </div>

          <div className="rounded-[24px] bg-[#78d882]/80 p-6 text-black">
            <h4 className="text-lg font-bold">Contact Info</h4>
            <div className="mt-4 space-y-2 text-sm">
              <p>example@easyfashion.com</p>
              <p>+8801 701 123 930</p>
              <p>Mohammadpur, Dhaka, Bangladesh</p>
            </div>
          </div>

          <div className="rounded-[24px] bg-black/40 p-6 backdrop-blur-sm">
            <h4 className="text-lg font-bold">Services & Help</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li>FAQ</li>
              <li>Contact Us</li>
              <li>Delivery Policy</li>
              <li>Order Payment</li>
              <li>Terms of Service</li>
            </ul>
          </div>

          <div className="rounded-[24px] bg-black/40 p-6 backdrop-blur-sm">
            <h4 className="text-lg font-bold">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li>Easy Panjabi</li>
              <li>Print Shirts</li>
              <li>Premium Jeans</li>
              <li>Offer Zone</li>
              <li>Easy Shop Outlets</li>
            </ul>
          </div>
        </div>

        <div className="relative border-t border-white/10 py-4 text-center text-sm text-white/60">
          © 2026 Easy Fashion Demo. Built with React + Tailwind CSS.
        </div>
      </footer>
    </div>
  );
}
