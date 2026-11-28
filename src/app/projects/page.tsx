import type { Metadata } from "next";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import portfolioData from "../../data/portfolio.json";
import { PortfolioData } from "../../types/portfolio";
import ProjectCard from "../../components/ProjectCard";
import Footer from "../../components/Footer";
import WhatsAppButton from "../../components/WhatsAppButton";

const data: PortfolioData = portfolioData as PortfolioData;

export const metadata: Metadata = {
  title: "All Projects",
  description: "Full list of projects built by Muhammad Sami — AI integrations (MCP, voice agents), Laravel APIs, CRM/ERP systems, e-commerce platforms, and more.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <Link href="/" className="text-xl font-extrabold text-white">
            <span className="text-accent">M</span>uhammad<span className="text-accent">S</span>ami
            <span className="text-accent">.</span>
          </Link>
          <Link href="/#portfolio" className="btn-secondary px-4 py-2 text-xs">
            <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-12 max-w-2xl">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">All Projects</h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            Every project I&apos;ve shipped — from AI integrations and open-source packages to full CRM/ERP systems,
            e-commerce platforms, and client websites.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </main>

      <Footer copyright={data.footer.copyright} />
      <WhatsAppButton />
    </div>
  );
}
