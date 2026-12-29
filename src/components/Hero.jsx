
function Hero() {
  return (
    <section
      id="home"
      className="max-w-[1240px] mx-auto px-6 py-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-medium leading-tight text-black">
            Navigating the digital landscape for success
          </h1>

          <p className="text-base text-gray-800 leading-relaxed mt-6 max-w-lg">
            Our digital marketing agency helps businesses
            grow and succeed online through a range of
            services including SEO, PPC, social media marketing,
            and content creation.
          </p>

          <button className="mt-7 bg-[#191A23] text-white px-7 py-4 rounded-xl hover:bg-lime-400 hover:text-black transition">
            Book a consultation
          </button>
        </div>

        {/* Right Illustration */}
        <div className="flex justify-center items-center">
          <img
            src="/image.png"
            alt="Digital marketing megaphone illustration"
            className="w-full max-w-[500px] object-contain"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;
