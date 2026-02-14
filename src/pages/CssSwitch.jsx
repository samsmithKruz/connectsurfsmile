import SEO from "@/components/common/SEO";
import ContactSection from "@/components/features/ContactSection";
import CssSwitchOverview from "@/components/features/CssSwitch/CssSwitchOverview";
import CssSwitchWhyChoose from "@/components/features/CssSwitch/CssSwitchWhyChoose";
import CssSwitchHero from "@/components/features/CssSwitch/Hero";
import React from "react";

function CssSwitch() {
  return (
    <>
      <SEO
        title="CSS Switch"
        description="CSS Switch is Connect Surf and Smile Limited's interconnect service that enables seamless interconnection to all local telecom operators and carriers in Nigeria. NCC licensed with Interconnect Exchange (ICEX/001/23)."
        keywords="CSS Switch, interconnect service Nigeria, telecom interconnection, NCC interconnect license, ICEX license, voice termination Nigeria, SMS interconnection, data interconnect, Nigerian telecom operators, call termination"
        image="/css-switch-og-image.jpg"
        imageAlt="CSS Switch - Interconnect Service for Nigerian Telecom Operators"
        type="service"
        publishedTime="2025-01-01T00:00:00Z"
        modifiedTime="2025-02-14T00:00:00Z"
      >
        <meta
          property="og:title"
          content="CSS Switch - Interconnect Service for All Nigerian Telecom Operators"
        />

        <meta name="twitter:label1" value="Service Type" />
        <meta name="twitter:data1" value="Interconnect Exchange" />
        <meta name="twitter:label2" value="License" />
        <meta name="twitter:data2" value="ICEX/001/23" />
        <meta name="twitter:label3" value="Connected Networks" />
        <meta name="twitter:data3" value="MTN, Glo, Airtel, 9mobile & more" />

        <meta name="twitter:label4" value="Services" />
        <meta name="twitter:data4" value="Voice, SMS, Data" />
      </SEO>
      <CssSwitchHero />
      <CssSwitchOverview />
      <CssSwitchWhyChoose />
      <ContactSection />
    </>
  );
}

export default CssSwitch;
