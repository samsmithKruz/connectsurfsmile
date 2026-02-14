function CssSwitchWhyChoose() {
  const benefits = [
    {
      title: "Wide Spread Service",
      description:
        "We are connected to all the major Network operators in Nigeria and our robust infrastructures accommodates all types of interconnect links.",
      color: "from-blue-500/10 to-transparent",
    },
    {
      title: "Enhanced Performance",
      description:
        "By reducing latency and packet loss, these services improve network performance and provide better user experiences.",
      color: "from-green-500/10 to-transparent",
    },
    {
      title: "Scalability",
      description:
        "Organizations can easily adjust their network capacity, bandwidth, and services to meet changing demands.",
      color: "from-purple-500/10 to-transparent",
    },
    {
      title: "Enhanced Security",
      description:
        "Interconnect Exchange Services offer a secure environment for data transfer, protecting sensitive information from cyber threats and unauthorized access.",
      color: "from-red-500/10 to-transparent",
    },
    {
      title: "Cost Optimization",
      description:
        "By minimizing reliance on expensive transit providers and reducing data transfer expenses, these services help optimize costs and resource allocation.",
      color: "from-yellow-500/10 to-transparent",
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
          <p className="text-lg text-[#736563]">
            Experience the advantages of our interconnect exchange services
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={`group relative bg-gradient-to-br ${benefit.color} bg-white rounded-2xl p-8 border border-[#dacecd]/30 hover:border-[#f55b09]/30 transition-all duration-500 ${
                index === benefits.length - 1 && benefits.length % 2 === 1
                  ? "lg:col-start-2"
                  : ""
              }`}
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay={index * 100}
            >
              {/* Title */}
              <h3 className="text-xl font-bold text-[#210f0d] mb-3 group-hover:text-[#f55b09] transition-colors duration-300">
                {benefit.title}
              </h3>

              {/* Description */}
              <p className="text-[#736563] leading-relaxed">
                {benefit.description}
              </p>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-[#f55b09]/0 group-hover:border-[#f55b09]/30 rounded-tr-2xl transition-all duration-500"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[#f55b09]/0 group-hover:border-[#f55b09]/30 rounded-bl-2xl transition-all duration-500"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="text-center mt-16"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="500"
        >
          <p className="text-[#736563] mb-4">
            Ready to experience these benefits?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#f55b09] text-white font-semibold rounded-xl hover:bg-[#e04e00] transition-all duration-300 group"
          >
            <span>Get Started with CSS Switch</span>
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

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-12 border-t border-[#dacecd]/30">
          <div className="text-center">
            <div className="text-3xl font-bold text-[#f55b09]">100%</div>
            <div className="text-sm text-[#736563]">Network Coverage</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#f55b09]">&lt;5ms</div>
            <div className="text-sm text-[#736563]">Latency</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#f55b09]">24/7</div>
            <div className="text-sm text-[#736563]">Security Monitoring</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#f55b09]">40%</div>
            <div className="text-sm text-[#736563]">Cost Optimization</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CssSwitchWhyChoose;
