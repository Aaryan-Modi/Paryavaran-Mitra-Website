export default function OrgSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NGO",
        "@id": "https://paryavaranmitra.org.in/#organization",
        "name": "Paryavaran Mitra",
        "alternateName": "Paryavaran Mitra Environmental Organisation",
        "url": "https://paryavaranmitra.org.in",
        "logo": "https://paryavaranmitra.org.in/logo.png",
        "description": "Gujarat-based environmental NGO working on ecological justice, environmental education, and policy advocacy since 1997. Observer organisation to UNFCCC. Special Consultative Status with ECOSOC since 2018.",
        "foundingDate": "1997",
        "foundingLocation": "Ahmedabad, Gujarat, India",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "502, Raj Avenue, Bhaikakanagar, Thaltej",
          "addressLocality": "Ahmedabad",
          "addressRegion": "Gujarat",
          "addressCountry": "IN",
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "general enquiry",
          "email": "paryavaranmitra@yahoo.com",
        },
        "sameAs": [
          "https://www.facebook.com/janvikas.paryavaranmitra",
          "https://www.instagram.com/paryavaran__mitra/",
          "https://www.youtube.com/channel/UCnioEwcmpxMU7DeywronzNA",
          "https://www.linkedin.com/company/paryavaran-mitra/",
        ],
        "knowsAbout": [
          "Environmental Education",
          "Environmental Public Hearings",
          "Ecological Justice",
          "Climate Change Advocacy",
          "Gujarat Environment",
          "UNFCCC",
          "Environmental Law India",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://paryavaranmitra.org.in/#website",
        "url": "https://paryavaranmitra.org.in",
        "name": "Paryavaran Mitra",
        "description": "Official website of Paryavaran Mitra, a Gujarat-based environmental NGO",
        "publisher": { "@id": "https://paryavaranmitra.org.in/#organization" },
        "inLanguage": "en-IN",
      },
    ],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  );
}
