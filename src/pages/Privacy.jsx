import SEO from "@/components/common/SEO";
import PrivacyContent from "@/components/features/Privacy/Content";
import PrivacyHero from "@/components/features/Privacy/Hero";
import React from "react";

function Privacy() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Read Connect Surf and Smile Limited's Privacy Policy. Learn how we collect, use, and protect your personal information in compliance with Nigerian data protection regulations and NCC guidelines."
        keywords="privacy policy Nigeria, data protection Connect Surf and Smile, NCC privacy compliance, personal information protection, data privacy Uyo, telecom privacy policy, customer data security, NITDA compliance, GDPR readiness Nigeria"
        image="/privacy-og-image.jpg"
        imageAlt="Connect Surf and Smile Limited - Privacy Policy and Data Protection"
        type="website"
        publishedTime="2025-01-01T00:00:00Z"
        modifiedTime="2025-02-14T00:00:00Z"
        noIndex={false}
        noFollow={false}
      >
        {/* Policy-specific meta tags */}
        <meta
          property="og:title"
          content="Privacy Policy - Connect Surf and Smile Limited"
        />
        <meta property="og:type" content="website" />

        {/* Twitter card data */}
        <meta name="twitter:label1" value="Last Updated" />
        <meta name="twitter:data1" value="January 1, 2025" />
        <meta name="twitter:label2" value="Jurisdiction" />
        <meta name="twitter:data2" value="Nigeria (NITDA Compliant)" />
        <meta name="twitter:label3" value="Data Contact" />
        <meta name="twitter:data3" value="customercare@connectsurfsmile.com" />

        {/* Additional policy metadata */}
        <meta name="DC.date.valid" content="2025-01-01" />
        <meta name="document-distribution" content="Global" />
        <meta
          name="document-rights"
          content="Copyright Connect Surf and Smile Limited"
        />
        <meta name="document-type" content="Privacy Policy" />
      </SEO>
      <PrivacyHero />
      <PrivacyContent />
    </>
  );
}

export default Privacy;
