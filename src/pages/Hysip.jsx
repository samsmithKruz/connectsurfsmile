import SEO from "@/components/common/SEO";
import ContactSection from "@/components/features/ContactSection";
import HysipHero from "@/components/features/Hysip/Hero";
import HysipOverview from "@/components/features/Hysip/Overview";
import HysipWhyChoose from "@/components/features/Hysip/WhyChooseUs";
import React from "react";

function Hysip() {
  return (
    <>
      <SEO
        title="HySIP"
        description="HySIP is Connect Surf and Smile Limited's international call termination service. Leveraging our IDA license (IDA/003/23), we enable international telecom operators to terminate calls into Nigeria and out to the Rest of the World through our global VoIP network."
        keywords="HySIP, international call termination Nigeria, IDA license, VoIP termination, international voice termination, inbound calls Nigeria, outbound calls international, telecom carrier Nigeria, global VoIP network, call termination service"
        image="/hysip-og-image.jpg"
        imageAlt="HySIP - International Call Termination Service for Nigeria and Global Carriers"
        type="service"
        publishedTime="2025-01-01T00:00:00Z"
        modifiedTime="2025-02-14T00:00:00Z"
      >
        {/* Service-specific meta tags */}
        <meta
          property="og:title"
          content="HySIP - International Call Termination to Nigeria & The World"
        />
        <meta property="product:availability" content="instock" />
        <meta property="product:condition" content="new" />

        {/* Twitter card data */}
        <meta name="twitter:label1" value="Service Type" />
        <meta name="twitter:data1" value="International Call Termination" />
        <meta name="twitter:label2" value="License" />
        <meta name="twitter:data2" value="IDA/003/23" />
        <meta name="twitter:label3" value="Global Reach" />
        <meta name="twitter:data3" value="200+ Countries" />

        {/* Service capabilities */}
        <meta name="twitter:label4" value="Connected Networks" />
        <meta
          name="twitter:data4"
          value="All Nigerian Operators + International Carriers"
        />
        <meta name="twitter:label5" value="Service Quality" />
        <meta name="twitter:data5" value="99.99% Uptime, SLA Guaranteed" />

        {/* Additional keywords for international carriers */}
        <meta
          name="keywords"
          content="international voice termination, IDA license Nigeria, VoIP gateway Nigeria, inbound call termination, outbound calling, international carrier Nigeria, wholesale voice termination, SIP trunking international, global VoIP network, call termination provider Nigeria"
        />
      </SEO>
      <HysipHero />
      <HysipOverview />
      <HysipWhyChoose />
      <ContactSection />
    </>
  );
}

export default Hysip;
