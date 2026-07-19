"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShieldHalved, faListCheck, faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { FiverrIcon, UpworkIcon } from "./icons/BrandIcons";
import VerticalLabel from "./ui/VerticalLabel";
import { HireMe as HireMeData } from "../types/portfolio";
import { links } from "../lib/links";

interface HireMeProps {
  hireMe: HireMeData;
}

const reasonIcons = [faShieldHalved, faListCheck, faCircleCheck];

export default function HireMe({ hireMe }: HireMeProps) {
  return (
    <section id="hire-me" className="py-20 section-alt">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-start gap-6 mb-12 max-w-2xl">
          <VerticalLabel text="HIRE ME" />
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{hireMe.heading}</h2>
            <p className="text-slate-400 text-lg leading-relaxed">{hireMe.subheading}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="card p-8"
          >
            <h3 className="text-xl font-bold text-white mb-6">{hireMe.reasonsHeading}</h3>
            <ul className="space-y-5">
              {hireMe.reasons.map((reason, index) => (
                <li key={index} className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-lg bg-background-alt border border-white/10 flex items-center justify-center flex-shrink-0">
                    <FontAwesomeIcon icon={reasonIcons[index] ?? faCircleCheck} className="text-accent" />
                  </span>
                  <span className="text-slate-300 leading-relaxed pt-2">{reason}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="card p-8 flex flex-col items-center text-center"
          >
            <div className="flex items-center gap-3 mb-4">
              <span
                className="w-12 h-12 rounded-full flex items-center justify-center text-white"
                style={{ backgroundColor: "#1DBF73" }}
              >
                <FiverrIcon className="w-5 h-5" />
              </span>
              <span
                className="w-12 h-12 rounded-full flex items-center justify-center text-white"
                style={{ backgroundColor: "#14A800" }}
              >
                <UpworkIcon className="w-5 h-5" />
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mb-6">{hireMe.ctaHeading}</h3>
            <div className="flex flex-col gap-4 flex-1 justify-center w-full">
              <div>
                <a
                  href={links.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-3 rounded-full py-4 px-6 font-semibold text-white transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: "#1DBF73" }}
                >
                  <FiverrIcon className="w-5 h-5" />
                  {hireMe.fiverr.label}
                </a>
                <p className="text-xs text-slate-400 text-center mt-2">{hireMe.fiverr.note}</p>
              </div>

              <div>
                <a
                  href={links.upwork}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-3 rounded-full py-4 px-6 font-semibold text-white transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: "#14A800" }}
                >
                  <UpworkIcon className="w-5 h-5" />
                  {hireMe.upwork.label}
                </a>
                <p className="text-xs text-slate-400 text-center mt-2">{hireMe.upwork.note}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
