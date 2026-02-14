import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { Toaster } from "sonner";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

function Layout() {
  const location = useLocation();

  // Initialize AOS
  useEffect(() => {
    // Initialize with your preferred settings
    AOS.init({
      // Global settings
      duration: 800, // Animation duration (ms)
      easing: "ease-out-cubic", // Easing function
      once: false, // Whether animation should happen only once
      mirror: false, // Whether elements should animate out while scrolling past them
      offset: 50, // Offset (in px) from the original trigger point
      delay: 0, // Default delay (ms)
      anchorPlacement: "top-bottom", // Defines which position of the element regarding to window should trigger the animation
    });

    // Cleanup function to refresh AOS when component unmounts
    return () => {
      AOS.refresh();
    };
  }, []);

  // Refresh AOS on route change (for new content)
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
    AOS.refresh();
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Toaster position="top-right" richColors closeButton theme="light" />
      <Header />
      <main className="grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
