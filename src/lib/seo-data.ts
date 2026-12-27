export const SITE_URL = "https://www.codenirmata.com";
export const PROFILE_IMAGE_URL = `${SITE_URL}/files/my_profile.png`;
export const PERSON_SCHEMA = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Deepak Sharma",
  url: `${SITE_URL}/about`,
  image: PROFILE_IMAGE_URL,
  description: "Freelance full-stack developer working across web applications, Shopify storefronts, ecommerce migrations and backend integrations through CodeNirmata.",
  jobTitle: "Freelance Full-Stack Developer",
  worksFor: { "@id": `${SITE_URL}/#organization` },
  knowsAbout: ["Full-Stack Development", "React", "Node.js", "Shopify", "Ecommerce Development", "API Integrations", "WordPress"],
  sameAs: ["https://www.linkedin.com/in/deepak-sharma-97954a211", "https://github.com/daphimo"],
};
export const ORGANIZATION_SCHEMA = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "CodeNirmata",
  url: SITE_URL,
};
export const WEBSITE_SCHEMA = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "CodeNirmata | Deepak Sharma, Freelance Shopify & Full-Stack Developer",
  url: `${SITE_URL}/`,
  description: "Freelance Shopify and full-stack development by Deepak Sharma at CodeNirmata, from custom storefronts to web applications and backend integrations.",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export function siteStructuredData(...entities: Record<string, unknown>[]) {
  return { "@context": "https://schema.org", "@graph": [WEBSITE_SCHEMA, ORGANIZATION_SCHEMA, PERSON_SCHEMA, ...entities] };
}
