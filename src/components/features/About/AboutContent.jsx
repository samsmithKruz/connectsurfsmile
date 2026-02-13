function AboutContent() {
  return (
    <section className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            {/* Section Badge */}
            <div
              className="inline-flex items-center space-x-2"
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <div className="w-1 h-8 bg-[#f55b09] rounded-full"></div>
              <span className="text-sm font-semibold uppercase tracking-wider text-[#736563]">
                Who We Are
              </span>
            </div>

            {/* Heading */}
            <h2
              className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#210f0d] leading-tight"
              data-aos="fade-right"
              data-aos-duration="1000"
              data-aos-delay="100"
            >
              About{" "}
              <span className="relative">
                <span className="relative z-10 text-[#f55b09]">
                  Connect Surf and Smile
                </span>
                <span className="absolute bottom-2 left-0 w-full h-4 bg-[#f55b09]/20 -z-0 rounded-full"></span>
              </span>
            </h2>

            {/* Description */}
            <div
              className="space-y-6 text-[#736563] leading-relaxed"
              data-aos="fade-right"
              data-aos-duration="1000"
              data-aos-delay="200"
            >
              <p className="text-lg">
                <span className="font-semibold text-[#210f0d]">
                  Connect Surf and Smile Limited
                </span>{" "}
                is a pioneering technology company specializing in the design,
                development, and marketing of innovative telecommunications
                solutions. Our head office is located in Uyo, Akwa Ibom State.
              </p>
              <p className="text-lg">
                We offer tri-play access services through both traditional wired
                (fiber optics) and wireless technology, providing fixed
                broadband Internet and telephony services at affordable rates.
              </p>
            </div>

            {/* Stats Row */}
            <div
              className="grid grid-cols-3 gap-6 pt-4"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="300"
            >
              <div>
                <div className="text-3xl font-bold text-[#f55b09]">2020</div>
                <div className="text-sm text-[#736563]">Founded</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#f55b09]">7+</div>
                <div className="text-sm text-[#736563]">States</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#f55b09]">4</div>
                <div className="text-sm text-[#736563]">Licenses</div>
              </div>
            </div>

            {/* Head Office Badge */}
            <div
              className="flex items-center space-x-3 pt-4"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay="400"
            >
              <div className="w-12 h-12 bg-[#f55b09]/10 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-[#f55b09]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-[#210f0d]">
                  Headquarters
                </p>
                <p className="text-sm text-[#736563]">
                  EniPaul Plaza, 253 Oron Road, Uyo, Akwa Ibom State
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Image Grid (from your Elementor) */}
          <div className="relative">
            {/* Background decorative element */}
            <div
              className="absolute -top-10 -right-10 w-64 h-64 bg-[#f55b09]/5 rounded-full blur-3xl"
              data-aos="zoom-in"
              data-aos-duration="1500"
            ></div>
            <div
              className="absolute -bottom-10 -left-10 w-64 h-64 bg-[#7ca2b5]/10 rounded-full blur-3xl"
              data-aos="zoom-in"
              data-aos-duration="1500"
              data-aos-delay="200"
            ></div>

            {/* Image Grid */}
            <div className="grid grid-cols-2 gap-4 relative z-10">
              {/* Column 1 */}
              <div className="space-y-4">
                <div
                  data-aos="fade-down"
                  data-aos-duration="800"
                  data-aos-delay="200"
                >
                  <img
                    src="/vr.png"
                    alt="Virtual Reality Technology"
                    className="w-full h-auto rounded-2xl border border-[#dacecd]/30 hover:scale-105 transition-transform duration-500"
                    width="331"
                    height="400"
                  />
                </div>
                <div
                  data-aos="fade-up"
                  data-aos-duration="800"
                  data-aos-delay="400"
                >
                  <img
                    src="/sitting-about-us.png"
                    alt="Digital Innovation"
                    className="w-full h-auto rounded-2xl border border-[#dacecd]/30 hover:scale-105 transition-transform duration-500"
                    width="331"
                    height="400"
                  />
                </div>
              </div>

              {/* Column 2 - with offset */}
              <div className="space-y-4 mt-8">
                <div
                  data-aos="fade-left"
                  data-aos-duration="800"
                  data-aos-delay="300"
                >
                  <img
                    src="/office-about-us.png"
                    alt="Connectivity Solutions"
                    className="w-full h-auto rounded-2xl border border-[#dacecd]/30 hover:scale-105 transition-transform duration-500"
                    width="331"
                    height="400"
                  />
                </div>
                <div
                  data-aos="fade-right"
                  data-aos-duration="800"
                  data-aos-delay="500"
                >
                  <img
                    src="/man-about-us.png"
                    alt="Future Technology"
                    className="w-full h-auto rounded-2xl border border-[#dacecd]/30 hover:scale-105 transition-transform duration-500"
                    width="331"
                    height="400"
                  />
                </div>
              </div>
            </div>

            {/* Tri-Play Badge (floating) */}
            <div
              className="absolute -bottom-6 -right-6 bg-white rounded-xl border border-[#dacecd]/30 p-4 shadow-lg"
              data-aos="zoom-in"
              data-aos-duration="800"
              data-aos-delay="600"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-[#f55b09] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">3</span>
                </div>
                <div>
                  <p className="text-xs text-[#736563]">Tri-Play</p>
                  <p className="text-sm font-semibold text-[#210f0d]">
                    Solutions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tri-Play Products Grid - moved below */}
        <div
          className="mt-20 pt-12 border-t border-[#dacecd]/30"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="500"
        >
          <h3 className="text-xl font-bold text-[#210f0d] mb-8 text-center">
            Our Tri-Play Solutions
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4">
            {[
              "IPTV",
              "Wi-Fi Calling",
              "AdWi-Fi",
              "LMS",
              "Data-hi",
              "IoT Products",
              "Fixed Broadband",
            ].map((product, index) => (
              <div
                key={product}
                className="text-center p-4 bg-[#f3ede7]/20 rounded-xl border border-[#dacecd]/20 hover:border-[#f55b09]/30 hover:bg-[#f55b09]/5 transition-all duration-300"
                data-aos="zoom-in"
                data-aos-duration="500"
                data-aos-delay={600 + index * 50}
              >
                <span className="text-sm font-medium text-[#210f0d]">
                  {product}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutContent;
