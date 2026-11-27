import type { IDictionary } from "./i18n-types";

export const es: IDictionary = {
  siteDescription:
    "Bryant Caballero, Desarrollador Full Stack Senior (React.js, Node.js, TypeScript). Más de 4 años creando apps web y móviles con React, React Native, Next.js, PostgreSQL y Google Cloud. Remoto desde Venezuela.",
  nav: {
    experience: "Experiencia",
    projects: "Proyectos",
    contact: "Contacto",
    switchLanguage: "Switch language to English",
    cv: "CV",
    home: "Bryant Caballero, inicio",
  },
  hero: {
    role: "Desarrollador Full Stack Senior",
    summary:
      "Más de 4 años creando apps web y móviles en producción con React (React.js), React Native, Node.js y TypeScript.",
    intro:
      "Me gusta el código aburrido: estándares claros, controles automáticos y releases que no dan miedo. Ahora quiero llevar eso a un rol de desarrollo seguro.",
    location: "Remoto · Venezuela (GMT-4) · Inglés avanzado (C1)",
    downloadCv: "Descargar CV",
    cvHref: "/Bryant_Caballero_ES.pdf",
    downloadDocx: "Word (.docx)",
    docxHref: "/Bryant_Caballero_ES.docx",
  },
  experience: {
    title: "Experiencia",
    role: "Desarrollador Full Stack",
    company: "Baleares Group",
    period: "May 2022 – Oct 2026",
    highlights: [
      "Trabajé en JAD, la plataforma interna sobre la que corren 8+ productos de clientes, y me hice cargo de buena parte de ella: autenticación y permisos, separación de datos por cliente y pruebas automatizadas.",
      "Integré los pagos con Stripe y Mercado Pago, y la facturación electrónica con ARCA (Argentina).",
      "Desarrollé funcionalidades de IA generativa: una capa LLM multi-proveedor sobre OpenAI, Anthropic Claude y Google Gemini para chat con tool calling, agentes de IA y un dashboard analítico conversacional.",
      "Construí los módulos internos de control de calidad que mantienen el estándar del código. Cuando el equipo empezó a programar con IA, escribí las reglas que ese código debía cumplir.",
      "Me encargué del CI/CD y DevOps con GitHub Actions: seeds y migraciones por ambiente, y quality gates que bloqueaban el despliegue si algo no pasaba. Más de 400 ejecuciones y 190 despliegues automatizados.",
      "Migré los 6 sistemas legacy de los clientes a JAD en menos de un mes y moví la infraestructura de máquinas virtuales a Cloud Run.",
    ],
    stack:
      "React.js · React Native · Next.js · Node.js · TypeScript · PostgreSQL · Redis · Google Cloud Platform (GCP) · Docker · GitHub Actions (CI/CD) · Stripe · OpenAI · Anthropic Claude",
  },
  projects: {
    title: "Proyectos",
    featured: {
      name: "Rodu",
      note: "Proyecto personal · en vivo, aún sin lanzar",
      description:
        "Una app para que las cooperativas de transporte en Venezuela vean sus unidades en el mapa y lleven el control de los pasajes. Acceso por roles, datos separados por cooperativa y más de 2.000 pruebas automatizadas. React, TypeScript, Hono, tRPC, PostgreSQL, Drizzle ORM, Cloudflare Workers, Vitest, Playwright.",
      href: "https://rodu.criollolabs.com",
      linkLabel: "Ver Rodu",
    },
    openSourceTitle: "Open source",
    openSource: [
      {
        name: "SaaS Starter",
        description: "Plantilla SaaS con Next.js, Auth.js, Stripe y Postgres.",
        href: "https://github.com/eynort/saas-starter",
        linkLabel: "GitHub",
      },
      {
        name: "Administrator",
        description:
          "Base para levantar paneles de administración con lo básico ya resuelto.",
        href: "https://github.com/eynort/administrator",
        linkLabel: "GitHub",
      },
      {
        name: "Portfolio",
        description: "Este sitio, en Next.js y TypeScript.",
        href: "https://github.com/eynort/portfolio",
        linkLabel: "GitHub",
      },
    ],
  },
  security: {
    title: "Ahora mismo",
    body: "Estoy haciendo el path Junior Cybersecurity Analyst de Hack The Box y estudiando seguridad de aplicaciones (OWASP Top 10) para llevar a un rol de desarrollo seguro lo que ya hacía con permisos y controles en CI.",
  },
  certificates: {
    title: "Formación",
  },
  contact: {
    title: "Contacto",
    body: "La forma más rápida de hablar conmigo es por email.",
  },
};
