/* eslint-disable no-unused-vars */

function ContactHero() {

  const stats = [
    { value: "24/7", label: "Support" },
    { value: "< 24hr", label: "Response Time" },
    { value: "4+", label: "Licenses" },
    { value: "Uyo", label: "Headquarters" },
  ];

  return (
    <section className="relative overflow-hidden bg-white pt-32 pb-16 lg:pt-40 lg:pb-20">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#f55b09]/60 rounded-full blur-3xl"></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#7ca2b5]/90 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Section Badge */}
          <div
            className="inline-flex items-center space-x-2 mb-6"
            data-aos="fade-down"
            data-aos-duration="800"
          >
            <div className="w-1 h-8 bg-[#f55b09] rounded-full"></div>
            <span className="text-sm font-semibold uppercase tracking-wider text-[#736563]">
              Get in Touch
            </span>
          </div>

          {/* Main Heading */}
          <h1
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#210f0d] mb-8 leading-tight"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="100"
          >
            We're Here to{" "}
            <span className="relative">
              <span className="relative z-10 text-[#f55b09]">Help</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-[#f55b09]/20 -z-0 rounded-full"></span>
            </span>
          </h1>

          {/* Description */}
          <p
            className="text-lg lg:text-xl text-[#736563] max-w-2xl mx-auto leading-relaxed mb-10"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            Whether you have questions about our services, need technical
            support, or want to discuss partnership opportunities — our team is
            ready to assist you.
          </p>

          {/* Quick Stats */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="300"
          >
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-[#f55b09]">
                  {stat.value}
                </div>
                <div className="text-sm text-[#736563]">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Quick Contact Options */}
          <div
            className="flex flex-wrap items-center justify-center gap-4 mt-12 pt-8 border-t border-[#dacecd]/30"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="400"
          >
            <a
              href="mailto:hello@connectsurfsmile.com"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-[#f3ede7]/50 rounded-full border border-[#dacecd]/30 hover:border-[#f55b09]/30 hover:bg-[#f55b09]/5 transition-all duration-300 group"
            >
              <svg
                className="w-5 h-5 text-[#f55b09]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span className="text-sm text-[#736563] group-hover:text-[#210f0d]">
                hello@connectsurfsmile.com
              </span>
            </a>

            <a
              href="tel:02085910000"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-[#f3ede7]/50 rounded-full border border-[#dacecd]/30 hover:border-[#f55b09]/30 hover:bg-[#f55b09]/5 transition-all duration-300 group"
            >
              <svg
                className="w-5 h-5 text-[#f55b09]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span className="text-sm text-[#736563] group-hover:text-[#210f0d]">
                020 8591 0000
              </span>
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          75% {
            transform: translateY(6px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-scroll {
          animation: scroll 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}

export default ContactHero;
