function ComingSoon() {
  return (
    <section className="relative overflow-hidden md:py-28 py-16 bg-white min-h-[600px] lg:min-h-[700px] flex items-center">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#f55b09]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#7ca2b5]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="max-w-3xl mx-auto text-center">

          {/* Main Heading */}
          <h1
            className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-[#210f0d] mb-6 leading-tight"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="100"
          >
            Coming{" "}
            <span className="relative">
              <span className="relative z-10 text-[#f55b09]">Soon</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-[#f55b09]/20 -z-0 rounded-full"></span>
            </span>
          </h1>

          {/* Description */}
          <p
            className="text-xl lg:text-2xl text-[#736563] leading-relaxed mb-10"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            We're working hard to bring you something amazing. Stay tuned for
            updates and exciting new features.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ComingSoon;
