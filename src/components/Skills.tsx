"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import VerticalLabel from "./ui/VerticalLabel";
import { Skills as SkillsData } from "../types/portfolio";

interface SkillsProps {
  skills: SkillsData;
}

/**
 * Logo with a first-letter fallback kept in React state. Also catches images that
 * failed before hydration (when React's onError never fires).
 */
function SkillLogo({ name, src, className }: { name: string; src: string; className: string }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return <span className="text-lg font-bold text-white">{name.charAt(0)}</span>;
  }

  return (
    // Plain <img>: logos come from many external CDNs that next/image would each need whitelisted.
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={imgRef} src={src} alt={`${name} logo`} className={className} onError={() => setFailed(true)} />
  );
}

const API_TAB = "API Integrations";

export default function Skills({ skills }: SkillsProps) {
  const categories = [...Object.keys(skills.technical), API_TAB];
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const isApiTab = activeCategory === API_TAB;

  return (
    <section id="skills" className="py-20 section-alt">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="flex items-start gap-6">
            <VerticalLabel text="MY SKILL" />
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{skills.heading}</h2>
              <p className="text-slate-400 text-lg leading-relaxed">{skills.intro}</p>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                    activeCategory === category
                      ? "bg-accent/15 border border-accent/40 text-accent"
                      : "bg-background border border-white/10 text-slate-400 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {isApiTab ? (
                <motion.div
                  key={API_TAB}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-2 sm:grid-cols-3 gap-4"
                >
                  {skills.apiIntegrations.map((api) => (
                    <div key={api.name} className="bg-background rounded-xl border border-white/10 p-4">
                      <div className="flex flex-col items-center text-center">
                        <div className="w-10 h-10 mb-2 flex items-center justify-center bg-white/5 rounded-lg border border-white/10">
                          <SkillLogo name={api.name} src={api.logo} className="w-6 h-6 object-contain" />
                        </div>
                        <h4 className="text-xs font-semibold text-white mb-1">{api.name}</h4>
                        <p className="text-[11px] text-slate-500">{api.description}</p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-3 sm:grid-cols-4 gap-4"
                >
                  {(skills.technical[activeCategory] ?? []).map((skill) => (
                    <div
                      key={skill.name}
                      title={skill.name}
                      className="rounded-xl bg-background border border-white/10 p-4 flex flex-col items-center justify-center text-center gap-2 hover:border-accent/40 transition-colors"
                    >
                      <div className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-lg border border-white/10">
                        <SkillLogo name={skill.name} src={skill.logo} className="w-6 h-6 object-contain" />
                      </div>
                      <span className="text-xs font-semibold text-white leading-tight">{skill.name}</span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
