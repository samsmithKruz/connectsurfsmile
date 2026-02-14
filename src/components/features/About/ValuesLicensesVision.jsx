function ValuesLicensesVision() {
  return (
    <section className="py-20 lg:py-28 bg-[#f3ede7]/30 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div
          className="text-center max-w-3xl mx-auto mb-16"
          data-aos="fade-up"
          data-aos-duration="800"
        >
          <div className="inline-flex items-center space-x-2 mb-4">
            <div className="w-1 h-6 bg-[#f55b09] rounded-full"></div>
            <span className="text-sm font-semibold uppercase tracking-wider text-[#736563]">
              What Guides Us
            </span>
          </div>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#210f0d]">
            Our{" "}
            <span className="relative">
              <span className="relative z-10 text-[#f55b09]">Foundation</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-[#f55b09]/20 -z-0 rounded-full"></span>
            </span>
          </h2>
        </div>

        {/* Values & Licenses Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Values Card */}
          <div
            className="bg-white rounded-2xl p-8 lg:p-10 border border-[#dacecd]/30 hover:border-[#f55b09]/30 transition-all duration-500"
            data-aos="fade-right"
            data-aos-duration="1000"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-[#f55b09]/10 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-[#f55b09]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#210f0d]">OUR VALUES</h3>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <span className="flex-shrink-0 w-8 h-8 bg-[#f55b09] rounded-full flex items-center justify-center text-white font-bold">
                  1
                </span>
                <p className="text-lg text-[#736563]">
                  Reliability, Respect, Customer Focus
                </p>
              </div>
              <div className="flex items-start space-x-4">
                <span className="flex-shrink-0 w-8 h-8 bg-[#f55b09] rounded-full flex items-center justify-center text-white font-bold">
                  2
                </span>
                <p className="text-lg text-[#736563]">
                  Excellence, Team Spirit
                </p>
              </div>
              <div className="flex items-start space-x-4">
                <span className="flex-shrink-0 w-8 h-8 bg-[#f55b09] rounded-full flex items-center justify-center text-white font-bold">
                  3
                </span>
                <p className="text-lg text-[#736563]">Innovation, Integrity</p>
              </div>
            </div>
          </div>

          {/* Licenses Card */}
          <div
            className="bg-white rounded-2xl p-8 lg:p-10 border border-[#dacecd]/30 hover:border-[#f55b09]/30 transition-all duration-500"
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-[#f55b09]/10 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-[#f55b09]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#210f0d]">
                OUR LICENCES
              </h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[#f55b09] rounded-full mt-2"></div>
                <p className="text-[#736563]">
                  Interconnect Exchange Licence (ICEX/001/23)
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[#f55b09] rounded-full mt-2"></div>
                <p className="text-[#736563]">
                  Regional Private Network Links Service Licence
                  (PNL/REG/004/23)
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[#f55b09] rounded-full mt-2"></div>
                <p className="text-[#736563]">
                  International Data Access Licence (IDA/003/23)
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[#f55b09] rounded-full mt-2"></div>
                <p className="text-[#736563]">
                  Regional Private Network Links Service Licence
                  (PNL/REG/003/23)
                </p>
              </div>
            </div>

            {/* NCC Badge */}
            <div className="mt-8 pt-6 border-t border-[#dacecd]/30">
              <div className="flex items-center space-x-3">
                <span className="flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-[#f55b09] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#f55b09]"></span>
                </span>
                <span className="text-sm font-semibold text-[#210f0d]">
                  NCC Licensed Operator
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Vision & Mission Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Vision Card */}
          <div
            className="bg-gradient-to-br from-[#f55b09]/5 to-transparent rounded-2xl p-8 lg:p-10 border border-[#dacecd]/30 hover:border-[#f55b09]/30 transition-all duration-500"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="300"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-[#f55b09] rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path
                    fillRule="evenodd"
                    d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#210f0d]">OUR VISION</h3>
            </div>

            <p className="text-xl lg:text-2xl font-bold text-[#210f0d] italic leading-relaxed">
              "To have 4 million people connected, surfing and smiling on our
              supreme data."
            </p>

            <div className="mt-8 flex items-center justify-between">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 bg-[#f55b09]/20 rounded-full border-2 border-white flex items-center justify-center font-bold text-[#f55b09]">
                  4M
                </div>
                <div className="w-10 h-10 bg-[#7ca2b5]/20 rounded-full border-2 border-white flex items-center justify-center font-bold text-[#7ca2b5]">
                  +
                </div>
              </div>
              <span className="text-sm text-[#736563]">Target: 2028</span>
            </div>
          </div>

          {/* Mission Card */}
          <div
            className="bg-gradient-to-br from-[#7ca2b5]/5 to-transparent rounded-2xl p-8 lg:p-10 border border-[#dacecd]/30 hover:border-[#f55b09]/30 transition-all duration-500"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="400"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-[#7ca2b5] rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V8a2 2 0 00-2-2h-5L9 4H4zm7 5a1 1 0 10-2 0v1.586l-.293-.293a1 1 0 10-1.414 1.414l2 2a1 1 0 001.414 0l2-2a1 1 0 10-1.414-1.414l-.293.293V9z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#210f0d]">OUR MISSION</h3>
            </div>

            <p className="text-xl lg:text-2xl font-bold text-[#210f0d] leading-relaxed">
              To become a renowned brand in Nigeria, that provides reliable,
              affordable, and dependable technology solutions.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-bold text-[#f55b09]">Reliable</div>
                <div className="text-xs text-[#736563]">Always on</div>
              </div>
              <div>
                <div className="text-lg font-bold text-[#f55b09]">
                  Affordable
                </div>
                <div className="text-xs text-[#736563]">For everyone</div>
              </div>
              <div>
                <div className="text-lg font-bold text-[#f55b09]">
                  Dependable
                </div>
                <div className="text-xs text-[#736563]">You can trust</div>
              </div>
            </div>
          </div>
        </div>

        {/* Spacer equivalent */}
        <div className="h-12 lg:h-16"></div>
      </div>
    </section>
  );
}

export default ValuesLicensesVision;
