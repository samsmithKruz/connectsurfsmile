import ContactSection from "@/components/features/ContactSection";
import CssSwitchOverview from "@/components/features/CssSwitch/CssSwitchOverview";
import CssSwitchWhyChoose from "@/components/features/CssSwitch/CssSwitchWhyChoose";
import CssSwitchHero from "@/components/features/CssSwitch/Hero";
import React from "react";

function CssSwitch() {
  return (
    <>
      <CssSwitchHero />
      <CssSwitchOverview />
      <CssSwitchWhyChoose />
      <ContactSection />
    </>
  );
}

export default CssSwitch;
