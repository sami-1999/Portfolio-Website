export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  email: string;
  phone: string;
  location: string;
  profileName: string;
  avatar: string;
  whatsappNumber: string;
  resumePath: string;
  github: string;
  githubUsername: string;
  linkedin: string;
  website: string;
  portfolio: string;
  fiverr: string;
  upwork: string;
}

export interface ProfessionalSummary {
  text: string;
  stats: {
    yearsExperience: string;
    projectsCompleted: string;
    apiIntegrations: string;
  };
}

export interface Hero {
  headline: string;
  subheadingName: string;
  subheadingRole: string;
  subheadingTagline: string;
  ctaLabel: string;
  ctaTarget: string;
  availabilityBadge: string;
}

export interface About {
  heading: string;
  paragraphs: string[];
}

export interface Service {
  icon: string;
  title: string;
  description: string;
  popular: boolean;
}

export interface ApiIntegration {
  name: string;
  description: string;
  logo: string;
}

export interface TechnicalSkill {
  name: string;
  logo: string;
}

export interface Skills {
  heading: string;
  intro: string;
  coreExpertise: string[];
  technical: {
    [category: string]: TechnicalSkill[];
  };
  apiIntegrations: ApiIntegration[];
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  location: string;
  type: string;
  achievements: string[];
}

export interface Project {
  title: string;
  description: string;
  screenshot?: string;
  link?: string;
  linkText?: string;
  status: string;
  technologies?: string[];
  featured?: boolean;
}

export interface Testimonial {
  name: string;
  country: string;
  countryFlag: string;
  rating: number;
  review: string;
  verified: boolean;
}

export interface HireMePlatform {
  label: string;
  note: string;
}

export interface HireMe {
  heading: string;
  subheading: string;
  reasonsHeading: string;
  reasons: string[];
  ctaHeading: string;
  fiverr: HireMePlatform;
  upwork: HireMePlatform;
}

export interface Contact {
  formTitle: string;
  formDescription: string;
  messageTitle: string;
  whyHireMeHeading: string;
  whyHireMe: string[];
}

export interface Footer {
  copyright: string;
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  professionalSummary: ProfessionalSummary;
  hero: Hero;
  about: About;
  services: Service[];
  skills: Skills;
  experience: Experience[];
  projects: Project[];
  testimonials: Testimonial[];
  hireMe: HireMe;
  contact: Contact;
  footer: Footer;
  navigation: string[];
}
