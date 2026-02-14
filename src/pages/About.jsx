import AboutContent from "@/components/features/About/AboutContent";
import AboutHero from "@/components/features/About/Hero";
import TeamSection from "@/components/features/About/TeamSection";
import ValuesLicensesVision from "@/components/features/About/ValuesLicensesVision";

function About() {
  return (
    <>
      <AboutHero />
      <AboutContent />
      <ValuesLicensesVision />
      <TeamSection />
    </>
  );
}

export default About;
