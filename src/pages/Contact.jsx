import SEO from "@/components/common/SEO";
import ContactHero from "@/components/features/Contact/Hero";
import ContactMap from "@/components/features/Contact/Map";
import ContactSection from "@/components/features/ContactSection";

function Contact() {
  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with Connect Surf and Smile Limited. Visit our headquarters at EniPaul Plaza, 253 Oron Road, Uyo, Akwa Ibom State. Call us at 020 8591 0000 or email hello@connectsurfsmile.com. Our team is ready to assist with your connectivity needs."
        keywords="contact Connect Surf and Smile, Uyo office address, EniPaul Plaza, Oron Road Uyo, customer service Nigeria, telecom support Akwa Ibom, call 02085910000, email hello@connectsurfsmile.com, customer care, support hours Mon-Fri 9am-5pm"
        image="/contact-og-image.jpg"
        imageAlt="Contact Connect Surf and Smile Limited - Uyo Headquarters, Akwa Ibom State"
        type="website"
        publishedTime="2025-01-01T00:00:00Z"
        modifiedTime="2025-02-14T00:00:00Z"
      >
        {/* Contact-specific meta tags */}
        <meta
          property="og:title"
          content="Contact Connect Surf and Smile - Uyo Headquarters & Customer Support"
        />

        {/* Business contact information for search engines */}
        <meta name="format-detection" content="telephone=yes" />

        {/* Twitter card data */}
        <meta name="twitter:label1" value="📍 Address" />
        <meta
          name="twitter:data1"
          value="EniPaul Plaza, 253 Oron Road, Uyo, Akwa Ibom State"
        />
        <meta name="twitter:label2" value="📞 Phone" />
        <meta name="twitter:data2" value="020 8591 0000" />
        <meta name="twitter:label3" value="✉️ Email" />
        <meta name="twitter:data3" value="hello@connectsurfsmile.com" />
        <meta name="twitter:label4" value="🕒 Hours" />
        <meta
          name="twitter:data4"
          value="Mon-Fri: 9:00AM - 5:00PM, Sat: 10:00AM - 2:00PM"
        />

        {/* Additional contact metadata */}
        <meta
          name="contact:street_address"
          content="EniPaul Plaza, 253 Oron Road"
        />
        <meta name="contact:locality" content="Uyo" />
        <meta name="contact:region" content="Akwa Ibom" />
        <meta name="contact:country" content="Nigeria" />
        <meta name="contact:email" content="hello@connectsurfsmile.com" />
        <meta name="contact:phone_number" content="+234 20 8591 0000" />
      </SEO>
      <ContactHero />
      <ContactSection />
      <ContactMap />
    </>
  );
}

export default Contact;
