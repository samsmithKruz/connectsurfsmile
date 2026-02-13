function AboutHero() {
  return (
    <section className="relative pt-32 pb-10 lg:pt-40 bg-white overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute top-0 -left-40 w-80 h-80 bg-[#f55b09] rounded-full blur-3xl"
          data-aos="fade-right"
          data-aos-duration="1500"
        ></div>
        <div
          className="absolute bottom-0 -right-40 w-80 h-80 bg-[#7ca2b5] rounded-full blur-3xl"
          data-aos="fade-left"
          data-aos-duration="1500"
          data-aos-delay="200"
        ></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Eyebrow text */}
          <div
            className="mb-6"
            data-aos="fade-down"
            data-aos-duration="800"
            data-aos-delay="100"
            data-aos-easing="ease-out-cubic"
          >
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#736563]">
              About Connect Surf and Smile
            </span>
          </div>

          {/* Main heading */}
          <h1
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#210f0d] mb-8 leading-tight"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
            data-aos-easing="ease-out-cubic"
          >
            Building Nigeria's most{" "}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10 text-[#f55b09]">reliable</span>
              <span
                className="absolute bottom-3 left-0 w-full h-4 bg-[#f55b09]/10 -z-0 rounded-full"
                data-aos="zoom-in"
                data-aos-duration="800"
                data-aos-delay="600"
              ></span>
            </span>{" "}
            <br className="hidden sm:block" />
            telecommunications network
          </h1>

          {/* Description */}
          <p
            className="text-lg lg:text-xl text-[#736563] max-w-3xl mx-auto leading-relaxed"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="400"
            data-aos-easing="ease-out-cubic"
          >
            From our headquarters in Uyo, Akwa Ibom State, we're delivering
            innovative tri-play solutions that connect millions of Nigerians to
            the digital future.
          </p>

          {/* Decorative line */}
          <div
            className="w-24 h-1 bg-[#f55b09]/30 mx-auto mt-12"
            data-aos="zoom-in"
            data-aos-duration="1000"
            data-aos-delay="600"
          ></div>
        </div>
      </div>
    </section>
  );
}

export default AboutHero;
