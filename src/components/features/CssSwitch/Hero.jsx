function CssSwitchHero() {

  return (
    <section className="relative overflow-hidden pt-28 pb-10 bg-white">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-20 w-64 h-64 bg-[#f55b09]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-[#7ca2b5]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[600px] lg:min-h-[700px] py-16 lg:py-0">
          {/* Left Column - Text Content */}
          <div
            className="space-y-8"
            data-aos="fade-right"
            data-aos-duration="1000"
          >
            {/* Section Badge */}
            <div className="inline-flex items-center space-x-2">
              <div className="w-1 h-8 bg-[#f55b09] rounded-full"></div>
              <span className="text-sm font-semibold uppercase tracking-wider text-[#736563]">
                Interconnect Service
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-[#210f0d] leading-tight">
              CSS{" "}
              <span className="relative">
                <span className="relative z-10 text-[#f55b09]">SWITCH</span>
                <span className="absolute bottom-2 left-0 w-full h-4 bg-[#f55b09]/20 -z-0 rounded-full"></span>
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg lg:text-xl text-[#736563] leading-relaxed max-w-xl">
              The interconnect service provided by Connect Surf and Smile Ltd
              coined{" "}
              <span className="font-semibold text-[#210f0d]">CSS Switch</span>{" "}
              allows for the interconnection to all local telecom operators and
              carriers in Nigeria.
            </p>

            {/* Key Features Pills */}
            <div className="flex flex-wrap gap-3 pt-4">
              {[
                "Interconnect Exchange",
                "Local Carriers",
                "Telecom Operators",
                "NCC Licensed",
              ].map((feature, index) => (
                <span
                  key={feature}
                  className="px-4 py-2 bg-[#f3ede7]/50 text-[#736563] text-sm rounded-full border border-[#dacecd]/30"
                  data-aos="zoom-in"
                  data-aos-duration="500"
                  data-aos-delay={300 + index * 50}
                >
                  {feature}
                </span>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <a
                href="#css"
                className="group relative inline-flex items-center justify-center px-8 py-4 bg-[#f55b09] text-white font-semibold rounded-xl overflow-hidden hover:bg-[#e04e00] transition-all duration-300"
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay="400"
              >
                <span className="relative flex items-center">
                  Get Started
                  <svg
                    className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
              </a>
            </div>

            {/* Trust Badge */}
            <div className="flex items-center space-x-2 pt-6">
              <span className="flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-[#f55b09] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f55b09]"></span>
              </span>
              <span className="text-sm text-[#736563]">
                ICEX Licensed • Interconnect Exchange (ICEX/001/23)
              </span>
            </div>
          </div>

          {/* Right Column - Image */}
          <div
            className="relative flex justify-center lg:justify-end"
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            <div className="relative">
              {/* Background blur */}
              <div className="absolute -inset-4 bg-gradient-to-br from-[#f55b09]/10 to-transparent rounded-full blur-2xl"></div>

              {/* Main Image */}
              <img
                src="/switch-white-bcg1.png"
                alt="CSS Switch - Interconnect Service"
                className="relative z-10 w-full max-w-[500px] h-auto object-contain"
                width="846"
                height="880"
                loading="eager"
              />

              {/* Floating Badge */}
              <div
                className="absolute -bottom-4 -left-4 bg-white rounded-xl border border-[#dacecd]/30 p-4 shadow-lg"
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay="600"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#f55b09] rounded-lg flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                      <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.588.227.902.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#736563]">Connect with</p>
                    <p className="text-sm font-semibold text-[#210f0d]">
                      All Networks
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer to match Elementor */}
      <div className="h-12 lg:h-16"></div>
    </section>
  );
}

export default CssSwitchHero;
