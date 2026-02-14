import SEO from "@/components/common/SEO";
import AboutContent from "@/components/features/About/AboutContent";
import AboutHero from "@/components/features/About/Hero";
import TeamSection from "@/components/features/About/TeamSection";
import ValuesLicensesVision from "@/components/features/About/ValuesLicensesVision";

function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Connect Surf and Smile Limited is a pioneering Nigerian telecommunications company headquartered in Uyo, Akwa Ibom State. We deliver innovative tri-play solutions including fiber optics, IPTV, VoIP, and IoT products. NCC licensed with Interconnect Exchange (ICEX/001/23), International Data Access (IDA/003/23), and Regional PNL licenses."
        keywords="about Connect Surf and Smile, Nigerian telecommunications company, Uyo tech company, Akwa Ibom ISP, tri-play solutions Nigeria, NCC licensed provider, fiber optic company Nigeria, VoIP provider, IPTV services Nigeria, IoT solutions Nigeria"
        image="/about-og-image.jpg"
        imageAlt="Connect Surf and Smile Limited - Pioneering Telecommunications Solutions in Uyo, Akwa Ibom State"
        type="website"
        publishedTime="2025-01-01T00:00:00Z"
        modifiedTime="2025-02-14T00:00:00Z"
      >
        {/* Company credentials */}
        <meta name="twitter:label1" value="Headquarters" />
        <meta name="twitter:data1" value="Uyo, Akwa Ibom State" />
        <meta name="twitter:label2" value="NCC Licenses" />
        <meta name="twitter:data2" value="ICEX, IDA, PNL (4 Licenses)" />
        <meta name="twitter:label3" value="Founded" />
        <meta name="twitter:data3" value="2023" />

        {/* Additional OG tags */}
        <meta
          property="business:contact_data:street_address"
          content="EniPaul Plaza, 253 Oron Road"
        />
        <meta property="business:contact_data:locality" content="Uyo" />
        <meta property="business:contact_data:region" content="Akwa Ibom" />
        <meta property="business:contact_data:country_name" content="Nigeria" />
      </SEO>
      <AboutHero />
      <AboutContent />
      <ValuesLicensesVision />
      <TeamSection />
    </>
  );
}

export default About;
