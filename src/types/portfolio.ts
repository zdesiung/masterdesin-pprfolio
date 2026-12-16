export interface NavLinkItem {
  label: string;
  href: string;
  id: string;
}

export interface SocialLinkItem {
  name: string;
  href: string;
  icon: "facebook" | "instagram" | "twitter";
  ariaLabel: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface EducationItem {
  year: string;
  title: string;
  institution: string;
}

export interface SkillBarItem {
  name: string;
  percentage: number;
}

export interface AwardItem {
  year: string;
  title: string;
  organization: string;
}

export interface ExperienceItem {
  role: string;
  employmentType: string;
  period: string;
  company: string;
  description: string;
}

export type ServiceIconKey =
  | "ui-ux"
  | "branding"
  | "web-dev"
  | "content";

export interface ServiceItem {
  id: string;
  title: string;
  modalTitle: string;
  icon: ServiceIconKey;
  question: string;
  description: string;
  highlights: string[];
}

export type PortfolioCategory =
  | "All"
  | "Web Design"
  | "UI/UX"
  | "Branding"
  | "Development"
  | "Content";

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  subtitle: string;
  image: string;
  imageAlt: string;
  description: string;
  tags: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
}

export interface ContactInfoItem {
  id: "phone" | "email" | "address";
  title: string;
  value: string;
  href?: string;
}
