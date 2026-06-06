export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf9f6] text-black">
      {/* NAVBAR */}
      <nav className="w-full h-[96px] bg-[#eeeeee] border-b border-gray-300 flex items-center justify-between px-12">
        {/* Logo */}
        <div className="text-[28px] font-extrabold tracking-[-1px] leading-none whitespace-nowrap">
          VIBHU ENTERPRISES
        </div>

        {/* Center Menu */}
        <div className="hidden md:flex items-center gap-6 text-[14px] font-medium tracking-[0.18em]">
          <a
            href="#products"
            className="px-5 py-3 rounded-full transition-all duration-300 hover:bg-black hover:text-white active:bg-white active:text-black"
          >
            PRODUCTS
          </a>

          <a
            href="#about"
            className="px-5 py-3 rounded-full transition-all duration-300 hover:bg-black hover:text-white active:bg-white active:text-black"
          >
            ABOUT US
          </a>

          <a
            href="#contact"
            className="px-5 py-3 rounded-full transition-all duration-300 hover:bg-black hover:text-white active:bg-white active:text-black"
          >
            CONTACT US
          </a>

          <a
            href="#about"
            className="px-5 py-3 rounded-full transition-all duration-300 hover:bg-black hover:text-white active:bg-white active:text-black"
          >
            ABOUT
          </a>
        </div>

        {/* Right Icons */}
        <div className="hidden md:flex items-center gap-7">
          {/* Search Icon */}
          <button
            aria-label="Search"
            className="p-2 rounded-full transition-all duration-300 hover:bg-black hover:text-white active:bg-white active:text-black"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <circle cx="10.5" cy="10.5" r="7" />
              <line x1="16" y1="16" x2="22" y2="22" />
            </svg>
          </button>

          {/* Bag Icon */}
          <button
            aria-label="Bag"
            className="p-2 rounded-full transition-all duration-300 hover:bg-black hover:text-white active:bg-white active:text-black"
          >
            <svg
              width="29"
              height="29"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 8h12l1 13H5L6 8z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
          </button>

          {/* Globe Icon */}
          <button
            aria-label="Language"
            className="p-2 rounded-full transition-all duration-300 hover:bg-black hover:text-white active:bg-white active:text-black"
          >
            <svg
              width="29"
              height="29"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18" />
              <path d="M12 3c2.5 2.4 3.8 5.4 3.8 9s-1.3 6.6-3.8 9" />
              <path d="M12 3c-2.5 2.4-3.8 5.4-3.8 9s1.3 6.6 3.8 9" />
            </svg>
          </button>
        </div>
      </nav>

      {/* HERO WITHOUT IMAGE */}
      <section className="px-12 py-24">
        <div className="max-w-[1400px] mx-auto">
          <p className="tracking-[0.5em] text-sm mb-8 text-gray-700">
            HOSPITAL FURNITURE
          </p>

          <h1 className="text-[72px] font-semibold leading-tight max-w-[1100px]">
            Quality Medical Furniture <br />
            for Modern Healthcare
          </h1>

          <p className="mt-8 text-[22px] text-gray-600 leading-9 max-w-[850px]">
            Vibhu Enterprises provides premium hospital beds, stretchers,
            trolleys, bedside lockers and medical furniture for hospitals,
            clinics and healthcare centers.
          </p>

          <a
            href="#contact"
            className="inline-block mt-10 bg-black text-white px-12 py-5 rounded-md text-[17px] font-medium transition-all duration-300 hover:bg-white hover:text-black hover:shadow-xl border border-black"
          >
            Contact Us
          </a>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="bg-white px-12 py-16">
        <h2 className="text-4xl font-semibold text-center">Our Products</h2>
        <div className="w-20 h-[2px] bg-black mx-auto mt-4 mb-12"></div>

        <div className="max-w-[1100px] mx-auto grid md:grid-cols-3 gap-6">
          {/* Hospital Bed */}
          <div className="border rounded-lg p-5 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:border-black">
            <div className="h-56 rounded-md bg-[#f1f1f1] flex items-center justify-center text-gray-500">
              Hospital Bed
            </div>
            <h3 className="text-2xl mt-5">Hospital Beds</h3>
            <p className="text-gray-600 mt-2">
              Strong and comfortable beds for hospitals and clinics.
            </p>
          </div>

          {/* Patient Stretcher */}
          <div className="border rounded-lg p-5 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:border-black">
            <div className="h-56 rounded-md bg-[#f1f1f1] flex items-center justify-center text-gray-500">
              Patient Stretcher
            </div>
            <h3 className="text-2xl mt-5">Patient Stretchers</h3>
            <p className="text-gray-600 mt-2">
              Durable stretchers for safe patient movement.
            </p>
          </div>

          {/* Medical Trolley */}
          <div className="border rounded-lg p-5 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:border-black">
            <div className="h-56 rounded-md bg-[#f1f1f1] flex items-center justify-center text-gray-500">
              Medical Trolley
            </div>
            <h3 className="text-2xl mt-5">Medical Trolleys</h3>
            <p className="text-gray-600 mt-2">
              Reliable trolleys for medical and hospital use.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-12 py-20 text-center bg-[#faf9f6]">
        <h2 className="text-4xl font-semibold">About Us</h2>

        <p className="max-w-3xl mx-auto mt-6 text-lg text-gray-600">
          Vibhu Enterprises specializes in high-quality hospital furniture and
          medical equipment. We focus on durability, comfort, customer
          satisfaction and reliable service for hospitals, clinics and healthcare
          centers.
        </p>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="bg-black text-white px-12 py-16 text-center"
      >
        <h2 className="text-4xl font-semibold">Contact Us</h2>

        <p className="mt-6">Phone: +91 8573033021</p>
        <p>Email: vibhuenterprises@gmail.com</p>
        <p>Location: Varanasi, Uttar Pradesh</p>

        <a
          href="https://wa.me/91XXXXXXXXXX"
          className="inline-block mt-8 bg-white text-black px-8 py-4 rounded-md font-medium transition-all duration-300 hover:bg-black hover:text-white border border-white"
        >
          WhatsApp Us
        </a>
      </section>
    </main>
  );
}