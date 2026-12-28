import { site, type Project } from "@/content";
import { siteHost, siteUrl, socials } from "./links";

/*
 * Facts for search engines (schema.org). Many people share my name, so this says which one I am.
 * Only put things here that visitors can also read on the site.
 */
const me = { "@id": `${siteUrl}/#me` };
const website = { "@id": `${siteUrl}/#website` };
const sect = { "@type": "Organization", "@id": `${siteUrl}/#sect-india`, name: "SECT India", foundingDate: "2024-08", founder: me };
const sandip = { "@type": "CollegeOrUniversity", name: "Sandip University", url: "https://www.sandipuniversity.edu.in" };

const person = {
  "@type": "Person",
  ...me,
  name: site.name,
  givenName: "Tejas",
  familyName: "Jadhav",
  url: siteUrl,
  image: `${siteUrl}${site.photo}`,
  description: site.seo.description,
  disambiguatingDescription: "Product designer and full stack developer in Nashik, India. Founder of SECT India and student at Sandip University.",
  jobTitle: ["Product Designer", "Full Stack Developer"],
  worksFor: sandip,
  affiliation: [sandip, sect],
  alumniOf: { "@type": "HighSchool", name: site.school.full },
  address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: "Maharashtra", addressCountry: "IN" },
  knowsAbout: ["Product design", "UI/UX design", "Design systems", "Full stack development", "React", "Next.js", "TypeScript", "Node.js", "Figma", "Event management"],
  identifier: { "@type": "PropertyValue", propertyID: "ORCID", value: site.orcid },
  sameAs: socials.map((link) => link.url),
};

const crumbs = (...trail: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", ""], ...trail].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${siteUrl}${path}` })),
});

const project = (p: Project) => ({
  "@type": "CreativeWork",
  "@id": `${siteUrl}/works/${p.slug}#project`,
  name: p.name,
  description: p.description,
  url: `${siteUrl}/works/${p.slug}`,
  image: `${siteUrl}${p.image}`,
  dateCreated: p.year,
  genre: p.category,
  creator: me,
  sameAs: [p.link, p.repo].filter(Boolean),
});

export const homeSchema = [
  { "@type": "WebSite", ...website, url: siteUrl, name: site.name, alternateName: ["Tejas Jadhav Portfolio", siteHost], inLanguage: "en-IN", publisher: me },
  { "@type": "ProfilePage", url: siteUrl, name: site.seo.title, isPartOf: website, mainEntity: me },
  person,
];

export const aboutSchema = [
  { "@type": "ProfilePage", url: `${siteUrl}/about`, name: site.seo.about.title, isPartOf: website, mainEntity: me },
  person,
  crumbs(["About", "/about"]),
];

export const worksSchema = [
  { "@type": "CollectionPage", url: `${siteUrl}/works`, name: site.seo.works.title, isPartOf: website, about: me, hasPart: site.projects.map(project) },
  person,
  crumbs(["Works", "/works"]),
];

export const contactSchema = [
  { "@type": "ContactPage", url: `${siteUrl}/contact`, name: site.seo.contact.title, isPartOf: website, about: me },
  person,
  crumbs(["Contact", "/contact"]),
];

export const projectSchema = (p: Project) => [project(p), person, crumbs(["Works", "/works"], [p.name, `/works/${p.slug}`])];
