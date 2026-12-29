import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { FiverrIcon, UpworkIcon } from "./icons/BrandIcons";
import { links } from "../lib/links";

interface FooterProps {
  copyright: string;
}

export default function Footer({ copyright }: FooterProps) {
  return (
    <footer className="bg-background-alt border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="text-xl font-extrabold text-white">
          <span className="text-accent">M</span>uhammad<span className="text-accent">S</span>ami
          <span className="text-accent">.</span>
        </div>

        <p className="text-white/70 text-sm order-3 md:order-none">
          {copyright}
          {" · "}
          <Link href="/privacy" className="hover:text-white underline underline-offset-2">
            Privacy
          </Link>
        </p>

        <div className="flex items-center gap-4">
          <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <FontAwesomeIcon icon={faGithub} />
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
          <a href={links.fiverr} target="_blank" rel="noopener noreferrer" aria-label="Fiverr" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <FiverrIcon className="w-4 h-4" />
          </a>
          <a href={links.upwork} target="_blank" rel="noopener noreferrer" aria-label="Upwork" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <UpworkIcon className="w-4 h-4" />
          </a>
          <a
            href="#home"
            aria-label="Scroll to top"
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <FontAwesomeIcon icon={faArrowUp} />
          </a>
        </div>
      </div>
    </footer>
  );
}
