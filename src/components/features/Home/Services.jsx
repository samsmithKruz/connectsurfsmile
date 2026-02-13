import { Link, Links } from "react-router-dom";

function ServiceCards() {
  const services = [
    {
      id: 1,
      title: "CSS Switch",
      description:
        "Enterprise-grade switching solutions for seamless connectivity",
      href: "/css-switch",
      image:
        "/css-switch.png",
      alt: "CSS Switch - Enterprise Switching Solutions",
    },
    {
      id: 2,
      title: "CSS Mobile",
      description: "Reliable mobile connectivity for homes and businesses",
      href: "/css-mobile",
      image:
        "/css-mobile.png",
      alt: "CSS Mobile - Mobile Connectivity Solutions",
    },
    {
      id: 3,
      title: "CSS Fiber",
      description: "High-speed fiber optic broadband for ultimate performance",
      href: "/css-fiber",
      image:
        "/css-fiber.png",
      alt: "CSS Fiber - Fiber Optic Broadband",
    },
    {
      id: 4,
      title: "HySIP",
      description: "Advanced VoIP and SIP trunking for business communications",
      href: "/hysip/",
      image:
        "/hysip.png",
      alt: "HySIP - VoIP and SIP Trunking",
    },
  ];

  return (
    <section className="w-full py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-[#f55b09]/10 rounded-full text-sm font-semibold text-[#f55b09] mb-6">
            Our Services
          </span>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#210f0d] mb-6">
            Cutting-Edge{" "}
            <span className="relative">
              <span className="relative z-10 text-[#f55b09]">Connectivity</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-[#f55b09]/20 -z-0 rounded-full"></span>
            </span>{" "}
            Solutions
          </h2>
          <p className="text-lg text-[#736563]">
            Discover our range of innovative telecommunications services
            designed to keep you connected, productive, and ahead of the curve.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-4">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 ease-out overflow-hidden"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              {/* Card Link */}
              <Link
                to={service.href}
                className="block"
              >
                {/* Image Container */}
                <div className="relative overflow-hidden bg-gradient-to-br from-[#f55b09]/5 to-[#7ca2b5]/5">
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#210f0d]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>

                  {/* Image */}
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="w-full h-full object-cover transform scale-110 group-hover:scale-115 transition-transform duration-700 ease-out"
                    width="250"
                    height="300"
                    loading={index < 2 ? "eager" : "lazy"}
                  />

                  {/* Service Badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-[#f55b09] shadow-lg">
                      {service.title}
                    </span>
                  </div>

                  {/* Icon Overlay */}
                  <div className="absolute bottom-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                    <div className="w-10 h-10 bg-[#f55b09] rounded-full flex items-center justify-center shadow-lg">
                      <svg
                        className="w-5 h-5 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#210f0d] mb-2 group-hover:text-[#f55b09] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#736563] leading-relaxed">
                    {service.description}
                  </p>

                  {/* Learn More Link */}
                  <div className="mt-4 flex items-center text-sm font-medium text-[#f55b09] opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    Learn more
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </Link>

              {/* Decorative Border Gradient */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#f55b09] via-[#7ca2b5] to-[#4668af] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"></div>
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

export default ServiceCards;
