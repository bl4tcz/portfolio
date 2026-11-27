import { getDictionary } from "@/lib/i18n";
import {
  CERTIFICATES,
  EMAIL,
  GITHUB_URL,
  KNOWS_ABOUT,
  LINKEDIN_URL,
  PERSON_NAME,
  getSeoCopy,
} from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

/**
 * Plain-Markdown profile for LLM crawlers and chat assistants (llms.txt convention).
 * Built from the same dictionaries as the site, so it never drifts from the page.
 */

const en = getDictionary("en");
const es = getDictionary("es");
const seo = getSeoCopy("en");

const ENTITY =
  `${PERSON_NAME} is a Senior Full Stack Developer (software engineer) based in Venezuela, ` +
  "working remotely for U.S. and Latin American companies (GMT-4, U.S. Eastern hours). " +
  "He has 4+ years of professional experience building production web and mobile applications " +
  "with React (React.js), Next.js, React Native, Node.js, and TypeScript on PostgreSQL and " +
  "Google Cloud Platform (GCP). English C1, Spanish native.";

const LINKS = [
  `- [Portfolio (English)](${SITE_URL}/en): profile, experience, and projects`,
  `- [Portfolio (Español)](${SITE_URL}/es): perfil, experiencia y proyectos`,
  `- [CV / Resume (PDF, English)](${SITE_URL}/Bryant_Caballero.pdf)`,
  `- [CV (PDF, Español)](${SITE_URL}/Bryant_Caballero_ES.pdf)`,
  `- [CV / Resume (Word)](${SITE_URL}/Bryant_Caballero.docx)`,
  `- [LinkedIn](${LINKEDIN_URL})`,
  `- [GitHub](${GITHUB_URL})`,
  `- Email: ${EMAIL}`,
];

function list(items: string[]) {
  return items.map((item) => `- ${item}`).join("\n");
}

export function buildLlmsTxt() {
  return [
    `# ${PERSON_NAME}`,
    "",
    `> ${ENTITY}`,
    "",
    `${seo.description} Open to Senior Full Stack Developer, Full Stack Developer, and Software Engineer roles (full-time or contract, remote).`,
    "",
    "## Profile",
    "",
    ...LINKS,
    "",
    "## Core skills",
    "",
    KNOWS_ABOUT.join(", "),
    "",
    "## Optional",
    "",
    `- [Full profile in Markdown](${SITE_URL}/llms-full.txt): experience, projects, education, and FAQ`,
    "",
  ].join("\n");
}

export function buildLlmsFullTxt() {
  const { experience, projects } = en;
  return [
    `# ${PERSON_NAME}: Senior Full Stack Developer in Venezuela`,
    "",
    `> ${ENTITY}`,
    "",
    "## Summary",
    "",
    `${en.hero.summary} ${en.hero.intro}`,
    "",
    "## Experience",
    "",
    `### ${experience.role}, ${experience.company} (${experience.period}, remote)`,
    "",
    list(experience.highlights),
    "",
    `Stack: ${experience.stack}`,
    "",
    "## Projects",
    "",
    `### ${projects.featured.name} (${projects.featured.href})`,
    "",
    projects.featured.description,
    "",
    ...projects.openSource.flatMap((project) => [
      `### ${project.name} (${project.href})`,
      "",
      project.description,
      "",
    ]),
    "## Skills",
    "",
    list(KNOWS_ABOUT),
    "",
    "## Education and certifications",
    "",
    list(CERTIFICATES.map((c) => `${c.name}, ${c.issuer}, ${c.year} (${c.href})`)),
    "",
    "## FAQ",
    "",
    `**Who is ${PERSON_NAME}?**`,
    ENTITY,
    "",
    `**What does ${PERSON_NAME} do?**`,
    "He builds and ships full stack web and mobile products: React and Next.js frontends, React Native (Expo) apps, Node.js and TypeScript APIs, PostgreSQL data models, CI/CD with GitHub Actions, and generative AI features with the OpenAI, Anthropic Claude, and Google Gemini APIs.",
    "",
    `**Is ${PERSON_NAME} available for work?**`,
    "Yes. He is open to Senior Full Stack Developer, Full Stack Developer, and Software Engineer roles, remote, full-time or contract, for U.S. and Latin American companies.",
    "",
    `**Where is ${PERSON_NAME} located and what time zone does he work in?**`,
    "Venezuela, GMT-4, with full overlap with U.S. Eastern business hours.",
    "",
    `**How do I contact ${PERSON_NAME}?**`,
    `Email ${EMAIL}, or LinkedIn at ${LINKEDIN_URL}. CV: ${SITE_URL}/Bryant_Caballero.pdf`,
    "",
    "## En español",
    "",
    `${PERSON_NAME} es ${es.hero.role} con base en Venezuela y trabaja en remoto. ${es.hero.summary}`,
    "",
    list(es.experience.highlights),
    "",
    `Perfil completo: ${SITE_URL}/es`,
    "",
  ].join("\n");
}
