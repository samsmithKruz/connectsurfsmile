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



      <div className="hidden">

        {/* Color Palette Preview */}
        <section className="bg-white/50 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-secondary mb-6">Our Colors</h2>
          <div className="flex flex-wrap gap-4">
            <div
              className="w-16 h-16 rounded-lg bg-primary shadow-lg"
              title="Primary"
            ></div>
            <div
              className="w-16 h-16 rounded-lg bg-secondary shadow-lg"
              title="Secondary"
            ></div>
            <div
              className="w-16 h-16 rounded-lg bg-slate-blue shadow-lg"
              title="Slate Blue"
            ></div>
            <div
              className="w-16 h-16 rounded-lg bg-muted-teal shadow-lg"
              title="Muted Teal"
            ></div>
            <div
              className="w-16 h-16 rounded-lg bg-coral shadow-lg"
              title="Coral"
            ></div>
            <div
              className="w-16 h-16 rounded-lg bg-warm-amber shadow-lg"
              title="Warm Amber"
            ></div>
            <div
              className="w-16 h-16 rounded-lg bg-deep-teal shadow-lg"
              title="Deep Teal"
            ></div>
            <div
              className="w-16 h-16 rounded-lg bg-deep-indigo shadow-lg"
              title="Deep Indigo"
            ></div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Home;
