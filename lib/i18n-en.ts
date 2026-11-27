import type { IDictionary } from "./i18n-types";

export const en: IDictionary = {
  siteDescription:
    "Bryant Caballero, Senior Full Stack Engineer (React.js, Node.js, TypeScript). 4+ years shipping web and mobile apps with React, React Native, Next.js, PostgreSQL, and Google Cloud. Remote from Venezuela, U.S. Eastern hours.",
  nav: {
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
    switchLanguage: "Cambiar idioma a español",
    cv: "CV",
    home: "Bryant Caballero, home",
  },
  hero: {
    role: "Senior Full Stack Engineer",
    summary:
      "4+ years shipping production web and mobile apps with React (React.js), React Native, Node.js, and TypeScript.",
    intro:
      "I like boring code: clear standards, automated checks, and releases nobody is scared of. Now I want to bring that to a secure development role.",
    location: "Remote · Venezuela (GMT-4, U.S. Eastern hours) · English C1",
    downloadCv: "Download CV",
    cvHref: "/Bryant_Caballero.pdf",
    downloadDocx: "Word (.docx)",
    docxHref: "/Bryant_Caballero.docx",
  },
  experience: {
    title: "Experience",
    role: "Full Stack Developer",
    company: "Baleares Group",
    period: "May 2022 – Oct 2026",
    highlights: [
      "Worked on JAD, the internal platform behind 8+ client products, and owned a big part of it: authentication and permissions, keeping each client's data separate, and automated tests.",
      "Integrated payments with Stripe and Mercado Pago, and electronic invoicing with ARCA (Argentina).",
      "Shipped generative AI features: a multi-provider LLM layer over OpenAI, Anthropic Claude, and Google Gemini powering tool-calling chat, AI agents, and a conversational analytics dashboard.",
      "Built the internal quality modules that keep the code to standard. When the team started coding with AI, I wrote the rules that code had to follow.",
      "Owned CI/CD and DevOps with GitHub Actions: per-environment migrations and seeds, and quality gates that blocked a deploy if anything failed. 400+ workflow runs and 190+ automated deployments.",
      "Migrated all 6 client legacy systems onto JAD in under a month and moved the infrastructure from virtual machines to Cloud Run.",
    ],
    stack:
      "React.js · React Native · Next.js · Node.js · TypeScript · PostgreSQL · Redis · Google Cloud Platform (GCP) · Docker · GitHub Actions (CI/CD) · Stripe · OpenAI · Anthropic Claude",
  },
  projects: {
    title: "Projects",
    featured: {
      name: "Rodu",
      note: "Personal project · live, not launched yet",
      description:
        "An app that lets bus cooperatives in Venezuela see their buses on a map and keep track of fares. Role-based access, separated data per cooperative, and 2,000+ automated tests. React, TypeScript, Hono, tRPC, PostgreSQL, Drizzle ORM, Cloudflare Workers, Vitest, Playwright.",
      href: "https://rodu.criollolabs.com",
      linkLabel: "See Rodu",
    },
    openSourceTitle: "Open source",
    openSource: [
      {
        name: "SaaS Starter",
        description: "SaaS template with Next.js, Auth.js, Stripe, and Postgres.",
        href: "https://github.com/eynort/saas-starter",
        linkLabel: "GitHub",
      },
      {
        name: "Administrator",
        description:
          "A base for spinning up admin panels with the basics already done.",
        href: "https://github.com/eynort/administrator",
        linkLabel: "GitHub",
      },
      {
        name: "Portfolio",
        description: "This site, built with Next.js and TypeScript.",
        href: "https://github.com/eynort/portfolio",
        linkLabel: "GitHub",
      },
    ],
  },
  security: {
    title: "Right now",
    body: "I'm working through Hack The Box's Junior Cybersecurity Analyst path and studying application security (OWASP Top 10) to bring what I already did with permissions and CI checks into a secure development role.",
  },
  certificates: {
    title: "Education",
  },
  contact: {
    title: "Contact",
    body: "Email is the fastest way to reach me.",
  },
};
