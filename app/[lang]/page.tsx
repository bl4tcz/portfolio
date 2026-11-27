import Image from "next/image";

import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, buildJsonLd, getSeoCopy } from "@/lib/seo";

interface IHomePageProps {
  params: Promise<{ lang: string }>;
}

const LINKEDIN = LINKEDIN_URL;
const GITHUB = GITHUB_URL;
// Build time of the static page, used as ProfilePage.dateModified.
const BUILT_AT = new Date().toISOString();

const certificates = [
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

const linkClassName =
  "text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-muted-foreground mb-6 text-sm font-medium">
      {children}
    </h2>
  );
}

export default async function HomePage({ params }: IHomePageProps) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const jsonLd = buildJsonLd(locale, BUILT_AT);
  const { jobTitle } = getSeoCopy(locale);
  const { hero, experience, projects, certificates: education, contact } =
    getDictionary(locale);

  return (
    <main className="mx-auto w-full max-w-2xl px-5 pb-24">
      <script
        type="application/ld+json"
        // JSON-LD is data, not executable script; "<" is escaped so content can't close the tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <section className="flex flex-col gap-6 pt-16 pb-20 sm:pt-24">
        <Image
          src="/images/profile.jpg"
          alt={`Bryant Caballero, ${jobTitle}`}
          width={128}
          height={128}
          priority
          className="h-16 w-16 rounded-full object-cover"
        />
        <div className="space-y-2">
          <h1 className="font-display text-foreground text-4xl font-bold tracking-tight sm:text-5xl">
            Bryant Caballero
          </h1>
          <p className="text-foreground text-lg">{hero.role}</p>
        </div>
        <p className="text-muted-foreground text-lg leading-relaxed">
          {hero.summary} {hero.intro}
        </p>
        <p className="text-muted-foreground text-sm">{hero.location}</p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={hero.cvHref}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-primary-foreground inline-flex h-11 items-center rounded-full px-5 text-sm font-semibold transition-opacity hover:opacity-85"
          >
            {hero.downloadCv}
          </a>
          <a
            href={hero.docxHref}
            download
            className="border-border hover:border-foreground inline-flex h-11 items-center rounded-full border px-5 text-sm font-semibold transition-colors"
          >
            {hero.downloadDocx}
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="me noopener noreferrer"
            className="border-border hover:border-foreground inline-flex h-11 items-center rounded-full border px-5 text-sm font-semibold transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="border-border hover:border-foreground inline-flex h-11 items-center rounded-full border px-5 text-sm font-semibold transition-colors"
          >
            Email
          </a>
        </div>
      </section>

      <section id="experience" className="scroll-mt-20 pb-16">
        <SectionTitle>{experience.title}</SectionTitle>
        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
          <h3 className="text-foreground font-semibold">
            {experience.role} · {experience.company}
          </h3>
          <p className="text-muted-foreground text-sm">{experience.period}</p>
        </div>
        <ul className="text-muted-foreground mt-4 list-disc space-y-3 pl-5 leading-relaxed">
          {experience.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <p className="text-muted-foreground mt-4 text-sm">{experience.stack}</p>
      </section>

      <section id="projects" className="scroll-mt-20 pb-16">
        <SectionTitle>{projects.title}</SectionTitle>
        <div className="space-y-2">
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <h3 className="text-foreground font-semibold">
              {projects.featured.name}
            </h3>
            <p className="text-muted-foreground text-sm">
              {projects.featured.note}
            </p>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            {projects.featured.description}
          </p>
          <a
            href={projects.featured.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkClassName} text-sm`}
          >
            {projects.featured.linkLabel}
          </a>
        </div>
        <h3 className="text-foreground mt-10 mb-3 font-semibold">
          {projects.openSourceTitle}
        </h3>
        <ul className="space-y-3">
          {projects.openSource.map((project) => (
            <li key={project.name} className="text-muted-foreground">
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClassName}
              >
                {project.name}
              </a>{" "}
              · {project.description}
            </li>
          ))}
        </ul>
      </section>

      <section className="pb-16">
        <SectionTitle>{education.title}</SectionTitle>
        <ul className="space-y-2">
          {certificates.map((certificate) => (
            <li
              key={certificate.name}
              className="text-muted-foreground flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
            >
              <a
                href={certificate.href}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClassName}
              >
                {certificate.name}
              </a>
              <span className="text-sm">
                {certificate.issuer}, {certificate.year}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="scroll-mt-20">
        <SectionTitle>{contact.title}</SectionTitle>
        <p className="text-muted-foreground">{contact.body}</p>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <a href={`mailto:${EMAIL}`} className={linkClassName}>
            {EMAIL}
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="me noopener noreferrer"
            className={linkClassName}
          >
            LinkedIn
          </a>
          <a
            href={GITHUB}
            target="_blank"
            rel="me noopener noreferrer"
            className={linkClassName}
          >
            GitHub
          </a>
        </p>
      </section>
    </main>
  );
}
