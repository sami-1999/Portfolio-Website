"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { links } from "../lib/links";

export default function WhatsAppButton() {
  return (
    <a
      href={links.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 z-50 group hover:scale-110"
      aria-label="Contact via WhatsApp"
    >
      <FontAwesomeIcon icon={faWhatsapp} className="text-2xl" />
      <span className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-background-alt border border-white/10 text-white px-3 py-2 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
        Chat on WhatsApp
      </span>
    </a>
  );
}
