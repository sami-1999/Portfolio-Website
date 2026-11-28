"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload, faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { links } from "../lib/links";
import { scrollToSection, sectionIdFor } from "../lib/scroll";

interface NavbarProps {
  navigation: string[];
}

export default function Navbar({ navigation }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Section to scroll to once the mobile menu has finished closing. Scrolling while
  // its height animation runs gets undone, because framer-motion restores the
  // scroll position it captured when measuring the "auto" height.
  const pendingSectionRef = useRef<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      if (window.scrollY < 100) {
        setActiveSection("home");
        return;
      }

      const scrollPosition = window.scrollY + 150;
      const ids = navigation.map(sectionIdFor);

      for (let i = ids.length - 1; i >= 0; i--) {
        const element = document.getElementById(ids[i]);
        if (element && scrollPosition >= element.offsetTop) {
          setActiveSection(ids[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navigation]);

  const handleNavClick = (item: string) => {
    const id = sectionIdFor(item);
    if (isMenuOpen) {
      pendingSectionRef.current = id;
      setIsMenuOpen(false);
    } else {
      scrollToSection(id);
    }
  };

  const handleMenuExitComplete = () => {
    if (pendingSectionRef.current) {
      scrollToSection(pendingSectionRef.current);
      pendingSectionRef.current = null;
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
          <button onClick={() => handleNavClick("Home")} className="text-2xl font-extrabold text-white">
            <span className="text-accent">M</span>uhammad<span className="text-accent">S</span>ami
            <span className="text-accent">.</span>
          </button>

          <div className="hidden xl:flex items-center gap-1">
            {navigation.map((item) => {
              const isActive = activeSection === sectionIdFor(item);
              return (
                <button
                  key={item}
                  onClick={() => handleNavClick(item)}
                  className={`relative flex items-center gap-2 px-3 2xl:px-4 py-2 rounded-md text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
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

          <div className="hidden xl:flex items-center gap-4">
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
              download={links.resumeFileName}
              className="btn-secondary px-4 py-2 text-xs"
              aria-label="Download Resume"
            >
              <FontAwesomeIcon icon={faDownload} className="mr-2" />
              Resume
            </a>
          </div>

          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="xl:hidden p-3 rounded-xl bg-background-alt text-white"
            aria-label="Toggle menu"
          >
            <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} />
          </button>
        </div>
      </div>

      <AnimatePresence onExitComplete={handleMenuExitComplete}>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-background border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col space-y-2">
              {navigation.map((item) => (
                <button
                  key={item}
                  onClick={() => handleNavClick(item)}
                  className={`text-left px-4 py-3 rounded-lg text-sm font-semibold ${
                    activeSection === sectionIdFor(item)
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
                <a href={links.resume} download={links.resumeFileName} className="btn-secondary px-4 py-2 text-xs ml-auto">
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
