import type {
  AwardItem,
  ContactInfoItem,
  EducationItem,
  ExperienceItem,
  MetricItem,
  NavLinkItem,
  PortfolioCategory,
  PortfolioProject,
  ServiceItem,
  SkillBarItem,
  SocialLinkItem,
  TestimonialItem,
} from "@/types/portfolio";

export const SITE_CONFIG = {
  brandName: "Master Desing",
  subBrandName: "ZR DESING",
  roleTitle: "Front-end Developer",
  whatsappUrl: "https://walink.co/a180ed",
  email: "salcedozdesing@gmail.com",
  formSubmitEndpoint: "https://formsubmit.co/ajax/salcedozdesing@gmail.com",
  heroVideo: "/videos/video2.mp4",
  heroImage: "/images/developer-pic-3.png",
  aboutVideo: "/videos/espe.mp4",
  youtubeEmbedId: "-I82boRmO4w",
  copyrightYear: 2026,
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "services", label: "Services", href: "#services" },
  { id: "portfolio", label: "Portfolio", href: "#portfolio" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const HERO_SOCIAL_LINKS: SocialLinkItem[] = [
  {
    name: "Facebook",
    href: "https://web.facebook.com/zrogelio",
    icon: "facebook",
    ariaLabel: "Visitar perfil de Facebook de Master Desing",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/wzmaster/",
    icon: "instagram",
    ariaLabel: "Visitar perfil de Instagram de Master Desing",
  },
  {
    name: "Twitter",
    href: "https://twitter.com/",
    icon: "twitter",
    ariaLabel: "Visitar perfil de X / Twitter de Master Desing",
  },
];

export const FOOTER_SOCIAL_LINKS: SocialLinkItem[] = [
  {
    name: "Facebook",
    href: "https://web.facebook.com/zrogelio",
    icon: "facebook",
    ariaLabel: "Facebook de Master Desing",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/wzmaster/",
    icon: "instagram",
    ariaLabel: "Instagram de Master Desing",
  },
  {
    name: "Twitter",
    href: "https://twitter.com/",
    icon: "twitter",
    ariaLabel: "X / Twitter de Master Desing",
  },
];

export const ABOUT_METRICS: MetricItem[] = [
  { value: "5+", label: "Years of Experience" },
  { value: "3", label: "Happy Customers" },
  { value: "5+", label: "Success Projects" },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    year: "2020 - 2021",
    title: "Ph.D in Horribleness",
    institution: "Harvard University, Cambridge, MA",
  },
  {
    year: "2018 - 2019",
    title: "Computer Science",
    institution: "Imperialize Technical Institute",
  },
  {
    year: "2016 - 2018",
    title: "Graphic Designer",
    institution: "Web Graphy, Los Angeles, CA",
  },
];

export const SKILLS_LIST: SkillBarItem[] = [
  { name: "HTML", percentage: 95 },
  { name: "CSS", percentage: 85 },
  { name: "JavaScript", percentage: 80 },
  { name: "jQuery", percentage: 80 },
  { name: "PHP", percentage: 75 },
];

export const AWARDS_LIST: AwardItem[] = [
  {
    year: "2021",
    title: "Best Developer",
    organization: "University Of Melbourne, NA",
  },
  {
    year: "2020",
    title: "Best Writer",
    organization: "Online Typodev Solution Ltd.",
  },
  {
    year: "2019",
    title: "Freelancer",
    organization: "Fiverr & Upwork Level 2 Top Rated",
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    role: "Sr. Graphic Designer",
    employmentType: "Part Time | Office",
    period: "2020 - 2021",
    company: "Avada Theme.",
    description:
      "I design and develop services for customers of all sizes, specializing in creating stylish, modern websites.",
  },
  {
    role: "Cr. Web Developer",
    employmentType: "Full Time | InHouse",
    period: "2019 - 2020",
    company: "ib-themes ltd.",
    description:
      "I design and develop services for customers of all sizes, specializing in creating stylish, modern websites.",
  },
  {
    role: "Jr. Web Developer",
    employmentType: "Full Time | Remote",
    period: "2018 - 2019",
    company: "Creative Gigs.",
    description:
      "I design and develop services for customers of all sizes, specializing in creating stylish, modern websites.",
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "ui-ux-consultancy",
    title: "UI/UX Consultancy",
    modalTitle: "UI/UX Consultancy",
    icon: "ui-ux",
    question: "What is UX consulting?",
    description:
      "UX consulting helps companies improve their product's overall usability and optimize expenses by implementing the right UX processes, methods, and tools.",
    highlights: [
      "Establish the right UX processes",
      "Create exceptional user experiences",
      "Discover new business opportunities",
      "Save resources",
    ],
  },
  {
    id: "branding-design",
    title: "Branding Design",
    modalTitle: "Branding & Design",
    icon: "branding",
    question: "What is Brand & Design?",
    description:
      "Brand Design is one of the crucial marketing practices of creating the name, logo, visual language, and symbolic elements related to the brand to build a distinctive identity and product differentiation.",
    highlights: [
      "Logo Design",
      "Banner Design",
      "Visual Identity Packages",
      "Business Cards & Business Systems",
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    modalTitle: "Web Development",
    icon: "web-dev",
    question: "What is Web Development?",
    description:
      "Web development services are used to design, build, support, and evolve high-performing websites, online stores, and web-based software.",
    highlights: [
      "Web application development",
      "Testing",
      "Maintenance",
    ],
  },
  {
    id: "content-writing",
    title: "Content Writing",
    modalTitle: "Content Writing",
    icon: "content",
    question: "What is Content Writing?",
    description:
      "Content writing is the process of planning, writing, and editing persuasive web content for digital marketing, brand storytelling, and conversion.",
    highlights: [
      "Web content writing",
      "Blog writing for websites",
      "Social media content",
    ],
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Web Design",
  "UI/UX",
  "Branding",
  "Development",
  "Content",
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "web-design-showcase",
    title: "Web Design",
    category: "Web Design",
    subtitle: "YouTube & Digital Showcase",
    image: "/images/port-img1.jpg",
    imageAlt: "Proyecto de diseño web moderno por Master Desing",
    description:
      "Diseño de arquitectura visual, landing pages orientadas a conversión y experiencia responsive multipantalla para marcas digitales.",
    tags: ["Responsive Web", "Landing Page", "Visual System"],
  },
  {
    id: "ui-ux-design-system",
    title: "UI/UX Design",
    category: "UI/UX",
    subtitle: "YouTube & Product Design",
    image: "/images/port-img2.jpg",
    imageAlt: "Proyecto de diseño UI/UX e interfaces interactivas",
    description:
      "Prototipado de flujos de usuario, diseño de interfaces de alta fidelidad y optimización de usabilidad para productos web.",
    tags: ["User Flows", "Wireframing", "Design System"],
  },
  {
    id: "branding-design-identity",
    title: "Branding Design",
    category: "Branding",
    subtitle: "YouTube & Brand Identity",
    image: "/images/port-img3.jpg",
    imageAlt: "Proyecto de identidad de marca y branding digital",
    description:
      "Construcción integral de identidad visual, lineamientos gráficos, paleta cromática y piezas digitales coherentes.",
    tags: ["Brand Identity", "Visual Guidelines", "Social Kit"],
  },
  {
    id: "web-development-store",
    title: "Web Development",
    category: "Development",
    subtitle: "YouTube & E-Commerce",
    image: "/images/port-img4.jpg",
    imageAlt: "Proyecto de desarrollo web front-end y tienda online",
    description:
      "Desarrollo front-end moderno, tiendas online rápidas, arquitectura limpia y optimización SEO/Core Web Vitals.",
    tags: ["Next.js", "TypeScript", "E-Commerce"],
  },
  {
    id: "content-writing-strategy",
    title: "Content Writing",
    category: "Content",
    subtitle: "YouTube & Editorial Strategy",
    image: "/images/port-img5.jpg",
    imageAlt: "Proyecto de estrategia de contenidos digitales",
    description:
      "Planificación editorial, copywriting orientado a producto digital y contenidos de alto impacto para web y redes sociales.",
    tags: ["Copywriting", "SEO Content", "Brand Voice"],
  },
  {
    id: "interface-design-app",
    title: "Interface Design",
    category: "UI/UX",
    subtitle: "YouTube & Interactive UI",
    image: "/images/port-img6.jpg",
    imageAlt: "Proyecto de diseño de interfaz digital avanzada",
    description:
      "Sistemas de componentes interactivos, microinteracciones fluidas y jerarquía visual enfocada en retención y claridad.",
    tags: ["Interactive UI", "Micro-interactions", "Accessibility"],
  },
];

export const TESTIMONIALS_LIST: TestimonialItem[] = [
  {
    id: "aria-collins",
    name: "Aria Collins",
    role: "Marketing Manager",
    quote:
      "Hi, I'm Aria Collins and I am a designer & developer who dreams of making the world a better place through digital products. I am also very active with international clients.",
    image: "/images/client1.jpg",
  },
  {
    id: "cillian-metcalfe",
    name: "Cillian Metcalfe",
    role: "Graphic Designer",
    quote:
      "This is outstanding work. Everything I needed to do has been done by the makers. I really like this experience and more importantly my clients are blown away by it.",
    image: "/images/client2.jpg",
  },
  {
    id: "kianna-baird",
    name: "Kianna Baird",
    role: "App Developer",
    quote:
      "These people really know what they are doing! Great customer support availability and superb kindness. I am very happy with the collaboration and results!",
    image: "/images/client3.jpg",
  },
];

export const CONTACT_INFO: ContactInfoItem[] = [
  {
    id: "phone",
    title: "Phone",
    value: "955 871 452",
    href: "tel:+51955871452",
  },
  {
    id: "email",
    title: "Email Address",
    value: "salcedozdesing@gmail.com",
    href: "mailto:salcedozdesing@gmail.com",
  },
  {
    id: "address",
    title: "Official Address",
    value: "Ignacio Cossio 1357. Lima - La Victoria",
  },
];
