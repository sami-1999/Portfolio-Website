"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import Card from "./ui/Card";
import SectionHeading from "./ui/SectionHeading";
import { Project } from "../types/portfolio";
import { links } from "../lib/links";

interface PortfolioProps {
  projects: Project[];
}

const statusStyles: Record<string, string> = {
  Live: "bg-accent/15 text-accent border border-accent/30",
  Published: "bg-sky-500/15 text-sky-400 border border-sky-500/30",
  Production: "bg-amber-500/15 text-amber-400 border border-amber-500/30",
};

export default function Portfolio({ projects }: PortfolioProps) {
  return (
    <section id="portfolio" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          topLabel="PORTFOLIO"
          title="Featured Work"
          subtitle="A selection of production systems and tools I've built for clients and employers."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
            >
              <Card className="p-0 overflow-hidden h-full flex flex-col">
                {project.screenshot && (
                  <div className="relative w-full h-48 bg-background-alt">
                    <Image
                      src={project.screenshot}
                      alt={`${project.title} screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-white">{project.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[project.status] ?? "bg-white/10 text-slate-300"}`}>
                      {project.status}
                    </span>
                  </div>
                  <p className="text-slate-400 leading-relaxed mb-5 flex-1">{project.description}</p>
                  {project.technologies && (
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="text-xs font-medium bg-white/5 text-slate-300 px-3 py-1 rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary px-5 py-2.5 text-sm self-start"
                    >
                      {project.linkText}
                      <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="ml-2" />
                    </a>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn-primary px-8 py-4">
            <FontAwesomeIcon icon={faGithub} className="mr-2" />
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
}
