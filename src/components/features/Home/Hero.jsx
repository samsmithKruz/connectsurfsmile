import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="relative overflow-x-hidden">
      <div className="py-20 w-full bg-soft-cream/50">
        <div className="relative container mx-auto justify-center grid grid-cols-1 lg:grid-cols-2 items-center min-h-[90vh] md:min-h-[85vh] py-8 lg:py-0 px-0 lg:px-8">
          {/* Left Content - Text Section */}
          <div
            className="text-center flex flex-col items-center lg:items-start gap-2 lg:text-left"
            data-aos="fade-right"
            data-aos-duration="1200"
            data-aos-delay="100"
            data-aos-easing="ease-out-cubic"
          >
            {/* Badge */}
            <div
              className="inline-flex items-center bg-white/95 backdrop-blur-sm border border-rose-dawn/30 rounded-full px-4 py-2"
              data-aos="fade-down"
              data-aos-duration="800"
              data-aos-delay="200"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f55b09] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f55b09]"></span>
              </span>
              <span className="ml-2 text-xs font-medium text-secondary/80">
                NCC Licensed Telecom Provider
              </span>
            </div>

            {/* Main Heading */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="300"
            >
              <span className="text-secondary">Begin Your </span>
              <span className="relative">
                <span className="relative z-10 text-[#f55b09]">Journey</span>
                <span className="absolute bottom-2 left-0 w-full h-4 bg-[#f55b09]/20 -z-0 rounded-full"></span>
              </span>
              <br />
              <span className="text-secondary">With Us</span>
            </h1>

            {/* Description */}
            <p
              className="text-lg sm:text-xl text-[#736563] max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="400"
            >
              We are delivering{" "}
              <span className="font-semibold text-secondary">
                reliable, affordable and dependable
              </span>{" "}
              technology solutions across Nigeria. Experience the future of
              connectivity.
            </p>

            {/* Trust Indicators */}
            <div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="500"
            >
              <div className="flex items-center space-x-2">
                <svg
                  className="w-5 h-5 text-[#f55b09]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm text-[#736563]">
                  4 Million+ connected
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <svg
                  className="w-5 h-5 text-[#f55b09]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                </svg>
                <span className="text-sm text-[#736563]">99.9% Uptime</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg
                  className="w-5 h-5 text-[#f55b09]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356.257l13.2 13.2a1 1 0 001.414-1.414l-13.2-13.2a1 1 0 00-.257-.356l-2.977-1.191 6.586-2.823A1 1 0 0010.394 2.08z" />
                </svg>
                <span className="text-sm text-[#736563]">NCC Licensed</span>
              </div>
            </div>

            {/* CTA Buttons - Google Level */}
            <div
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-6"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="600"
            >
              {/* Primary CTA */}
              <a
                href="https://play.google.com/store/apps/details?id=com.torllycode.iykeng&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 text-base font-semibold bg-[#f55b09] text-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 ease-out"
                data-aos="zoom-in"
                data-aos-duration="800"
                data-aos-delay="700"
              >
                {/* Shine effect */}
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>

                {/* Button content */}
                <span className="relative flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M3.609 1.814L13.792 12 3.61 22.186 18.217 12 3.608 1.814z" />
                  </svg>
                  Download myCSS App
                </span>

                {/* Focus ring */}
                <span className="absolute inset-0 rounded-xl ring-2 ring-[#f55b09]/50 ring-offset-2 ring-offset-transparent group-focus:ring-[#f55b09]"></span>
              </a>

              {/* Secondary CTA */}
              <a
                href="https://customer.connectsurfsmile.com/customer_portal"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 text-base font-medium bg-white text-secondary rounded-xl border-2 border-rose-dawn hover:border-[#f55b09] transform hover:scale-105 transition-all duration-300 ease-out"
                data-aos="zoom-in"
                data-aos-duration="800"
                data-aos-delay="800"
              >
                <span className="relative flex items-center">
                  Access Self Service
                  <svg
                    className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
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
                </span>
              </a>
            </div>

            {/* Google Play Badge */}
            <div
              className="flex items-center justify-center lg:justify-start pt-6 opacity-80 hover:opacity-100 transition-opacity"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="900"
            >
              <a
                href="https://play.google.com/store/apps/details?id=com.torllycode.iykeng&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3"
              >
                <svg
                  className="w-6 h-6 text-secondary"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.016c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.18l11.04 10.974zm0 2.067l-11 10.933c.298.036.612-.016.93-.18l13.263-7.544-3.193-3.209z" />
                </svg>
                <span className="text-xs text-[#736563]">
                  <span className="block font-medium text-secondary">
                    Get it on Google Play
                  </span>
                  <span className="text-[#736563]">myCSS App</span>
                </span>
              </a>
            </div>
          </div>

          {/* Right Content - Image Section */}
          <div
            className="relative flex justify-center lg:justify-end"
            data-aos="fade-left"
            data-aos-duration="1500"
            data-aos-delay="200"
            data-aos-easing="ease-out-cubic"
          >
            {/* Image Container */}
            <div className="relative w-full max-w-md lg:max-w-lg">
              {/* Decorative elements */}
              <div
                className="absolute -top-6 -right-6 w-24 h-24 bg-[#f55b09]/10 rounded-full blur-2xl animate-pulse"
                data-aos="zoom-in"
                data-aos-duration="1000"
                data-aos-delay="400"
              ></div>
              <div
                className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#7ca2b5]/20 rounded-full blur-2xl animate-pulse delay-700"
                data-aos="zoom-in"
                data-aos-duration="1000"
                data-aos-delay="600"
              ></div>

              {/* Main Image */}
              <img
                src="https://connectsurfsmile.com/wp-content/uploads/2024/11/ini-edo.png"
                alt="Connect Surf and Smile Hero"
                className="relative z-10 w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                width="615"
                height="806"
                loading="eager"
                data-aos="zoom-in-up"
                data-aos-duration="1200"
                data-aos-delay="300"
              />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:block animate-bounce">
          <div className="w-6 h-10 border-2 border-rose-dawn rounded-full flex justify-center">
            <div className="w-1 h-3 bg-[#f55b09] rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
