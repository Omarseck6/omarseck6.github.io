import type {
  CvVersion,
  Experience,
  Project,
  Service,
  SkillGroup,
  SocialLink,
} from "@/types/portfolio";

export const portfolio = {
  name: "Omar Seck",
  shortName: "OS",
  role: "Full-Stack Software Engineer",
  eyebrow: "Available for select projects · 2026",
  bio: "I build web & mobile platforms, APIs and application architecture — turning business needs into reliable, scalable products, from first idea to production.",
  location: "Dakar, Senegal",
  email: "omarseck.dev@gmail.com",
  phone: "+221 76 814 80 84",
  // Public Formspree endpoint (not a secret); NEXT_PUBLIC_CONTACT_FORM_ENDPOINT overrides it.
  contactFormEndpoint: "https://formspree.io/f/xdeajwjw",
  cv: [
    { code: "FR", label: "Français", language: "fr", href: "/cv/omar-seck-cv-fr.pdf" },
    { code: "EN", label: "English", language: "en", href: "/cv/omar-seck-cv-en.pdf" },
  ] satisfies CvVersion[],
  yearsExperience: 4,
  education: {
    degree: "professional Bachelor's degree in Software Engineering",
    school: "Institut Supérieur d'Informatique (ISI), Dakar",
  },
  languages: [
    { name: "French", level: "C1" },
    { name: "English", level: "B2" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/Omarseck6" },
    { label: "LinkedIn", href: "https://linkedin.com/in/omarseck" },
  ] satisfies SocialLink[],
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend & Mobile",
    skills: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Angular",
      "Vue.js",
      "React Native",
      "Expo",
      "Flutter",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Backend & API",
    skills: ["Node.js", "NestJS", "Express", "Java", "Spring Boot", "Quarkus", "Python", "PHP", "REST APIs"],
  },
  {
    title: "Data",
    skills: ["PostgreSQL", "Supabase", "MySQL", "MongoDB", "Firebase"],
  },
  {
    title: "DevOps & Cloud",
    skills: [
      "Linux",
      "Nginx",
      "PM2",
      "Docker",
      "Kubernetes",
      "OpenShift",
      "Ansible",
      "Jenkins",
      "GitLab CI",
      "GitHub Actions",
      "EAS",
      "AWS",
      "Git",
    ],
  },
  {
    title: "Testing & Observability",
    skills: ["JUnit", "Jest", "Vitest", "Cypress", "Selenium", "Prometheus", "Grafana", "Sentry"],
  },
];

export const services: Service[] = [
  {
    index: "01",
    title: "Web & Mobile Platforms",
    description:
      "Responsive web apps and React Native mobile apps built on reusable components, consistent UI and user journeys designed with accessibility in mind.",
  },
  {
    index: "02",
    title: "APIs & Application Architecture",
    description:
      "End-to-end features, REST APIs and a clean mobile/backend separation — with Node.js, NestJS or Spring Boot, solid data models and third-party integrations.",
  },
  {
    index: "03",
    title: "Delivery & Operations",
    description:
      "CI/CD pipelines, Linux/VPS deployments and observability with Prometheus, Grafana and Sentry — so products ship reliably and recover fast.",
  },
];

export const experiences: Experience[] = [
  {
    company: "Exigences Groupe",
    role: "Software & AI Engineer",
    period: "Jun 2026 — Oct 2026",
    description:
      "Designed and built ExiJob, a pan-African recruitment platform, from requirements analysis to production. Delivered the full-stack features, APIs and business logic behind candidates, recruiters, job offers and hiring workflows, integrated generative-AI / LLM features, and set up an observability stack (Prometheus, Grafana, ELK, Sentry) with SLO alerting that cut mean time to recovery from ~3.5 hours to under 25 minutes.",
    technologies: ["Angular", "TypeScript", "Python", "PostgreSQL", "OpenAI", "AWS", "Prometheus", "Grafana", "Sentry"],
  },
  {
    company: "Bokk Dem SARL",
    role: "Lead Mobile & Backend Developer",
    period: "Nov 2025 — Mar 2026",
    description:
      "Designed, built and shipped a mobility & delivery platform — Customer app, Driver app and backend API. React Native / Expo apps and NestJS services on PostgreSQL / Supabase with real-time data, Google Maps geolocation, FCM notifications, SMS OTP and payment integration; API deployed on a Linux VPS (Nginx, PM2) with GitHub Actions and EAS release pipelines.",
    technologies: ["React Native", "Expo", "NestJS", "PostgreSQL", "Supabase", "Firebase", "GitHub Actions", "EAS"],
  },
  {
    company: "Fathala-IT",
    role: "Software Engineer",
    period: "Jan 2025 — Sep 2025",
    description:
      "Built full-stack features for a B2B SaaS product with React, Vue.js, Java, Node.js and PostgreSQL, shipping 8 major features in the first month. Introduced sprint-health indicators and retrospective actions that improved on-time delivery by 30%, and optimized front/back data flows and service responsiveness.",
    technologies: ["React", "Vue.js", "Java", "Node.js", "PostgreSQL", "Scrum"],
  },
  {
    company: "Elite Dental Laboratory",
    role: "Full-Stack Developer",
    period: "May 2022 — Jan 2025",
    description:
      "Designed, built and maintained websites, logistics and e-commerce platforms, services and APIs tailored to client needs. Customized backend features alongside designers and front-end developers, handled performance optimization and production troubleshooting, and trained clients and team members on the company's platforms.",
    technologies: ["WordPress", "PHP", "MySQL", "JavaScript", "REST APIs"],
  },
];

export const projects: Project[] = [
  {
    slug: "bokk-dem",
    name: "Bokk Dem",
    category: "Mobility & Delivery Platform",
    description:
      "Moto-taxi and parcel-delivery platform for Dakar: a Customer app, a Driver app and a backend API, both apps live on Google Play.",
    longDescription:
      "Bokk Dem is a mobility and delivery platform built as an MVP with three products: a Customer app (book a moto-taxi or an express delivery, see the fare before leaving, follow the driver live, pay cash or with Wave), a Driver app (accept rides with a swipe, turn-by-turn navigation, net earnings and ride history) and a backend API. It covers mapping and real-time geolocation with Google Maps, push notifications with Firebase Cloud Messaging, SMS OTP verification and a payment journey. The apps are built with React Native / Expo, the API with NestJS on PostgreSQL / Supabase, deployed on a Linux VPS behind Nginx and PM2, with mobile releases automated through GitHub Actions and EAS. Both apps are live on Google Play.",
    technologies: ["React Native", "Expo", "NestJS", "PostgreSQL", "Supabase", "Firebase / FCM", "Google Maps", "GitHub Actions", "EAS"],
    accent: "#1F8A5B",
    year: "2026",
    image: "/images/bokk-dem.webp",
    liveUrl: "https://play.google.com/store/apps/details?id=com.bokkdem.customer",
    liveLabel: "Customer app on Google Play",
    extraLinks: [
      { label: "Driver app on Google Play", href: "https://play.google.com/store/apps/details?id=com.bokkdem.driver" },
    ],
    gallery: [
      { src: "/images/bokk-dem-screen-1.webp", alt: "Customer app – booking a nearby moto-taxi", kind: "mobile" },
      { src: "/images/bokk-dem-screen-2.webp", alt: "Customer app – fare estimate before the ride", kind: "mobile" },
      { src: "/images/bokk-dem-screen-3.webp", alt: "Customer app – live ride tracking", kind: "mobile" },
      { src: "/images/bokk-dem-screen-4.webp", alt: "Customer app – cash or Wave payment", kind: "mobile" },
      { src: "/images/bokk-dem-screen-5.webp", alt: "Customer app – express parcel delivery", kind: "mobile" },
      { src: "/images/bokk-dem-screen-6.webp", alt: "Driver app – accepting a new ride", kind: "mobile" },
      { src: "/images/bokk-dem-screen-7.webp", alt: "Driver app – pickup and start of the ride", kind: "mobile" },
      { src: "/images/bokk-dem-screen-8.webp", alt: "Driver app – earnings and ride history", kind: "mobile" },
    ],
  },
  {
    slug: "exijob",
    name: "ExiJob",
    category: "Pan-African Job Board",
    description:
      "Recruitment platform with job search and offer management, designed for the African job market.",
    longDescription:
      "ExiJob is a pan-African recruitment platform connecting candidates and recruiters. I designed and developed it from requirements analysis to production: job search and offer management, candidate and recruiter spaces, applications and hiring workflows, plus generative-AI / LLM features that improve the user experience and automate business tasks. An observability stack (Prometheus, Grafana, ELK, Sentry) with SLO alerting brought mean time to recovery from ~3.5 hours to under 25 minutes.",
    technologies: ["Angular", "TypeScript", "Python", "PostgreSQL", "OpenAI", "AWS", "Prometheus", "Grafana", "Sentry"],
    accent: "#2D4AC9",
    year: "2026",
    image: "/images/exijob.webp",
    liveUrl: "https://exijob.com",
  },
  {
    slug: "exigences-groupe",
    name: "Exigences Groupe",
    category: "Corporate Website & Careers",
    description:
      "Corporate platform of a Dakar · Paris consulting group presenting its four divisions — IT, recruitment, production and training — with a careers space.",
    longDescription:
      "Exigences Groupe is a French multi-service firm established in Senegal that supports companies and institutions with digital transformation, recruitment, communication and training. I built its corporate platform on a custom WordPress theme: a single entry point for the four divisions (ExiTech, ExiJob, ExiProd, ExiSchool), case studies, the team, news, and a careers space powered by WP Job Manager with job listings, online applications, résumés and job alerts. The site is tuned for SEO, fast loading and lead generation through contact forms and project calls-to-action.",
    technologies: ["WordPress", "PHP", "Custom theme", "Elementor", "WP Job Manager", "JavaScript", "AIOSEO"],
    accent: "#D4A72C",
    year: "2026",
    image: "/images/exigences-groupe.webp",
    liveUrl: "https://exigencesgroupe.com/",
  },
  {
    slug: "magic-land",
    name: "Magic Land",
    category: "Leisure & Hospitality Website",
    description:
      "Website for Dakar's amusement park on the Corniche: attractions, events, hotel and restaurant, pricing and visit planning.",
    longDescription:
      "Magic Land has welcomed families on Dakar's Corniche Ouest since 2004 — amusement park, pool, hotel, cinema and event venues in one place. I designed and developed its website on a custom WordPress theme with a bold, playful identity: a “Je viens pour…” visit planner that adapts the content to the visitor's intent (a day at the park, an event, a stay or a meal), the four universes of the complex, attractions, events and reception rooms, hotel & restaurant, pricing, a video tour and practical information, with click-to-call and directions built in.",
    technologies: ["WordPress", "PHP", "Custom theme", "JavaScript", "CSS", "Responsive UI"],
    accent: "#F2B01E",
    year: "2026",
    image: "/images/magic-land.webp",
    liveUrl: "https://magiclandsen.com/",
    gallery: [{ src: "/images/magic-land-2.webp", alt: "Magic Land – video tour and programme", kind: "desktop" }],
  },
  {
    slug: "cheikh-baye-hady-niass",
    name: "Cheikh Baye Hady Niass",
    category: "Official Platform",
    description:
      "Official platform of a Senegalese religious leader: biography, actions, agenda, media library, Dahira membership and donations.",
    longDescription:
      "The official digital platform of Cheikh Baye Hady Niass, grandson of Baye Niass, serving the Fayda Tidiane community in Senegal and abroad. Built on a custom WordPress theme with a distinctive identity inspired by traditional patterns, it brings together his biography, social and educational actions (including the Nujum Al-Huda Islamic complex), an agenda, news and a YouTube-powered media library. It also handles community journeys: a multi-step Dahira membership form, audience requests and donations through Wave and Orange Money, with French and Arabic content.",
    technologies: ["WordPress", "PHP", "Custom theme", "JavaScript", "YouTube API", "Wave / Orange Money"],
    accent: "#C0262D",
    year: "2026",
    image: "/images/cheikh-baye-hady-niass.webp",
    liveUrl: "https://cheikhbayehadyniass.com/",
    gallery: [{ src: "/images/cheikh-baye-hady-niass-2.webp", alt: "Cheikh Baye Hady Niass – welcome and mission sections", kind: "desktop" }],
  },
  {
    slug: "and-defar-nioro",
    name: "And Defar Nioro",
    category: "Civic Movement Website",
    description:
      "Website for ADN, a citizen movement for the development of the commune of Nioro: vision, priorities, village representatives and participation.",
    longDescription:
      "ADN – And Defar Nioro (Alliance for the Development of the Commune of Nioro) is a political and citizen movement bringing together residents, youth, women, economic actors and the diaspora around the development of Nioro and the Niombato. I built its website with WordPress and Elementor on a custom child theme: the movement and its founder, six development priorities (education, jobs, agriculture, health, infrastructure, governance), a representative in every village, video interviews, a gallery and news, plus participation and contribution forms powered by Fluent Forms.",
    technologies: ["WordPress", "PHP", "Elementor", "Custom child theme", "Fluent Forms", "JavaScript"],
    accent: "#1E6B3A",
    year: "2026",
    image: "/images/andefar-nioro.webp",
    liveUrl: "https://andefarnioro.org/",
    gallery: [{ src: "/images/andefar-nioro-2.webp", alt: "And Defar Nioro – call to action and video interview", kind: "desktop" }],
  },
  {
    slug: "yobbal",
    name: "Yobbal",
    category: "Parcel Tracking Platform",
    description:
      "Full-stack logistics platform to send, receive and track parcels, with an administration area.",
    longDescription:
      "Yobbal is a digital logistics solution for local delivery operations. The platform handles shipment creation and tracking, parcel statuses (Pending, In Transit, Delivered), a customer consultation journey and an administration area, all powered by a REST API. It is built with React / Next.js on the web, React Native on mobile, and Node.js / Express and PHP services on MySQL, deployed on Vercel.",
    technologies: ["React", "Next.js", "React Native", "Node.js", "Express", "PHP", "MySQL", "Vercel"],
    accent: "#B8791B",
    year: "2025",
    image: "/images/yobbal-1.webp",
    liveUrl: "https://www.yobbal.sn/",
  },
  {
    slug: "elite-dental",
    name: "Elite Dental",
    category: "Website & Optimization",
    description:
      "Professional website for a dental laboratory, with a custom theme and a structured product and service catalog.",
    longDescription:
      "A fully customized WordPress theme with a structured product and service catalog for a dental laboratory. The project covers responsive UX/UI, SEO, security hardening and performance work focused on Core Web Vitals — giving the company a fast, professional platform to showcase its products and services.",
    technologies: ["WordPress", "PHP", "MySQL", "JavaScript", "Figma"],
    accent: "#B11226",
    year: "2023",
    image: "/images/elite-dental.webp",
    liveUrl: "https://elitedental.fr/",
  },
];
