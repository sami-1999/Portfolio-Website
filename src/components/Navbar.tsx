"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload, faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { links } from "../lib/links";

interface NavbarProps {
  navigation: string[];
}

function navIdFor(item: string) {
  return item.toLowerCase().replace(/\s+/g, "-");
}

export default function Navbar({ navigation }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      if (window.scrollY < 100) {
        setActiveSection("home");
        return;
      }

      const scrollPosition = window.scrollY + 150;
      const ids = navigation.map(navIdFor);

      for (let i = ids.length - 1; i >= 0; i--) {
        const element = document.getElementById(ids[i]);
        if (element && scrollPosition >= element.offsetTop) {
          setActiveSection(ids[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navigation]);

  const scrollToSection = (item: string) => {
    setIsMenuOpen(false);
    const id = navIdFor(item);

    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  };

  return (
    <nav
      role="navigation"
      aria-label="Main navigation"
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-background/90 backdrop-blur-xl border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <button onClick={() => scrollToSection("Home")} className="text-2xl font-extrabold text-white">
            <span className="text-accent">M</span>uhammad<span className="text-accent">S</span>ami
            <span className="text-accent">.</span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {navigation.map((item) => {
              const isActive = activeSection === navIdFor(item);
              return (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "border border-accent/50 bg-accent/10 text-accent"
                      : "text-white/80 hover:text-accent"
                  }`}
                >
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>}
                  {item}.
                </button>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="text-white/70 hover:text-accent transition-colors"
            >
              <FontAwesomeIcon icon={faGithub} className="text-xl" />
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="text-white/70 hover:text-accent transition-colors"
            >
              <FontAwesomeIcon icon={faLinkedin} className="text-xl" />
            </a>
            <a
              href={links.resume}
              download="Muhammad Sami Resume.pdf"
              className="btn-secondary px-4 py-2 text-xs"
              aria-label="Download Resume"
            >
              <FontAwesomeIcon icon={faDownload} className="mr-2" />
              Resume
            </a>
          </div>

          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden p-3 rounded-xl bg-background-alt text-white"
            aria-label="Toggle menu"
          >
            <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col space-y-2">
              {navigation.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`text-left px-4 py-3 rounded-lg text-sm font-semibold ${
                    activeSection === navIdFor(item)
                      ? "border border-accent/50 bg-accent/10 text-accent"
                      : "text-white/80 hover:bg-background-alt"
                  }`}
                >
                  {item}.
                </button>
              ))}
              <div className="flex items-center gap-4 px-4 pt-2">
                <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="text-white/70 hover:text-accent">
                  <FontAwesomeIcon icon={faGithub} className="text-xl" />
                </a>
                <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="text-white/70 hover:text-accent">
                  <FontAwesomeIcon icon={faLinkedin} className="text-xl" />
                </a>
                <a href={links.resume} download="Muhammad Sami Resume.pdf" className="btn-secondary px-4 py-2 text-xs ml-auto">
                  <FontAwesomeIcon icon={faDownload} className="mr-2" />
                  Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
