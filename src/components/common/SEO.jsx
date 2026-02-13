/* eslint-disable no-unused-vars */
import { Helmet } from "react-helmet";
import { useLocation } from "react-router-dom";

// Default SEO configuration for Connect Surf and Smile Limited
const DEFAULT_SEO = {
  // Company Information
  companyName: "Connect Surf and Smile Limited",
  shortName: "Connect Surf and Smile",
  legalName: "Connect Surf and Smile Limited",

  // Core Branding
  title: "Connect Surf and Smile - Revolutionary Wireless Broadband Solutions",
  description:
    "Connect Surf and Smile Limited is a dynamic technology company pioneering wireless broadband solutions in Nigeria. We offer tri-play access services including fixed broadband Internet, IPTV, Wi-Fi Calling (VoIP), AdWi-Fi, LMS, and IoT products at affordable rates. Licensed by NCC with Interconnect Exchange, Regional PNL, and International Data Access licenses.",
  siteName: "Connect Surf and Smile",
  url: "https://connectsurfsmile.com",

  // Images (you'll need to add these)
  image: "/logo.png",
  imageAlt:
    "Connect Surf and Smile Limited - Connecting Nigeria with Supreme Data",
  logo: "/logo.png",

  // Social Media
  twitterHandle: "@ConnectSurfSmile", // Update this when you have the actual handle
  facebook: "ConnectSurfSmile",
  instagram: "connectsurfsmile",
  linkedin: "company/connect-surf-and-smile-limited",

  // Contact Information
  email: "hello@connectsurfsmile.com",
  phone: "02085910000",
  phoneFormatted: "+234 20 8591 0000",
  address: {
    street: "EniPaul Plaza, 253 Oron Road",
    city: "Uyo",
    state: "Akwa Ibom",
    country: "Nigeria",
    fullAddress: "EniPaul Plaza, 253 Oron Road, Uyo, Akwa Ibom State, Nigeria",
  },

  // Business Hours
  businessHours: "Mon-Fri 9:00AM - 5:00PM",

  // Licenses
  licenses: [
    "Interconnect Exchange Licence (ICEX/001/23)",
    "Regional Private Network Links Service Licence (PNL/REG/004/23)",
    "International Data Access Licence (IDA/003/23)",
    "Regional Private Network Links Service Licence (PNL/REG/003/23)",
  ],

  // Services
  services: [
    "CSS Fiber",
    "CSS Switch",
    "CSS Mobile",
    "HySIP",
    "IPTV",
    "Wi-Fi Calling (VoIP)",
    "AdWi-Fi (Wi-Fi Marketing)",
    "Learning Management System (LMS)",
    "Data-hi (Online Flash)",
    "IoT Products",
  ],

  // Values
  values: [
    "Reliability",
    "Respect",
    "Customer Focus",
    "Excellence",
    "Team Spirit",
    "Innovation",
    "Integrity",
  ],

  // Vision & Mission
  vision:
    "To have 4 million people connected, surfing and smiling on our supreme data.",
  mission:
    "To become a renowned brand in Nigeria, that provides reliable, affordable, and dependable technology solutions.",

  // SEO Defaults
  keywords:
    "wireless broadband, fiber optics, internet service provider, Nigeria, Uyo, Akwa Ibom, IPTV, VoIP, Wi-Fi calling, IoT, NCC licensed, tri-play services, CSS Fiber, CSS Switch, CSS Mobile, HySIP",
  themeColor: "#f55b09", // Your primary color
  type: "website",
};

function SEO({
  // Basic SEO
  title,
  description,
  siteName,
  url,
  image,
  imageAlt,

  // Social
  twitterHandle,
  facebook,
  instagram,
  linkedin,

  // Contact
  email,
  phone,
  address,

  // Business
  businessHours,
  publishedTime,
  modifiedTime,
  category,
  tags = [],

  // Control
  noIndex = false,
  noFollow = false,
  canonicalUrl,
  type,

  // Custom
  children,
}) {
  const location = useLocation();
  const currentUrl = canonicalUrl || `${DEFAULT_SEO.url}${location.pathname}`;
  const currentTitle = title
    ? `${title} | ${siteName || DEFAULT_SEO.siteName}`
    : DEFAULT_SEO.title;
  const currentDescription = description || DEFAULT_SEO.description;
  const currentImage = image || DEFAULT_SEO.image;
  const currentImageAlt = imageAlt || DEFAULT_SEO.imageAlt;
  const currentTwitterHandle = twitterHandle || DEFAULT_SEO.twitterHandle;
  const currentSiteName = siteName || DEFAULT_SEO.siteName;
  const currentType = type || DEFAULT_SEO.type;
  const currentEmail = email || DEFAULT_SEO.email;
  const currentPhone = phone || DEFAULT_SEO.phone;
  const currentAddress = address || DEFAULT_SEO.address;
  const currentBusinessHours = businessHours || DEFAULT_SEO.businessHours;

  // Organization Structured Data (Local Business)
  const organizationStructuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: DEFAULT_SEO.companyName,
    legalName: DEFAULT_SEO.legalName,
    url: DEFAULT_SEO.url,
    logo: `${DEFAULT_SEO.url}${DEFAULT_SEO.logo}`,
    description: DEFAULT_SEO.description,
    email: currentEmail,
    telephone: currentPhone,
    address: {
      "@type": "PostalAddress",
      streetAddress: currentAddress.street,
      addressLocality: currentAddress.city,
      addressRegion: currentAddress.state,
      addressCountry: currentAddress.country,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
    sameAs: [
      `https://twitter.com/${currentTwitterHandle}`,
      `https://facebook.com/${DEFAULT_SEO.facebook}`,
      `https://instagram.com/${DEFAULT_SEO.instagram}`,
      `https://linkedin.com/${DEFAULT_SEO.linkedin}`,
    ].filter(Boolean),
    knowsAbout: DEFAULT_SEO.services,
    slogan: "Surf, Smile, Connect",
    foundingDate: "2023", // Update if known
    hasCredential: DEFAULT_SEO.licenses.map((license) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: license,
    })),
  };

  // Local Business Structured Data (more specific)
  const localBusinessStructuredData = {
    "@context": "https://schema.org",
    "@type": "TelecommunicationsService",
    provider: {
      "@type": "LocalBusiness",
      name: DEFAULT_SEO.companyName,
      image: `${DEFAULT_SEO.url}${DEFAULT_SEO.logo}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: currentAddress.street,
        addressLocality: currentAddress.city,
        addressRegion: currentAddress.state,
        addressCountry: currentAddress.country,
      },
      telephone: currentPhone,
      email: currentEmail,
      priceRange: "$$",
      openingHours: currentBusinessHours,
      areaServed: "Nigeria",
      availableChannel: [
        {
          "@type": "ServiceChannel",
          serviceUrl: DEFAULT_SEO.url,
          servicePhone: currentPhone,
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Telecommunications Services",
        itemListElement: DEFAULT_SEO.services.map((service, index) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service,
          },
        })),
      },
    },
  };

  // Website Structured Data
  const websiteStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: DEFAULT_SEO.siteName,
    url: DEFAULT_SEO.url,
    description: DEFAULT_SEO.description,
    publisher: {
      "@type": "Organization",
      name: DEFAULT_SEO.companyName,
      logo: {
        "@type": "ImageObject",
        url: `${DEFAULT_SEO.url}${DEFAULT_SEO.logo}`,
      },
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${DEFAULT_SEO.url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  // Breadcrumb Structured Data
  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: DEFAULT_SEO.url,
      },
      ...location.pathname
        .split("/")
        .filter(Boolean)
        .map((path, index) => ({
          "@type": "ListItem",
          position: index + 2,
          name: path.charAt(0).toUpperCase() + path.slice(1),
          item: `${DEFAULT_SEO.url}${location.pathname
            .split("/")
            .slice(0, index + 2)
            .join("/")}`,
        })),
    ],
  };

  // Article/Service Structured Data
  const articleStructuredData =
    type === "article" && publishedTime
      ? {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description: currentDescription,
          image: currentImage,
          author: {
            "@type": "Organization",
            name: DEFAULT_SEO.companyName,
          },
          publisher: {
            "@type": "Organization",
            name: DEFAULT_SEO.companyName,
            logo: {
              "@type": "ImageObject",
              url: `${DEFAULT_SEO.url}${DEFAULT_SEO.logo}`,
            },
          },
          datePublished: publishedTime,
          dateModified: modifiedTime || publishedTime,
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": currentUrl,
          },
        }
      : null;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{currentTitle}</title>
      <meta name="description" content={currentDescription} />
      <meta name="keywords" content={DEFAULT_SEO.keywords} />
      <meta name="author" content={DEFAULT_SEO.companyName} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="theme-color" content={DEFAULT_SEO.themeColor} />
      <meta httpEquiv="Content-Language" content="en" />
      {/* Company Name Verification */}
      <meta name="format-detection" content="telephone=no" />
      <meta name="geo.region" content="NG-AK" />
      <meta name="geo.placename" content="Uyo" />
      <meta name="geo.position" content="5.0333;7.9167" />{" "}
      {/* Uyo coordinates - please verify */}
      {/* Canonical URL */}
      <link rel="canonical" href={currentUrl} />
      {/* Robots Meta */}
      <meta
        name="robots"
        content={`${noIndex ? "noindex" : "index"}, ${noFollow ? "nofollow" : "follow"}, max-snippet:-1, max-image-preview:large, max-video-preview:-1`}
      />
      <meta
        name="googlebot"
        content={`${noIndex ? "noindex" : "index"}, ${noFollow ? "nofollow" : "follow"}`}
      />
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={currentType} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={currentTitle} />
      <meta property="og:description" content={currentDescription} />
      <meta property="og:image" content={currentImage} />
      <meta property="og:image:alt" content={currentImageAlt} />
      <meta property="og:site_name" content={currentSiteName} />
      <meta property="og:locale" content="en_NG" />
      <meta
        property="business:contact_data:street_address"
        content={currentAddress.street}
      />
      <meta
        property="business:contact_data:locality"
        content={currentAddress.city}
      />
      <meta
        property="business:contact_data:region"
        content={currentAddress.state}
      />
      <meta
        property="business:contact_data:country_name"
        content={currentAddress.country}
      />
      <meta property="business:contact_data:email" content={currentEmail} />
      <meta
        property="business:contact_data:phone_number"
        content={currentPhone}
      />
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={currentTwitterHandle} />
      <meta name="twitter:creator" content={currentTwitterHandle} />
      <meta name="twitter:title" content={currentTitle} />
      <meta name="twitter:description" content={currentDescription} />
      <meta name="twitter:image" content={currentImage} />
      <meta name="twitter:image:alt" content={currentImageAlt} />
      {/* Article specific meta tags */}
      {type === "article" && publishedTime && (
        <>
          <meta property="article:published_time" content={publishedTime} />
          <meta
            property="article:modified_time"
            content={modifiedTime || publishedTime}
          />
          {category && <meta property="article:section" content={category} />}
          {tags.map((tag) => (
            <meta property="article:tag" content={tag} key={tag} />
          ))}
        </>
      )}
      {/* Service specific meta tags */}
      {type === "service" && (
        <>
          <meta property="og:type" content="product" />
          <meta property="product:availability" content="instock" />
          <meta property="product:condition" content="new" />
        </>
      )}
      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(organizationStructuredData)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(localBusinessStructuredData)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(websiteStructuredData)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbStructuredData)}
      </script>
      {articleStructuredData && (
        <script type="application/ld+json">
          {JSON.stringify(articleStructuredData)}
        </script>
      )}
      {/* Additional children for page-specific meta tags */}
      {children}
    </Helmet>
  );
}

export default SEO;
