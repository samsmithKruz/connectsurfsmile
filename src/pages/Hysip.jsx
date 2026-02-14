import ContactSection from "@/components/features/ContactSection";
import HysipHero from "@/components/features/Hysip/Hero";
import HysipOverview from "@/components/features/Hysip/Overview";
import HysipWhyChoose from "@/components/features/Hysip/WhyChooseUs";
import React from "react";

function Hysip() {
  return (
    <>
      <HysipHero />
      <HysipOverview />
      <HysipWhyChoose />
      <ContactSection />
    </>
  );
}

export default Hysip;
