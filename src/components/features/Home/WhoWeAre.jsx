import { Link } from "react-router-dom";

function WhoWeAre() {
  return (
    <section className="w-full py-20 lg:py-28 bg-[#210f0d] overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Content - Text Section */}
          <div className="w-full lg:w-1/2 space-y-8">
            {/* Section Badge */}
            <div className="inline-flex items-center space-x-2">
              <div className="w-1 h-8 bg-[#f55b09] rounded-full"></div>
              <span className="text-sm font-semibold uppercase tracking-wider text-[#dacecd]">
                Who We Are
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#f3ede7] leading-tight">
              Pioneering{" "}
              <span className="relative">
                <span className="relative z-10 text-[#f55b09]">Wireless</span>
                <span className="absolute bottom-2 left-0 w-full h-4 bg-[#f55b09]/20 -z-0 rounded-full"></span>
              </span>{" "}
              <br className="hidden sm:block" />
              Broadband Solutions
            </h2>

            {/* Description */}
            <div className="space-y-4">
              <p className="text-lg text-[#dacecd]/90 leading-relaxed">
                <span className="font-semibold text-[#f55b09]">
                  Connect Surf and Smile Limited
                </span>{" "}
                is a dynamic technology company dedicated to the design,
                development, and promotion of cutting-edge wireless broadband
                solutions.
              </p>
              <p className="text-lg text-[#dacecd]/90 leading-relaxed">
                As a leader in the industry, we are committed to revolutionising
                wireless internet services with our innovative and
                cost-effective technologies, bridging the digital divide across
                Nigeria.
              </p>
            </div>

            {/* Key Differentiators */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#f55b09]/20 flex items-center justify-center mt-0.5">
                  <svg
                    className="w-4 h-4 text-[#f55b09]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#f3ede7]">
                    NCC Licensed
                  </h4>
                  <p className="text-xs text-[#dacecd]/70">
                    Fully regulated operator
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#f55b09]/20 flex items-center justify-center mt-0.5">
                  <svg
                    className="w-4 h-4 text-[#f55b09]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356.257l13.2 13.2a1 1 0 001.414-1.414l-13.2-13.2a1 1 0 00-.257-.356l-2.977-1.191 6.586-2.823A1 1 0 0010.394 2.08z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#f3ede7]">
                    4+ Licenses
                  </h4>
                  <p className="text-xs text-[#dacecd]/70">ICEX, IDA, PNL</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#f55b09]/20 flex items-center justify-center mt-0.5">
                  <svg
                    className="w-4 h-4 text-[#f55b09]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#f3ede7]">
                    50K+ Users
                  </h4>
                  <p className="text-xs text-[#dacecd]/70">And growing daily</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#f55b09]/20 flex items-center justify-center mt-0.5">
                  <svg
                    className="w-4 h-4 text-[#f55b09]"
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
                  <h4 className="text-sm font-semibold text-[#f3ede7]">
                    Akwa Ibom
                  </h4>
                  <p className="text-xs text-[#dacecd]/70">
                    Headquarters in Uyo
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-6">
              <a
                href="https://connectsurfsmile.com/about-us/"
                className="group relative inline-flex items-center justify-center px-8 py-4 bg-[#f55b09] text-white font-semibold rounded-xl overflow-hidden hover:bg-[#e04e00] transition-all duration-300 ease-out border border-[#f55b09]/20"
              >
                <span className="relative flex items-center">
                  Learn More About Us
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
          </div>

          {/* Right Content - Image Section */}
          <div className="w-full lg:w-1/2">
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md lg:max-w-lg">
                  {/* Image */}
                  <img
                    src="/fiber.png"
                    alt="Connect Surf and Smile - Fiber Optic Network Infrastructure"
                    className="w-full max-w-100 h-auto object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
                    loading="lazy"
                  />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhoWeAre;
