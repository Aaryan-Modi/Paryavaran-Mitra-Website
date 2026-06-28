export default function OrgSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["NGO", "LocalBusiness"],
        "@id": "https://paryavaranmitra.in/#organization",
        "name": "Paryavaran Mitra",
        "alternateName": "Paryavaran Mitra Environmental Organisation",
        "url": "https://paryavaranmitra.in",
        "logo": {
          "@type": "ImageObject",
          "url": "https://paryavaranmitra.in/logo.png",
          "width": 192,
          "height": 192,
        },
        "image": "https://paryavaranmitra.in/og-default.jpg",
        "description": "Gujarat-based environmental NGO working on ecological justice, environmental education, and policy advocacy since 1997. Observer organisation to UNFCCC. Special Consultative Status with ECOSOC since 2018.",
        "foundingDate": "1997",
        "foundingLocation": "Ahmedabad, Gujarat, India",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "502, Raj Avenue, Bhaikakanagar, Thaltej",
          "addressLocality": "Ahmedabad",
          "addressRegion": "Gujarat",
          "postalCode": "380059",
          "addressCountry": "IN",
        },
        // Geo-coordinates for local/entity search — boosts Ahmedabad NGO rankings
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 23.0553,
          "longitude": 72.5308,
        },
        "hasMap": "https://maps.google.com/?q=Thaltej,+Ahmedabad,+Gujarat",
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "contactType": "general enquiry",
            "email": "paryavaranmitra@yahoo.com",
            "telephone": "+919714839280",
            "availableLanguage": ["English", "Gujarati", "Hindi"],
          },
        ],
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
          "SDGs",
          "Carbon Markets",
        ],
        "award": [
          "ECOSOC Special Consultative Status (2018)",
          "Observer Organisation to UNFCCC",
        ],
        "numberOfEmployees": {
          "@type": "QuantitativeValue",
          "minValue": 5,
          "maxValue": 25,
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://paryavaranmitra.in/#website",
        "url": "https://paryavaranmitra.in",
        "name": "Paryavaran Mitra",
        "description": "Official website of Paryavaran Mitra, a Gujarat-based environmental NGO",
        "publisher": { "@id": "https://paryavaranmitra.in/#organization" },
        "inLanguage": "en-IN",
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://paryavaranmitra.in/?q={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  );
}
