import { Link } from "react-router-dom";
import SEO from "../components/common/SEO";
import Hero from "../components/features/Home/Hero";
import ServiceCards from "../components/features/Home/Services";
import WhoWeAre from "../components/features/Home/WhoWeAre";
import Stats from "../components/features/Home/Stats";
import WhyChooseUs from "../components/features/Home/WhyChooseUs";
import CallToAction from "../components/features/Home/CallToAction";
import ContactSection from "../components/features/ContactSection";

function Home() {
  return (
    <>
      <SEO
        title="Home"
        description="Connect Surf and Smile Limited is Nigeria's pioneering wireless broadband provider. We offer reliable fiber optics, IPTV, VoIP, and IoT solutions at affordable rates. NCC licensed with 4M+ connected users."
        keywords="wireless broadband Nigeria, fiber optic internet Uyo, IPTV provider Nigeria, VoIP services, IoT solutions, NCC licensed ISP, affordable internet Akwa Ibom, CSS Fiber, HySIP"
        image="/home-og-image.jpg"
        imageAlt="Connect Surf and Smile - Revolutionary Wireless Broadband Solutions in Nigeria"
        type="website"
        publishedTime="2025-01-01T00:00:00Z"
        modifiedTime="2025-02-14T00:00:00Z"
      >
        {/* Additional page-specific meta tags */}
        <meta
          property="og:title"
          content="Connect Surf and Smile - Nigeria's Leading Wireless Broadband Provider"
        />
        <meta name="twitter:label1" value="Services" />
        <meta name="twitter:data1" value="Fiber, VoIP, IPTV, IoT" />
        <meta name="twitter:label2" value="Coverage" />
        <meta name="twitter:data2" value="7 States, 12+ Cities" />
      </SEO>
      <Hero />
      <ServiceCards />
      <WhoWeAre />
      <Stats />
      <WhyChooseUs />
      <CallToAction />
      <ContactSection />
    </>
  );
}

export default Home;
