import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

function WhyChooseUs() {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const features = [
    {
      id: 1,
      title: "Fixed Broadband",
      description:
        "Dedicated fiber-optic connections for homes and businesses with consistent speeds and reliable connectivity.",
      stats: "99.9%",
      statLabel: "Uptime",
    },
    {
      id: 2,
      title: "Reliable Connection",
      description:
        "Engineered for stability with redundant infrastructure ensuring you stay connected when it matters most.",
      stats: "24/7",
      statLabel: "Monitoring",
    },
    {
      id: 3,
      title: "Superfast Download",
      description:
        "Lightning-fast speeds up to 1Gbps for seamless streaming, gaming, and large file transfers.",
      stats: "1Gbps+",
      statLabel: "Peak Speed",
    },
  ];

  return (
    <section className="w-full bg-white py-20 lg:py-28 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 mb-4">
            <div className="w-1 h-6 bg-[#f55b09] rounded-full"></div>
            <span className="text-sm font-semibold uppercase tracking-wider text-[#736563]">
              Why Choose Us
            </span>
          </div>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#210f0d] mb-6">
            Built for{" "}
            <span className="relative">
              <span className="relative z-10 text-[#f55b09]">Performance</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-[#f55b09]/20 -z-0 rounded-full"></span>
            </span>
          </h2>
          <p className="text-lg text-[#736563]">
            Experience the difference with our enterprise-grade infrastructure
            designed to keep you connected at all times.
          </p>
        </div>

        {/* Features Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
        >
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className="group relative bg-[#f3ede7]/30 rounded-2xl p-8 hover:bg-[#f3ede7]/60 transition-all duration-500 border border-[#dacecd]/20 hover:border-[#f55b09]/30"
              style={{
                animation: inView
                  ? `fadeInUp 0.6s ease-out ${index * 0.15}s both`
                  : "none",
              }}
            >

              {/* Content */}
              <h3 className="text-xl lg:text-2xl font-bold text-[#210f0d] mb-3 group-hover:text-[#f55b09] transition-colors duration-300">
                {feature.title}
              </h3>

              <p className="text-[#736563] leading-relaxed mb-6">
                {feature.description}
              </p>

              {/* Stats Badge */}
              <div className="inline-flex items-center bg-white/80 backdrop-blur-sm border border-[#dacecd]/30 rounded-full px-4 py-2">
                <span className="text-sm font-semibold text-[#f55b09] mr-1">
                  {feature.stats}
                </span>
                <span className="text-xs text-[#736563]">
                  {feature.statLabel}
                </span>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-[#f55b09]/0 group-hover:border-[#f55b09]/30 rounded-tr-2xl transition-all duration-500"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[#f55b09]/0 group-hover:border-[#f55b09]/30 rounded-bl-2xl transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}

export default WhyChooseUs;
