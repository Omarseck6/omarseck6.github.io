export type SocialLink = {
  label: string;
  href: string;
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export type Service = {
  title: string;
  description: string;
  index: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  description: string;
  technologies: string[];
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  longDescription: string;
  technologies: string[];
  accent: string;
  year: string;
  /** Screenshot in `public/`; projects without one get a branded placeholder visual. */
  image?: string;
  liveUrl?: string;
  /** Label of the live link, e.g. for an app store page instead of a website. */
  liveLabel?: string;
  /** Additional public links shown on the case-study page (e.g. a second app store listing). */
  extraLinks?: ProjectLink[];
  /** Extra screenshots shown on the case-study page. `mobile` renders as a row of phone screens. */
  gallery?: ProjectShot[];
  githubUrl?: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectShot = {
  src: string;
  alt: string;
  kind: "desktop" | "mobile";
};

export type CvVersion = {
  code: string;
  label: string;
  language: string;
  href: string;
};
