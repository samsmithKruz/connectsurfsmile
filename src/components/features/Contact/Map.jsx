function ContactMap() {
  return (
    <section className="w-full bg-white py-12 lg:py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div
            className="text-center max-w-3xl mx-auto mb-10"
            data-aos="fade-up"
            data-aos-duration="800"
          >
            <div className="inline-flex items-center space-x-2 mb-4">
              <div className="w-1 h-6 bg-[#f55b09] rounded-full"></div>
              <span className="text-sm font-semibold uppercase tracking-wider text-[#736563]">
                Visit Us
              </span>
            </div>
            <h3 className="text-2xl lg:text-3xl font-bold text-[#210f0d]">
              Find Us at Our{" "}
              <span className="relative">
                <span className="relative z-10 text-[#f55b09]">
                  Headquarters
                </span>
                <span className="absolute bottom-2 left-0 w-full h-4 bg-[#f55b09]/20 -z-0 rounded-full"></span>
              </span>
            </h3>
          </div>

          {/* Map Container */}
          <div
            className="relative w-full h-[400px] lg:h-[450px] rounded-2xl overflow-hidden border border-[#dacecd]/30 shadow-lg"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            <iframe
              src="https://maps.google.com/maps?q=Enipaul%20Plaza%2C%20Oron%20Road%2C%20Uyo%2C%20Akwa%20Ibom%20State&t=m&z=15&output=embed&iwloc=near"
              title="Connect Surf and Smile Limited Headquarters - Enipaul Plaza, Oron Road, Uyo, Akwa Ibom State"
              aria-label="Google Maps location of Enipaul Plaza, Oron Road, Uyo, Akwa Ibom State"
              className="absolute inset-0 w-full h-full"
              loading="lazy"
              allowFullScreen
            ></iframe>

            {/* Optional overlay with address */}
            <div className="absolute bottom-4 left-4 right-4 md:left-6 md:bottom-6 md:right-auto bg-white/95 backdrop-blur-sm rounded-xl border border-[#dacecd]/30 p-4 shadow-lg max-w-xs">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-[#f55b09]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-4 h-4 text-[#f55b09]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#210f0d]">
                    Enipaul Plaza
                  </p>
                  <p className="text-xs text-[#736563]">
                    253 Oron Road, Uyo, Akwa Ibom State
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div
            className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm text-[#736563]"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="300"
          >
            <div className="flex items-center space-x-2">
              <svg
                className="w-4 h-4 text-[#f55b09]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Mon-Fri: 9:00AM - 5:00PM</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg
                className="w-4 h-4 text-[#f55b09]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <span>hello@connectsurfsmile.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg
                className="w-4 h-4 text-[#f55b09]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              <span>020 8591 0000</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactMap;
