import portfolioData from "../data/portfolio.json";
import { PortfolioData } from "../types/portfolio";

const data: PortfolioData = portfolioData as PortfolioData;

export const links = {
  github: data.personalInfo.github,
  linkedin: data.personalInfo.linkedin,
  fiverr: data.personalInfo.fiverr,
  upwork: data.personalInfo.upwork,
  resume: data.personalInfo.resumePath,
  resumeFileName: data.personalInfo.resumePath.split("/").pop() ?? "Muhammad_Sami_Resume.pdf",
  whatsapp: `https://wa.me/${data.personalInfo.whatsappNumber}`,
  email: data.personalInfo.email,
  phone: data.personalInfo.phone,
};
