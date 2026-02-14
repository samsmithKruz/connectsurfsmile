function PrivacyHero() {
  return (
    <section className="relative overflow-hidden bg-white pt-32 pb-16 lg:pt-40 lg:pb-20">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#f55b09]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#7ca2b5]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Section Badge */}
          <div
            className="inline-flex items-center space-x-2 mb-6"
            data-aos="fade-down"
            data-aos-duration="800"
          >
            <div className="w-1 h-8 bg-[#f55b09] rounded-full"></div>
            <span className="text-sm font-semibold uppercase tracking-wider text-[#736563]">
              Legal
            </span>
          </div>

          {/* Main Heading */}
          <h1
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#210f0d] mb-6 leading-tight"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="100"
          >
            Privacy{" "}
            <span className="relative">
              <span className="relative z-10 text-[#f55b09]">Policy</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-[#f55b09]/20 -z-0 rounded-full"></span>
            </span>
          </h1>

          {/* Description */}
          <p
            className="text-lg lg:text-xl text-[#736563] leading-relaxed"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            At Connect Surf and Smile Limited, we take your privacy seriously.
            This policy explains how we collect, use, and protect your personal
            information.
          </p>

          {/* Last Updated */}
          <div
            className="inline-flex items-center space-x-2 mt-8 px-4 py-2 bg-[#f3ede7]/50 rounded-full border border-[#dacecd]/30"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="300"
          >
            <svg
              className="w-4 h-4 text-[#f55b09]"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-sm text-[#736563]">
              Last Updated:{" "}
              <span className="font-medium text-[#210f0d]">
                January 1, 2025
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PrivacyHero;
