import type { IDictionary } from "./i18n-types";

export const en: IDictionary = {
  siteDescription:
    "Bryant Caballero, Senior Full Stack Developer. 4+ years building web and mobile products with React, Node.js, and TypeScript. Remote from Venezuela.",
  nav: {
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
    switchLanguage: "Cambiar idioma a español",
    cv: "CV",
    home: "Bryant Caballero, home",
  },
  hero: {
    role: "Senior Full Stack Developer",
    summary:
      "4+ years building web and mobile products with React, Node.js, and TypeScript.",
    intro:
      "I like boring code: clear standards, automated checks, and releases nobody is scared of. Now I want to bring that to a secure development role.",
    location: "Remote · Venezuela (GMT-4) · English C1",
    downloadCv: "Download CV",
    cvHref: "/Bryant_Caballero.pdf",
  },
  experience: {
    title: "Experience",
    role: "Semi-Senior Full Stack Developer",
    company: "Baleares Group",
    period: "May 2022 – Oct 2026",
    highlights: [
      "Worked on JAD, the internal platform behind 8+ client products, and owned a big part of it: authentication and permissions, keeping each client's data separate, and automated tests.",
      "Integrated payments with Stripe and Mercado Pago, and electronic invoicing with ARCA (Argentina).",
      "Built the internal quality modules that keep the code to standard. When the team started coding with AI, I wrote the rules that code had to follow.",
      "Owned DevOps: per-environment seeds and migrations, and CI quality gates that blocked a deploy if anything failed.",
      "Migrated all 6 client legacy systems onto JAD in under a month and moved the infrastructure from virtual machines to Cloud Run.",
    ],
    stack:
      "React · React Native · Node.js · TypeScript · PostgreSQL · Stripe · Mercado Pago · Google Cloud · GitHub Actions",
  },
  projects: {
    title: "Projects",
    featured: {
      name: "Rodu",
      note: "Personal project · live, not launched yet",
      description:
        "An app that lets bus cooperatives in Venezuela see their buses on a map and keep track of fares.",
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
