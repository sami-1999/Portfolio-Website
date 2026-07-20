"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import SectionHeading from "./ui/SectionHeading";
import ProjectCard from "./ProjectCard";
import { Project } from "../types/portfolio";

interface PortfolioProps {
  projects: Project[];
}

export default function Portfolio({ projects }: PortfolioProps) {
  const featured = projects.filter((project) => project.featured);

  return (
    <section id="portfolio" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          topLabel="PORTFOLIO"
          title="Featured Work"
          subtitle="A selection of production systems and tools I've built for clients and employers."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featured.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        <div className="flex justify-center">
          <Link href="/projects" className="btn-primary px-8 py-4">
            View All Projects
            <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
