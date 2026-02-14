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
        description="Welcome to MyApp - A scalable React foundation with personality and purpose. Start building modern web applications today."
        keywords="react, tailwindcss, web development, modern web, react router, vite"
        image="/logo-black.jpg"
        type="website"
      />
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
