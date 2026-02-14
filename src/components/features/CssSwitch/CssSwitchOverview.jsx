function CssSwitchOverview() {
  const operators = ["MTN", "Glo", "Airtel", "9mobile"];

  const services = [
    { name: "Voice", icon: "📞" },
    { name: "SMS", icon: "✉️" },
    { name: "Data", icon: "🌐" },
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
              CSS Switch
            </span>
          </div>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#210f0d]">
            <span className="relative">
              <span className="relative z-10 text-[#f55b09]">Overview</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-[#f55b09]/20 -z-0 rounded-full"></span>
            </span>
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
          {/* Left Column - Main Content */}
          <div
            className="space-y-8"
            data-aos="fade-right"
            data-aos-duration="1000"
          >
            {/* NCC License Badge */}
            <div className="inline-flex items-center space-x-3 bg-white/80 backdrop-blur-sm border border-[#dacecd]/30 rounded-full px-4 py-2">
              <span className="flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-[#f55b09] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f55b09]"></span>
              </span>
              <span className="text-sm font-medium text-[#210f0d]">
                NCC Licensed Interconnect Service
              </span>
            </div>

            {/* Description */}
            <div className="space-y-6 text-[#736563] leading-relaxed">
              <p className="text-lg">
                <span className="font-semibold text-[#210f0d]">
                  Connect Surf and Smile Limited
                </span>{" "}
                is duly licensed by the Nigerian Communication Commission (NCC)
                and authorized to offer interconnect services in Nigeria.
              </p>
              <p className="text-lg">
                We are connected to all the major Network operators in Nigeria
                and our robust infrastructures accommodates all types of
                interconnect links (circuit and packet switches) to deliver
                clean and clear on voice, SMS and data.
              </p>
              <p className="text-lg">
                We also have adequate resources to provide interconnect to all
                the operators in the Nigerian telecom sphere on demand.
              </p>
            </div>

            {/* Network Operators */}
            <div className="pt-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#736563] mb-4">
                Connected to major networks
              </h3>
              <div className="flex flex-wrap gap-3">
                {operators.map((operator, index) => (
                  <div
                    key={operator}
                    className="px-6 py-3 bg-white rounded-xl border border-[#dacecd]/30 flex items-center space-x-2"
                    data-aos="zoom-in"
                    data-aos-duration="500"
                    data-aos-delay={200 + index * 50}
                  >
                    <span className="w-2 h-2 bg-[#f55b09] rounded-full"></span>
                    <span className="font-medium text-[#210f0d]">
                      {operator}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Service Cards */}
          <div
            className="space-y-6"
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            {/* Service Types */}
            <div className="bg-white rounded-2xl p-8 border border-[#dacecd]/30">
              <h3 className="text-xl font-bold text-[#210f0d] mb-6">
                Services We Deliver
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {services.map((service, index) => (
                  <div
                    key={service.name}
                    className="text-center p-4 bg-[#f3ede7]/30 rounded-xl border border-[#dacecd]/20 hover:border-[#f55b09]/30 transition-all duration-300 group"
                    data-aos="fade-up"
                    data-aos-duration="600"
                    data-aos-delay={300 + index * 50}
                  >
                    <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </div>
                    <span className="text-sm font-medium text-[#210f0d]">
                      {service.name}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-[#736563] mt-6 text-center">
                Clean and clear connectivity across all services
              </p>
            </div>

            {/* Infrastructure Card */}
            <div className="bg-gradient-to-br from-[#f55b09]/5 to-transparent rounded-2xl p-8 border border-[#dacecd]/30">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-[#f55b09] rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#210f0d] mb-2">
                    Robust Infrastructure
                  </h4>
                  <p className="text-[#736563]">
                    Accommodates all types of interconnect links — circuit and
                    packet switches — for seamless integration.
                  </p>
                </div>
              </div>
            </div>

            {/* On-Demand Badge */}
            <div className="flex items-center justify-between bg-white rounded-xl p-4 border border-[#dacecd]/30">
              <span className="text-sm text-[#736563]">
                Interconnect on demand
              </span>
              <span className="text-lg font-bold text-[#f55b09]">24/7</span>
            </div>
          </div>
        </div>

        {/* Bottom License Info */}
        <div
          className="text-center mt-16 pt-8 border-t border-[#dacecd]/30"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="400"
        >
          <p className="text-sm text-[#736563]">
            <span className="font-semibold text-[#210f0d]">NCC License:</span>{" "}
            Interconnect Exchange (ICEX/001/23)
          </p>
        </div>
      </div>
    </section>
  );
}

export default CssSwitchOverview;
