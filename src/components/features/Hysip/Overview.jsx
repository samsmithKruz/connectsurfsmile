function HysipOverview() {
  const carriers = [
    { name: "MTN Nigeria", flag: "🇳🇬" },
    { name: "Glo", flag: "🇳🇬" },
    { name: "Airtel", flag: "🇳🇬" },
    { name: "9mobile", flag: "🇳🇬" },
    { name: "AT&T", flag: "🇺🇸" },
    { name: "BT", flag: "🇬🇧" },
    { name: "Deutsche Telekom", flag: "🇩🇪" },
    { name: "Orange", flag: "🇫🇷" },
    { name: "NTT", flag: "🇯🇵" },
    { name: "Singtel", flag: "🇸🇬" },
  ];

  const features = [
    {
      title: "Global VoIP Network",
      description: "Connected to international carriers worldwide",
      icon: "🌐",
    },
    {
      title: "High Reliability",
      description: "Redundant paths and guaranteed uptime",
      icon: "⚡",
    },
    {
      title: "All Nigerian Operators",
      description: "Direct connections to every local carrier",
      icon: "📱",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white overflow-hidden">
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
              HySIP
            </span>
          </div>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#210f0d]">
            <span className="relative">
              <span className="relative z-10 text-[#f55b09]">Overview</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-[#f55b09]/20 -z-0 rounded-full"></span>
            </span>
          </h2>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start max-w-6xl mx-auto">
          {/* Left Column - Main Description */}
          <div
            className="space-y-8"
            data-aos="fade-right"
            data-aos-duration="1000"
          >
            {/* Key Statement */}
            <div className="bg-[#f3ede7]/30 rounded-2xl p-8 border border-[#dacecd]/30">
              <p className="text-xl lg:text-2xl font-medium text-[#210f0d] leading-relaxed">
                We offer reliable international voice traffic termination to
                Nigeria via a global VoIP network connected to all Nigerian
                telecom operators and most international carriers.
              </p>
            </div>

            {/* Detailed Description */}
            <div className="space-y-4 text-[#736563] leading-relaxed">
              <p className="text-lg">
                The international call termination service provided by Connect
                Surf and Smile Ltd coined{" "}
                <span className="font-semibold text-[#210f0d]">HySiP</span>{" "}
                allows international telecom operators and carriers to rely on
                it to terminate their international voice traffic to Nigeria
                through our HySiP international gateways and our widespread
                global network over both VoIP connections.
              </p>
              <p className="text-lg">
                <span className="font-semibold text-[#210f0d]">HYSIP</span> is
                linked to all the telecom operators inside Nigeria and most of
                the international telecom carriers and operators, which enables
                it to provide services with high reliability.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="bg-white rounded-xl p-5 border border-[#dacecd]/30 hover:border-[#f55b09]/30 transition-all duration-300 group"
                  data-aos="fade-up"
                  data-aos-duration="600"
                  data-aos-delay={200 + index * 50}
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h4 className="text-sm font-bold text-[#210f0d] mb-1">
                    {feature.title}
                  </h4>
                  <p className="text-xs text-[#736563]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Visual Elements */}
          <div
            className="space-y-8"
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            {/* IDA License Badge */}
            <div className="bg-gradient-to-br from-[#f55b09]/5 to-[#4668af]/5 rounded-2xl p-8 border border-[#dacecd]/30">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-[#f55b09] rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-8 h-8 text-white"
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
                <div>
                  <h3 className="text-xl font-bold text-[#210f0d] mb-2">
                    IDA Licensed
                  </h3>
                  <p className="text-[#736563] mb-1">
                    International Data Access
                  </p>
                  <p className="text-sm font-mono text-[#f55b09]">IDA/003/23</p>
                </div>
              </div>
            </div>

            {/* International Carriers Cloud */}
            <div className="bg-white rounded-2xl p-8 border border-[#dacecd]/30">
              <h3 className="text-lg font-bold text-[#210f0d] mb-6 flex items-center">
                <span className="w-1 h-5 bg-[#f55b09] rounded-full mr-3"></span>
                Connected to Global Carriers
              </h3>

              <div className="flex flex-wrap gap-3">
                {carriers.map((carrier, index) => (
                  <div
                    key={carrier.name}
                    className="inline-flex items-center space-x-2 px-4 py-2 bg-[#f3ede7]/30 rounded-full border border-[#dacecd]/30 hover:border-[#f55b09]/30 transition-all duration-300"
                    data-aos="zoom-in"
                    data-aos-duration="400"
                    data-aos-delay={300 + index * 30}
                  >
                    <span className="text-lg">{carrier.flag}</span>
                    <span className="text-sm text-[#736563]">
                      {carrier.name}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-[#736563] mt-6 text-center">
                + many more international carriers worldwide
              </p>
            </div>

            {/* Reliability Metric */}
            <div className="flex items-center justify-between bg-[#f3ede7]/30 rounded-xl p-5 border border-[#dacecd]/30">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-[#f55b09]/10 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-[#f55b09]"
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
                <div>
                  <p className="text-xs text-[#736563]">Service Reliability</p>
                  <p className="text-lg font-bold text-[#210f0d]">
                    99.99% Uptime
                  </p>
                </div>
              </div>
              <span className="text-sm text-[#f55b09] font-semibold">
                SLA Guaranteed
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HysipOverview;
