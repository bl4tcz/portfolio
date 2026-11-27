interface ILinkItem {
  name: string;
  description: string;
  href: string;
  linkLabel: string;
}

export interface IDictionary {
  siteDescription: string;
  nav: {
    experience: string;
    projects: string;
    contact: string;
    switchLanguage: string;
    cv: string;
    home: string;
  };
  hero: {
    role: string;
    summary: string;
    intro: string;
    location: string;
    downloadCv: string;
    cvHref: string;
    downloadDocx: string;
    docxHref: string;
  };
  experience: {
    title: string;
    role: string;
    company: string;
    period: string;
    highlights: string[];
    stack: string;
  };
  projects: {
    title: string;
    featured: ILinkItem & { note: string };
    openSourceTitle: string;
    openSource: ILinkItem[];
  };
  security: {
    title: string;
    body: string;
  };
  certificates: {
    title: string;
  };
  contact: {
    title: string;
    body: string;
  };
}
