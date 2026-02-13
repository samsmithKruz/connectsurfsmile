import { Link } from "react-router-dom";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#210f0d] text-[#f3ede7]">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        {/* Top section - Logo + Brief */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 pb-12 border-b border-[#dacecd]/20">
          <div className="max-w-xl">
            <img
              src="https://connectsurfsmile.com/wp-content/uploads/2025/07/logo.png"
              alt="Connect Surf and Smile"
              className="h-12 w-auto mb-4"
            />
            <p className="text-[#dacecd]/80 text-sm leading-relaxed">
              Connect Surf and Smile Limited is a dynamic technology company
              dedicated to the design, development, and promotion of
              cutting-edge wireless broadband solutions. We are committed to
              revolutionising wireless internet services with innovative and
              cost-effective technologies.
            </p>
          </div>

          {/* NCC Licenses Badge */}
          <div className="bg-[#dacecd]/10 px-6 py-4 rounded-lg">
            <p className="text-xs uppercase tracking-wider text-[#dacecd]/60 mb-2">
              NCC Licensed
            </p>
          </div>
        </div>

        {/* Main Links Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 py-12">
          {/* Quicklinks */}
          <div>
            <h6 className="text-[#f55b09] font-semibold text-sm uppercase tracking-wider mb-4">
              Quicklinks
            </h6>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://csskyc.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#dacecd]/70 hover:text-[#f55b09] text-sm transition-colors"
                >
                  KYC Portal
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#dacecd]/70 hover:text-[#f55b09] text-sm transition-colors"
                >
                  Newsletter
                </a>
              </li>
              <li>
                <a
                  href="http://cssfiber.ng/css-fiber"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#dacecd]/70 hover:text-[#f55b09] text-sm transition-colors"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="https://profiles.dunsregistered.com/DnBSAMEBasicProfile.aspx?PaArea=email&SealkeyQ=E248453185037"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#dacecd]/70 hover:text-[#f55b09] text-sm transition-colors"
                >
                  DUNS Profile
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h6 className="text-[#f55b09] font-semibold text-sm uppercase tracking-wider mb-4">
              Services
            </h6>
            <ul className="space-y-3">
              <li>
                <a
                  href="http://cssfiber.ng/css-fibre"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#dacecd]/70 hover:text-[#f55b09] text-sm transition-colors"
                >
                  CSS Fiber
                </a>
              </li>
              <li>
                <a
                  href="http://cssfiber.ng/css-switch/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#dacecd]/70 hover:text-[#f55b09] text-sm transition-colors"
                >
                  CSS Switch
                </a>
              </li>
              <li>
                <a
                  href="http://cssfiber.ng/css-mobile/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#dacecd]/70 hover:text-[#f55b09] text-sm transition-colors"
                >
                  CSS Mobile
                </a>
              </li>
              <li>
                <a
                  href="http://cssfiber.ng/hysip/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#dacecd]/70 hover:text-[#f55b09] text-sm transition-colors"
                >
                  HySIP
                </a>
              </li>
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h6 className="text-[#f55b09] font-semibold text-sm uppercase tracking-wider mb-4">
              Company
            </h6>
            <ul className="space-y-3">
              <li>
                <a
                  href="http://cssfiber.ng/about-us"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#dacecd]/70 hover:text-[#f55b09] text-sm transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="http://cssfiber.ng/about-us"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#dacecd]/70 hover:text-[#f55b09] text-sm transition-colors"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="http://cssfiber.ng/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#dacecd]/70 hover:text-[#f55b09] text-sm transition-colors"
                >
                  Legal
                </a>
              </li>
              <li>
                <a
                  href="http://cssfiber.ng/contact-us"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#dacecd]/70 hover:text-[#f55b09] text-sm transition-colors"
                >
                  Help Center
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-2">
            <h6 className="text-[#f55b09] font-semibold text-sm uppercase tracking-wider mb-4">
              Get In Touch
            </h6>
            <div className="space-y-4">
              {/* Address */}
              <div className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-[#dacecd]/50 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="text-[#dacecd]/70 text-sm">
                  EniPaul Plaza, 253 Oron Road, Uyo, Akwa Ibom State
                </span>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-[#dacecd]/50"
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
                <a
                  href="mailto:hello@connectsurfsmile.com"
                  className="text-[#dacecd]/70 hover:text-[#f55b09] text-sm transition-colors"
                >
                  hello@connectsurfsmile.com
                </a>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-[#dacecd]/50"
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
                <a
                  href="tel:02085910000"
                  className="text-[#dacecd]/70 hover:text-[#f55b09] text-sm transition-colors"
                >
                  020 8591 0000
                </a>
              </div>

              {/* Hours */}
              <div className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-[#dacecd]/50"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-[#dacecd]/70 text-sm">
                  Mon-Fri: 9:00AM - 5:00PM
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#dacecd]/20">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            {/* Social Links */}
            <div className="flex items-center space-x-5">
              <a
                href="https://web.facebook.com/people/cssfiber/61560758427909/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#dacecd]/50 hover:text-[#f55b09] transition-colors"
                aria-label="Facebook"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879v-6.99h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.99C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#dacecd]/50 hover:text-[#f55b09] transition-colors"
                aria-label="Twitter"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/connectsurfsmile/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#dacecd]/50 hover:text-[#f55b09] transition-colors"
                aria-label="LinkedIn"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/cssmobileng/?igsh=M3NpZXZpcXdsaWdm"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#dacecd]/50 hover:text-[#f55b09] transition-colors"
                aria-label="Instagram"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.25a1.25 1.25 0 0 0-2.5 0 1.25 1.25 0 0 0 2.5 0z" />
                </svg>
              </a>
            </div>

            {/* Copyright */}
            <p className="text-[#dacecd]/50 text-sm">
              © {currentYear} Connect, Surf and Smile Ltd. All rights reserved.
            </p>

            {/* DUNS Badge */}
            <a
              href="https://profiles.dunsregistered.com/DnBSAMEBasicProfile.aspx?PaArea=email&SealkeyQ=E248453185037"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#dacecd]/50 hover:text-[#f55b09] transition-colors"
            >
              D-U-N-S® E248453185037
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
