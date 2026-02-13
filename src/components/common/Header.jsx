import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about-us", label: "About Us" },
    { path: "/css-switch", label: "CSS Switch" },
    { path: "http://cssfiber.ng", label: "CSS Fiber", external: true },
    { path: "/hysip", label: "HySIP" },
    // { path: "/blog", label: "Blog" },
    { path: "/contact-us", label: "Contact Us" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md py-3" : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="shrink-0">
            <img
              src="https://connectsurfsmile.com/wp-content/uploads/2024/10/logo-no-bg-1.png"
              alt="Connect Surf and Smile"
              className={`h-7 w-auto transition-all duration-300 ${
                isScrolled ? "h-9" : "h-7"
              }`}
            />
          </Link>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden lg:flex items-center justify-center flex-1 mx-8">
            <ul className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-sm font-medium transition-colors hover:text-[#f55b09] relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#f55b09] after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                        isScrolled ? "text-secondary" : "text-secondary/90"
                      }`}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <NavLink
                      to={link.path}
                      className={({ isActive }) =>
                        `text-sm font-medium transition-colors hover:text-[#f55b09] relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#f55b09] after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                          isActive
                            ? "text-[#f55b09] after:scale-x-100"
                            : isScrolled
                              ? "text-secondary"
                              : "text-secondary/90"
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Self Service Button */}
          <div className="hidden lg:block shrink-0">
            <a
              href="https://customer.connectsurfsmile.com/customer_portal"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-md transition-all duration-300 ${
                isScrolled
                  ? "bg-[#f55b09] text-white hover:bg-[#e04e00] shadow-md hover:shadow-lg"
                  : "bg-[#f55b09] text-white hover:bg-[#e04e00] shadow-md"
              }`}
            >
              Self Service
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden cursor-pointer flex items-center p-2 rounded-md focus:outline-none"
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-5">
              <span
                className={`absolute left-0 block w-6 h-0.5 transition-all duration-300 ${
                  isScrolled ? "bg-secondary" : "bg-secondary"
                } ${isMobileMenuOpen ? "top-2 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 block w-6 h-0.5 transition-all duration-300 ${
                  isScrolled ? "bg-secondary" : "bg-secondary"
                } ${isMobileMenuOpen ? "opacity-0 top-2" : "top-2"}`}
              />
              <span
                className={`absolute left-0 block w-6 h-0.5 transition-all duration-300 ${
                  isScrolled ? "bg-secondary" : "bg-secondary"
                } ${isMobileMenuOpen ? "top-2 -rotate-45" : "top-4"}`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-white z-40 transition-all duration-500 lg:hidden ${
          isMobileMenuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
        style={{ top: isScrolled ? "64px" : "72px" }}
      >
        <div className="container mx-auto px-4 py-8 h-full overflow-y-auto">
          {/* Mobile Navigation */}
          <nav className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <div key={link.label}>
                {link.external ? (
                  <a
                    href={link.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-medium text-secondary hover:text-[#f55b09] transition-colors block py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <NavLink
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `text-lg font-medium transition-colors block py-2 ${
                        isActive
                          ? "text-[#f55b09]"
                          : "text-secondary hover:text-[#f55b09]"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile Self Service Button */}
          <div className="mt-8 pt-8 border-t border-[#dacecd]/30">
            <a
              href="https://customer.connectsurfsmile.com/customer_portal"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center px-5 py-3.5 text-sm font-semibold rounded-md bg-[#f55b09] text-white hover:bg-[#e04e00] transition-colors shadow-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Self Service Portal
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
