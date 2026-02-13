function MissionVision() {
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
              Our Purpose
            </span>
          </div>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#210f0d]">
            Mission &{" "}
            <span className="relative">
              <span className="relative z-10 text-[#f55b09]">Vision</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-[#f55b09]/20 -z-0 rounded-full"></span>
            </span>
          </h2>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Mission Card */}
          <div
            className="bg-white rounded-2xl p-8 lg:p-10 border border-[#dacecd]/30 hover:border-[#f55b09]/30 transition-all duration-500 group"
            data-aos="fade-right"
            data-aos-duration="1000"
          >
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-14 h-14 bg-[#f55b09]/10 rounded-xl flex items-center justify-center group-hover:bg-[#f55b09]/20 transition-colors duration-300">
                <svg
                  className="w-7 h-7 text-[#f55b09]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356.257l13.2 13.2a1 1 0 001.414-1.414l-13.2-13.2a1 1 0 00-.257-.356l-2.977-1.191 6.586-2.823A1 1 0 0010.394 2.08z" />
                </svg>
              </div>
              <div>
                <span className="text-sm font-semibold uppercase tracking-wider text-[#f55b09]">
                  Mission
                </span>
                <h3 className="text-2xl font-bold text-[#210f0d] mt-1">
                  What Drives Us
                </h3>
              </div>
            </div>

            <p className="text-lg text-[#736563] leading-relaxed mb-8">
              To harness the power of the Internet to deliver a range of
              tri-play products, including IPTV, Wi-Fi Calling (VoIP), AdWi-Fi
              (Wi-Fi Marketing), Learning Management System (LMS), Data-hi
              (Online Flash), and various IoT products.
            </p>

            <p className="text-[#736563] italic border-l-4 border-[#f55b09] pl-4">
              By providing these innovative solutions, we strive to bridge the
              gap in Nigeria's under-utilized internet landscape.
            </p>

            {/* Product Tags */}
            <div className="mt-8 flex flex-wrap gap-2">
              {["IPTV", "VoIP", "LMS", "IoT", "Data-hi"].map((tag, index) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-[#f55b09]/5 text-[#210f0d] text-xs rounded-full border border-[#f55b09]/10"
                  data-aos="zoom-in"
                  data-aos-duration="500"
                  data-aos-delay={200 + index * 50}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Vision Card */}
          <div
            className="bg-white rounded-2xl p-8 lg:p-10 border border-[#dacecd]/30 hover:border-[#f55b09]/30 transition-all duration-500 group"
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-14 h-14 bg-[#f55b09]/10 rounded-xl flex items-center justify-center group-hover:bg-[#f55b09]/20 transition-colors duration-300">
                <svg
                  className="w-7 h-7 text-[#f55b09]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M6.672 1.911a1 1 0 10-1.932.518l.259.966a1 1 0 001.932-.518l-.26-.966zM2.429 4.74a1 1 0 10-.517 1.932l.966.259a1 1 0 00.517-1.932l-.966-.26zm8.814-.569a1 1 0 00-1.415-1.414l-.707.707a1 1 0 101.415 1.415l.707-.708zm-7.071 7.072l.707-.707A1 1 0 003.465 9.12l-.708.707a1 1 0 001.415 1.415zm3.2-5.171a1 1 0 00-1.3 1.3l4 10a1 1 0 001.823.075l1.38-2.759 3.018 3.02a1 1 0 001.414-1.415l-3.019-3.02 2.76-1.379a1 1 0 00-.076-1.822l-10-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <span className="text-sm font-semibold uppercase tracking-wider text-[#f55b09]">
                  Vision
                </span>
                <h3 className="text-2xl font-bold text-[#210f0d] mt-1">
                  Where We're Going
                </h3>
              </div>
            </div>

            <p className="text-lg text-[#736563] leading-relaxed mb-8">
              To establish ourselves as a leader in the telecommunications
              industry by bridging the gap in Nigeria's under-utilized internet
              landscape.
            </p>

            <div className="bg-[#f55b09]/5 rounded-xl p-6 border border-[#f55b09]/10">
              <p className="text-xl font-bold text-[#210f0d] italic mb-2">
                "4 Million Connected"
              </p>
              <p className="text-[#736563] text-sm">
                Our goal: To have 4 million people connected, surfing and
                smiling on our supreme data.
              </p>
            </div>

            {/* Vision Stats */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div>
                <div className="text-2xl font-bold text-[#f55b09]">4M+</div>
                <div className="text-xs text-[#736563]">Target Users</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#f55b09]">2028</div>
                <div className="text-xs text-[#736563]">Target Year</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Quote */}
        <div
          className="text-center max-w-3xl mx-auto mt-16 pt-8 border-t border-[#dacecd]/30"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="400"
        >
          <p className="text-[#736563] italic">
            "Building a connected Nigeria through innovative, reliable, and
            affordable telecommunications solutions."
          </p>
        </div>
      </div>
    </section>
  );
}

export default MissionVision;
