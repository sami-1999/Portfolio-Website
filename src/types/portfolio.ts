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
  /** Optional status pill shown above the headline. */
  availability?: string;
  headline: string;
  subheadingName: string;
  subheadingRole: string;
  subheadingTagline: string;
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

export interface Education {
  degree: string;
  institution: string;
}

/** Every earned credential carries a public verify link. */
export interface Credential {
  credentialId: string;
  verifyUrl: string;
}

export interface CertificationCourse extends Credential {
  name: string;
  date: string;
}

interface CertificationBase {
  name: string;
  issuer: string;
  /** Optional badge image path, e.g. "/certifications/google-ai-essentials.png". */
  badge?: string;
}

/** An earned certificate with its own credential; may also list its completed courses. */
export interface CompletedCertification extends CertificationBase, Credential {
  date: string;
  courses?: CertificationCourse[];
}

/** A program still in progress: status plus one credential per completed course. */
export interface InProgressCertification extends CertificationBase {
  status: string;
  courses: CertificationCourse[];
}

export type Certification = CompletedCertification | InProgressCertification;

export interface Project {
  title: string;
  description: string;
  screenshot?: string;
  link?: string;
  linkText?: string;
  githubLink?: string;
  status: string;
  technologies?: string[];
  featured?: boolean;
}

export interface HireMe {
  label: string;
  heading: string;
  subheading: string;
  resumeLabel: string;
  emailLabel: string;
  freelanceLabel: string;
  fiverrLabel: string;
  upworkLabel: string;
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
  education: Education[];
  certifications: Certification[];
  projects: Project[];
  hireMe: HireMe;
  contact: Contact;
  footer: Footer;
  navigation: string[];
}
