"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck, faLayerGroup, faPlug } from "@fortawesome/free-solid-svg-icons";
import { Hero as HeroData, ProfessionalSummary } from "../types/portfolio";

interface HeroProps {
  hero: HeroData;
  stats: ProfessionalSummary["stats"];
}

function splitHeadlineForAccent(headline: string) {
  return headline.split(" ").map((word, index) => (
    <span key={index}>
      <span className="text-accent">{word.charAt(0)}</span>
      {word.slice(1)}{" "}
    </span>
  ));
}

const statItems = (stats: ProfessionalSummary["stats"]) => [
  { icon: faCalendarCheck, value: `${stats.yearsExperience}+`, label: "Years Experience" },
  { icon: faLayerGroup, value: stats.projectsCompleted, label: "Projects Delivered" },
  { icon: faPlug, value: stats.apiIntegrations, label: "API Integrations" },
];

export default function Hero({ hero, stats }: HeroProps) {
  return (
    <section id="home" className="relative pt-40 pb-20 overflow-hidden grid-pattern">
      <div className="bg-orb w-[420px] h-[420px] bg-accent/10 -top-32 -left-32"></div>
      <div className="bg-orb w-[380px] h-[380px] bg-white/5 top-20 -right-24"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        {hero.availability && (
          <motion.a
            href="#work-with-me"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-xs md:text-sm font-medium text-slate-200 hover:border-accent/60 transition-colors"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 motion-safe:animate-ping"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent"></span>
            </span>
            {hero.availability}
          </motion.a>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-[1.1]"
        >
          {/* Name + role give crawlers and screen readers the page's real topic; visually the headline is unchanged. */}
          <span className="sr-only">{hero.subheadingName}, {hero.subheadingRole}: </span>
          {splitHeadlineForAccent(hero.headline)}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-16 leading-relaxed"
        >
          <span className="font-semibold text-white">{hero.subheadingName}</span> — {hero.subheadingRole}. {hero.subheadingTagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto"
        >
          {statItems(stats).map((stat) => (
            <div key={stat.label} className="card card-hover p-6">
              <div className="icon-badge w-10 h-10 rounded-xl mx-auto mb-3">
                <FontAwesomeIcon icon={stat.icon} />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-slate-400 text-xs md:text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
