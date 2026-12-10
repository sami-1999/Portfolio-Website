import portfolioData from "../data/portfolio.json";
import { PortfolioData } from "../types/portfolio";

const data: PortfolioData = portfolioData as PortfolioData;

/** Canonical production origin, shared by metadata, robots, sitemap and structured data. */
export const SITE_URL = "https://muhammadsamidev.vercel.app";

export const SITE_NAME = data.personalInfo.profileName;
export const SITE_TITLE = `${SITE_NAME} | ${data.personalInfo.title}`;
export const SITE_DESCRIPTION =
  "AI Software Engineer building production systems with Laravel and Next.js, with MCP servers, RAG, voice agents and LLM automation built in.";
