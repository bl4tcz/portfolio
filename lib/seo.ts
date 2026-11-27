import type { Locale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

export const PERSON_NAME = "Bryant Caballero";
export const EMAIL = "brayanmc.contacto@gmail.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/bryantdev/";
export const GITHUB_URL = "https://github.com/eynort";
export const SAME_AS = [LINKEDIN_URL, GITHUB_URL];

export const CERTIFICATES = [
  {
    name: "CS50: Introduction to Computer Science",
    issuer: "Harvard University",
    year: "2024",
    href: "https://certificates.cs50.io/ac058300-240f-4a0b-b236-50501cb1f624.png?size=letter",
  },
  {
    name: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    year: "2021",
    href: "https://www.freecodecamp.org/espanol/certification/bryantdev_/javascript-algorithms-and-data-structures",
  },
  {
    name: "Responsive Web Design",
    issuer: "freeCodeCamp",
    year: "2021",
    href: "https://www.freecodecamp.org/espanol/certification/bryantdev_/responsive-web-design",
  },
];

export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  type: "image/png",
} as const;

/** Technologies and domains actually used in production or in public projects. */
export const KNOWS_ABOUT = [
  "TypeScript",
  "JavaScript",
  "React",
  "React.js",
  "Next.js",
  "React Native",
  "Expo",
  "Node.js",
  "Express.js",
  "Hono",
  "tRPC",
  "REST API",
  "PostgreSQL",
  "Redis",
  "Drizzle ORM",
  "Google Cloud Platform (GCP)",
  "Cloud Run",
  "Cloudflare Workers",
  "Firebase",
  "Docker",
  "CI/CD",
  "GitHub Actions",
  "Vitest",
  "Jest",
  "Playwright",
  "Authentication",
  "Role-based access control (RBAC)",
  "Multi-tenant architecture",
  "Generative AI",
  "Large language models (LLM)",
  "OpenAI API",
  "Anthropic Claude API",
  "Stripe",
  "Agile",
  "Scrum",
];

const SEO_COPY: Record<
  Locale,
  { title: string; description: string; jobTitle: string; ogLocale: string; inLanguage: string }
> = {
  en: {
    title: "Bryant Caballero | Senior Full Stack Developer (React, Node.js)",
    description:
      "Senior Full Stack Developer with 4+ years shipping production web and mobile apps with React, Next.js, React Native, Node.js, TypeScript, PostgreSQL and GCP.",
    jobTitle: "Senior Full Stack Developer",
    ogLocale: "en_US",
    inLanguage: "en",
  },
  es: {
    title: "Bryant Caballero | Desarrollador Full Stack Senior (React, Node.js)",
    description:
      "Desarrollador Full Stack Senior con más de 4 años creando apps web y móviles en producción con React, Next.js, React Native, Node.js, TypeScript, PostgreSQL y GCP.",
    jobTitle: "Desarrollador Full Stack Senior",
    ogLocale: "es_419",
    inLanguage: "es",
  },
};

export function getSeoCopy(locale: Locale) {
  return SEO_COPY[locale];
}

export function pageUrl(locale: Locale) {
  return `${SITE_URL}/${locale}`;
}

interface IProjectSeo {
  name: string;
  description: string;
  url: string;
  codeRepository?: string;
  languages: string[];
  keywords: string[];
}

const PROJECTS: IProjectSeo[] = [
  {
    name: "Rodu",
    description:
      "Fleet tracking and fare management Progressive Web App for bus cooperatives in Venezuela, with role-based access, per-cooperative data isolation, and 2,000+ automated tests.",
    url: "https://rodu.criollolabs.com",
    languages: ["TypeScript"],
    keywords: ["React", "Hono", "tRPC", "PostgreSQL", "Drizzle ORM", "Cloudflare Workers", "Vitest", "Playwright"],
  },
  {
    name: "SaaS Starter",
    description:
      "Open source full stack SaaS template with authentication, subscriptions, and transactional email.",
    url: "https://github.com/eynort/saas-starter",
    codeRepository: "https://github.com/eynort/saas-starter",
    languages: ["TypeScript"],
    keywords: ["Next.js", "Auth.js", "Stripe", "PostgreSQL", "Kysely", "shadcn/ui"],
  },
  {
    name: "Administrator",
    description:
      "Open source admin panel boilerplate with authentication, role-based permissions, user profiles, and notifications.",
    url: "https://github.com/eynort/administrator",
    codeRepository: "https://github.com/eynort/administrator",
    languages: ["JavaScript"],
    keywords: ["React", "Node.js", "Express", "MySQL", "Firebase Auth"],
  },
  {
    name: "Portfolio",
    description:
      "This bilingual portfolio site, with an ATS-optimized CV build (PDF and DOCX) and keyword checks.",
    url: SITE_URL,
    codeRepository: "https://github.com/eynort/portfolio",
    languages: ["TypeScript"],
    keywords: ["Next.js", "React", "Tailwind CSS", "i18n", "SEO"],
  },
];

/** One schema.org @graph: WebSite, Person, ProfilePage, and the featured projects. */
export function buildJsonLd(locale: Locale, dateModified: string) {
  const copy = SEO_COPY[locale];
  const url = pageUrl(locale);
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;

  const projects = PROJECTS.map((project) => {
    const common = {
      "@id": `${SITE_URL}/#project-${project.name.toLowerCase().replace(/\s+/g, "-")}`,
      name: project.name,
      description: project.description,
      url: project.url,
      author: { "@id": personId },
      keywords: project.keywords.join(", "),
    };
    return project.codeRepository
      ? {
          "@type": "SoftwareSourceCode",
          ...common,
          codeRepository: project.codeRepository,
          programmingLanguage: project.languages,
        }
      : {
          "@type": "WebApplication",
          ...common,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
        };
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: PERSON_NAME,
        inLanguage: ["en", "es"],
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: PERSON_NAME,
        givenName: "Bryant",
        familyName: "Caballero",
        jobTitle: copy.jobTitle,
        description: copy.description,
        url: SITE_URL,
        image: `${SITE_URL}/images/profile.jpg`,
        email: `mailto:${EMAIL}`,
        address: { "@type": "PostalAddress", addressCountry: "VE" },
        nationality: { "@type": "Country", name: "Venezuela" },
        knowsLanguage: [
          { "@type": "Language", name: "English", alternateName: "en" },
          { "@type": "Language", name: "Spanish", alternateName: "es" },
        ],
        knowsAbout: KNOWS_ABOUT,
        hasOccupation: {
          "@type": "Occupation",
          name: copy.jobTitle,
          occupationLocation: { "@type": "Country", name: "Venezuela" },
          skills: KNOWS_ABOUT.join(", "),
        },
        sameAs: SAME_AS,
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#profilepage`,
        url,
        name: copy.title,
        description: copy.description,
        inLanguage: copy.inLanguage,
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: { "@id": personId },
        primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}${OG_IMAGE.url}` },
        dateModified,
        hasPart: projects.map((project) => ({ "@id": project["@id"] })),
      },
      ...projects,
    ],
  };
}
