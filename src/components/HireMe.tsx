"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FiverrIcon, UpworkIcon } from "./icons/BrandIcons";
import VerticalLabel from "./ui/VerticalLabel";
import { HireMe as HireMeData } from "../types/portfolio";
import { links } from "../lib/links";

interface HireMeProps {
  hireMe: HireMeData;
}

export default function HireMe({ hireMe }: HireMeProps) {
  return (
    <section id="work-with-me" className="py-20 section-alt">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-start gap-6 mb-12 max-w-2xl">
          <VerticalLabel text={hireMe.label} />
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{hireMe.heading}</h2>
            <p className="text-slate-400 text-lg leading-relaxed">{hireMe.subheading}</p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="card p-8 flex flex-col items-center text-center"
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full">
            <a
              href={links.resume}
              download={links.resumeFileName}
              className="btn-primary px-8 py-4 text-base"
            >
              <FontAwesomeIcon icon={faDownload} className="mr-2" />
              {hireMe.resumeLabel}
            </a>
            <a href={`mailto:${links.email}`} className="btn-secondary px-8 py-4 text-base">
              <FontAwesomeIcon icon={faEnvelope} className="mr-2" />
              {hireMe.emailLabel}
            </a>
          </div>

          <div className="flex items-center justify-center gap-4 mt-6 text-sm text-slate-400">
            <span>{hireMe.freelanceLabel}</span>
            <a
              href={links.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-accent transition-colors"
            >
              <UpworkIcon className="w-4 h-4" />
              {hireMe.upworkLabel}
            </a>
            <a
              href={links.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-accent transition-colors"
            >
              <FiverrIcon className="w-4 h-4" />
              {hireMe.fiverrLabel}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
