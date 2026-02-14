/* eslint-disable no-unused-vars */
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function TeamSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);

  const team = [
    {
      name: "Pst Oladele Bamgboye",
      role: "Chairman, Board of Director",
      image: "/pastor-dele.png",
    },
    {
      name: "Raphael Odili",
      role: "GMD / CEO",
      image:
        "/raphael.png",
    },
    {
      name: "Ikenna Okafor",
      role: "Chief Technology Officer",
      image:
        "/ikenna.png",
    },
    {
      name: "Valentina Ayorinde",
      role: "Chief Operating Officer",
      image:
        "/valentina.png",
    },
    {
      name: "Prince Ebonguko",
      role: "Chief Product Officer",
      image: "/ebonguko.png",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header - Consistent with your pattern */}
        <div
          className="text-center max-w-3xl mx-auto mb-16"
          data-aos="fade-up"
          data-aos-duration="800"
        >
          <div className="inline-flex items-center space-x-2 mb-4">
            <div className="w-1 h-6 bg-[#f55b09] rounded-full"></div>
            <span className="text-sm font-semibold uppercase tracking-wider text-[#736563]">
              Leadership
            </span>
          </div>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#210f0d]">
            Meet Our{" "}
            <span className="relative">
              <span className="relative z-10 text-[#f55b09]">
                Executive Team
              </span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-[#f55b09]/20 -z-0 rounded-full"></span>
            </span>
          </h2>
          <p className="text-lg text-[#736563] mt-6">
            Experienced leaders shaping the future of connectivity across
            Nigeria
          </p>
        </div>

        {/* Swiper Carousel */}
        <div className="relative max-w-7xl mx-auto">
          <Swiper
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            centeredSlides={false}
            loop={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              nextEl: ".swiper-button-next",
              prevEl: ".swiper-button-prev",
            }}
            pagination={{
              clickable: true,
              el: ".swiper-pagination",
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            className="team-swiper"
          >
            {team.map((member, index) => (
              <SwiperSlide key={member.name}>
                <div
                  className="group"
                  data-aos="fade-up"
                  data-aos-duration="800"
                  data-aos-delay={index * 100}
                >
                  {/* Image Container */}
                  <div className="relative aspect-[3/4] mb-5 overflow-hidden bg-[#f3ede7]/50 rounded-2xl border border-[#dacecd]/20 group-hover:border-[#f55b09]/30 transition-all duration-500">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* Subtle gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#210f0d]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>

                  {/* Text Content */}
                  <div className="text-left">
                    <h3 className="text-lg font-bold text-[#210f0d] mb-1 group-hover:text-[#f55b09] transition-colors duration-300">
                      {member.name}
                    </h3>
                    <p className="text-sm text-[#736563]">{member.role}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Arrows */}
          <button
            className="swiper-button-prev absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-6 w-10 h-10 bg-white border border-[#dacecd] rounded-full flex items-center justify-center hover:border-[#f55b09] hover:bg-[#f55b09]/5 transition-all duration-300 z-10 focus:outline-none"
            aria-label="Previous slide"
          >
            <svg
              className="w-5 h-5 text-[#736563] hover:text-[#f55b09]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            className="swiper-button-next absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-6 w-10 h-10 bg-white border border-[#dacecd] rounded-full flex items-center justify-center hover:border-[#f55b09] hover:bg-[#f55b09]/5 transition-all duration-300 z-10 focus:outline-none"
            aria-label="Next slide"
          >
            <svg
              className="w-5 h-5 text-[#736563] hover:text-[#f55b09]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Pagination Dots */}
          <div className="swiper-pagination flex justify-center mt-10"></div>
        </div>

        {/* Carousel Hint */}
        <p className="text-center text-sm text-[#736563] mt-6">
          <span className="inline-flex items-center space-x-2">
            <svg
              className="w-4 h-4 animate-pulse"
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
            <span>Drag to explore • Auto-rotating • Hover to pause</span>
          </span>
        </p>
      </div>

      <style jsx>{`
        .team-swiper {
          padding: 0.5rem 0 2rem 0;
        }
        .team-swiper :global(.swiper-pagination-bullet) {
          width: 8px;
          height: 8px;
          background: #dacecd;
          opacity: 1;
          margin: 0 6px !important;
          transition: all 0.3s ease;
        }
        .team-swiper :global(.swiper-pagination-bullet-active) {
          width: 24px;
          border-radius: 4px;
          background: #f55b09;
        }
      `}</style>
    </section>
  );
}

export default TeamSection;
