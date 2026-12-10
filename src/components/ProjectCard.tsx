"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import Card from "./ui/Card";
import { Project } from "../types/portfolio";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

const statusStyles: Record<string, string> = {
  Live: "bg-accent/15 text-accent border border-accent/30",
  Published: "bg-sky-500/15 text-sky-400 border border-sky-500/30",
  Production: "bg-amber-500/15 text-amber-400 border border-amber-500/30",
  Delivered: "bg-violet-500/15 text-violet-400 border border-violet-500/30",
};

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      viewport={{ once: true }}
      className="min-w-0"
    >
      <Card className="group p-0 overflow-hidden h-full flex flex-col">
        {project.screenshot && (
          <div className="relative w-full h-56 bg-background-alt overflow-hidden">
            <Image
              src={project.screenshot}
              alt={`${project.title} screenshot`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top transition-[object-position] duration-[4000ms] ease-linear group-hover:object-bottom"
              loading="lazy"
            />
          </div>
        )}
        <div className="p-8 flex flex-col flex-1">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 mb-3">
            <h3 className="text-xl font-bold text-white min-w-0">{project.title}</h3>
            <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[project.status] ?? "bg-white/10 text-slate-300"}`}>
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
          {(project.link || project.githubLink) && (
            <div className="flex flex-wrap gap-3">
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
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-5 py-2.5 text-sm self-start"
                >
                  <FontAwesomeIcon icon={faGithub} className="mr-2" />
                  GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
