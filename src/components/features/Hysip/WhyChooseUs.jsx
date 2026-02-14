function HysipWhyChoose() {
  const benefits = [
    {
      title: "Most Licensed Carrier",
      description:
        "One of the most licensed carriers in Nigeria outside registered MNOs",
      stat: "4+ Licenses",
      color: "from-[#f55b09]/10",
    },
    {
      title: "One-Stop-Shop",
      description:
        "Deliver all international incoming and outgoing calls to all networks",
      stat: "All Networks",
      color: "from-[#4668af]/10",
    },
    {
      title: "Global Reach",
      description: "Terminate calls to Nigeria and the Rest of the World",
      stat: "200+ Countries",
      color: "from-[#7ca2b5]/10",
    },
  ];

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
              Why Choose Us
            </span>
          </div>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#210f0d] mb-4">
            Features &{" "}
            <span className="relative">
              <span className="relative z-10 text-[#f55b09]">Benefits</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-[#f55b09]/20 -z-0 rounded-full"></span>
            </span>
          </h2>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
          {/* Left Column - Main Value Proposition (spans 2 columns) */}
          <div
            className="lg:col-span-2 bg-white rounded-2xl p-8 lg:p-10 border border-[#dacecd]/30 hover:border-[#f55b09]/30 transition-all duration-500 group"
            data-aos="fade-right"
            data-aos-duration="1000"
          >
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-16 h-16 bg-[#f55b09] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-8 h-8 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.715-5.349L11 6.477V16h2a1 1 0 110 2H7a1 1 0 110-2h2V6.477L6.237 7.582l1.715 5.349a1 1 0 01-.285 1.05A3.989 3.989 0 015 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.616a1 1 0 01.894-1.79l1.599.8L9 4.323V3a1 1 0 011-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#210f0d] mb-2">
                  The Best Choice for International Call Termination
                </h3>
                <p className="text-lg text-[#736563] leading-relaxed">
                  HySiP is one of the most licenced carriers in Nigeria outside
                  the registered MNOs, and therefore it is the best option for
                  terminate international calls into Nigeria, as it is
                  One-Stop-Shop to deliver all international incoming and
                  outgoing calls to all telecommunications networks within
                  Nigeria and the ROW.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Key Stats */}
          <div
            className="space-y-6"
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            {/* License Count */}
            <div className="bg-white rounded-2xl p-6 border border-[#dacecd]/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#736563]">NCC Licenses</span>
                <span className="text-3xl font-bold text-[#f55b09]">4</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#736563]">ICEX</span>
                  <span className="text-[#210f0d] font-mono">001/23</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#736563]">IDA</span>
                  <span className="text-[#210f0d] font-mono">003/23</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#736563]">PNL (x2)</span>
                  <span className="text-[#210f0d] font-mono">
                    003/23 • 004/23
                  </span>
                </div>
              </div>
            </div>

            {/* One-Stop-Shop Badge */}
            <div className="bg-gradient-to-br from-[#f55b09]/10 to-transparent rounded-2xl p-6 border border-[#dacecd]/30">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-[#f55b09] rounded-xl flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                    <path
                      fillRule="evenodd"
                      d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[#736563]">Complete Solution</p>
                  <p className="text-lg font-bold text-[#210f0d]">
                    One-Stop-Shop
                  </p>
                </div>
              </div>
            </div>

            {/* Global Reach */}
            <div className="flex items-center justify-between bg-white rounded-xl p-5 border border-[#dacecd]/30">
              <div className="flex items-center space-x-3">
                <div>
                  <p className="text-xs text-[#736563]">Termination to</p>
                  <p className="text-sm font-bold text-[#210f0d]">
                    Nigeria & ROW
                  </p>
                </div>
              </div>
              <span className="text-[#f55b09] font-semibold">
                200+ Countries
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={`group bg-gradient-to-br ${benefit.color} to-transparent bg-white rounded-xl p-6 border border-[#dacecd]/30 hover:border-[#f55b09]/30 transition-all duration-500`}
              data-aos="fade-up"
              data-aos-duration="600"
              data-aos-delay={300 + index * 100}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-sm font-semibold text-[#f55b09]">
                  {benefit.stat}
                </span>
              </div>
              <h4 className="text-lg font-bold text-[#210f0d] mb-2 group-hover:text-[#f55b09] transition-colors">
                {benefit.title}
              </h4>
              <p className="text-sm text-[#736563]">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className="text-center mt-16"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="500"
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#f55b09] text-white font-semibold rounded-xl hover:bg-[#e04e00] transition-all duration-300 group"
          >
            <span>Start Terminating with HySIP</span>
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
          </a>
        </div>
      </div>
    </section>
  );
}

export default HysipWhyChoose;
