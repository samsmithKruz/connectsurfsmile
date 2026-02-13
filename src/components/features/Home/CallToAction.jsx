function CallToAction() {
  return (
    <section className="w-full relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('/ini-edo-sitting.jpeg')`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed"
        }}
      >
        {/* Secondary Color Overlay - #210f0d with 85% opacity */}
        <div className="absolute inset-0 bg-[#210f0d]/85"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 lg:py-28">
        <div className="max-w-4xl mx-auto text-center">
          {/* Section Badge */}
          <div className="inline-flex items-center space-x-2 mb-6">
            <div className="w-1 h-6 bg-[#f55b09] rounded-full"></div>
            <span className="text-sm font-semibold uppercase tracking-wider text-[#dacecd]">
              Ready to Connect?
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#f3ede7] mb-6">
            Discover Your{" "}
            <span className="relative">
              <span className="relative z-10 text-[#f55b09]">Perfect Plan</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-[#f55b09]/30 -z-0 rounded-full"></span>
            </span>
          </h2>

          {/* Description */}
          <p className="text-lg lg:text-xl text-[#dacecd]/90 mb-8 max-w-2xl mx-auto">
            Choose from our range of fiber plans tailored for homes and
            businesses. Lightning-fast speeds, unlimited access, and reliable
            connectivity.
          </p>

          {/* Features Highlight */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-10">
            <div className="flex items-center space-x-2">
              <svg
                className="w-5 h-5 text-[#f55b09]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm text-[#dacecd]">No FUP Limits</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg
                className="w-5 h-5 text-[#f55b09]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm text-[#dacecd]">1-3hr Installation</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg
                className="w-5 h-5 text-[#f55b09]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm text-[#dacecd]">
                Weather-proof Fiber
              </span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Primary CTA - Get Started */}
            <a
              href="https://connectsurfsmile.com/?page_id=236"
              className="group relative inline-flex items-center justify-center px-8 py-4 bg-[#f55b09] text-white font-semibold rounded-xl overflow-hidden hover:bg-[#e04e00] transition-all duration-300 min-w-[200px] border border-[#f55b09]/20"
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
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
