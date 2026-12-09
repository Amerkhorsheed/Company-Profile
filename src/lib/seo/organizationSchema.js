import { site } from "../../content/site.js";
import { solutions } from "../../content/solutions.js";

/** schema.org Organization description for search engines. */
export default function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: `${site.url}/brand/techno-solutions-logo-light.svg`,
    description: site.description,
    foundingDate: String(site.founded),
    email: site.contact.email.label,
    telephone: site.contact.whatsapp.label.replace(/\s/g, ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sangaqdar",
      addressLocality: "Damascus",
      addressCountry: "SY",
    },
    knowsAbout: solutions.map((solution) => solution.category),
  };
}
