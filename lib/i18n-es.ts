import type { IDictionary } from "./i18n-types";

export const es: IDictionary = {
  siteDescription:
    "Bryant Caballero, Senior Full Stack Developer. Más de 4 años construyendo productos web y móviles con React, Node.js y TypeScript. Remoto desde Venezuela.",
  nav: {
    experience: "Experiencia",
    projects: "Proyectos",
    contact: "Contacto",
    switchLanguage: "Switch language to English",
    cv: "CV",
    home: "Bryant Caballero, inicio",
  },
  hero: {
    role: "Senior Full Stack Developer",
    summary:
      "Más de 4 años construyendo productos web y móviles con React, Node.js y TypeScript.",
    intro:
      "Me gusta el código aburrido: estándares claros, controles automáticos y releases que no dan miedo. Ahora quiero llevar eso a un rol de desarrollo seguro.",
    location: "Remoto · Venezuela (GMT-4) · Inglés C1",
    downloadCv: "Descargar CV",
    cvHref: "/Bryant_Caballero_ES.pdf",
  },
  experience: {
    title: "Experiencia",
    role: "Semi-Senior Full Stack Developer",
    company: "Baleares Group",
    period: "May 2022 – Oct 2026",
    highlights: [
      "Trabajé en JAD, la plataforma interna sobre la que corren 8+ productos de clientes, y me hice cargo de buena parte de ella: autenticación y permisos, separación de datos por cliente y pruebas automatizadas.",
      "Integré los pagos con Stripe y Mercado Pago, y la facturación electrónica con ARCA.",
      "Construí los módulos internos de control de calidad que mantienen el estándar del código. Cuando el equipo empezó a programar con IA, escribí las reglas que ese código debía cumplir.",
      "Me encargué del DevOps: seeds y migraciones por ambiente, y quality gates en CI que bloqueaban el despliegue si algo no pasaba.",
      "Migré los 6 sistemas legacy de los clientes a JAD en menos de un mes y moví la infraestructura de máquinas virtuales a Cloud Run.",
    ],
    stack:
      "React · React Native · Node.js · TypeScript · PostgreSQL · Stripe · Mercado Pago · Google Cloud · GitHub Actions",
  },
  projects: {
    title: "Proyectos",
    featured: {
      name: "Rodu",
      note: "Proyecto personal · en vivo, aún sin lanzar",
      description:
        "Una app para que las cooperativas de transporte en Venezuela vean sus unidades en el mapa y lleven el control de los pasajes.",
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
