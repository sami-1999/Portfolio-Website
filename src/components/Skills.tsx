"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import VerticalLabel from "./ui/VerticalLabel";
import { Skills as SkillsData } from "../types/portfolio";

interface SkillsProps {
  skills: SkillsData;
}

function handleLogoError(name: string) {
  return (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    target.style.display = "none";
    const parent = target.parentElement;
    if (parent) {
      parent.innerHTML = `<span class="text-lg font-bold text-white">${name.charAt(0)}</span>`;
    }
  };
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
                          <img
                            src={api.logo}
                            alt={`${api.name} logo`}
                            className="w-6 h-6 object-contain"
                            onError={handleLogoError(api.name)}
                          />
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
                  className="grid grid-cols-4 sm:grid-cols-5 gap-4"
                >
                  {skills.technical[activeCategory].map((skill) => (
                    <div
                      key={skill.name}
                      title={skill.name}
                      className="aspect-square rounded-xl bg-background border border-white/10 flex items-center justify-center hover:border-accent/40 transition-colors"
                    >
                      <img
                        src={skill.logo}
                        alt={`${skill.name} logo`}
                        className="w-8 h-8 object-contain"
                        onError={handleLogoError(skill.name)}
                      />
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
