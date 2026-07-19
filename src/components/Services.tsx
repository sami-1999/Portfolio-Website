"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCode,
  faPlug,
  faSitemap,
  faCartShopping,
  faRobot,
  faDatabase,
  faArrowRight,
  IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import SectionHeading from "./ui/SectionHeading";
import Card from "./ui/Card";
import { Service } from "../types/portfolio";

interface ServicesProps {
  services: Service[];
}

const iconMap: Record<string, IconDefinition> = {
  code: faCode,
  plug: faPlug,
  sitemap: faSitemap,
  "cart-shopping": faCartShopping,
  robot: faRobot,
  database: faDatabase,
};

export default function Services({ services }: ServicesProps) {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-20 section-alt">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          kicker="SERVICES"
          title="What I Offer"
          subtitle="Professional solutions tailored to business needs, from architecture to deployment."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
            >
              <Card className={`relative h-full flex flex-col ${service.popular ? "border-accent/40" : ""}`}>
                {service.popular && (
                  <span className="absolute -top-3 left-6 bg-accent/15 border border-accent/40 text-accent text-[11px] font-bold tracking-wide px-3 py-1 rounded-full">
                    POPULAR
                  </span>
                )}
                <div className="icon-badge w-14 h-14 rounded-full mb-5">
                  <FontAwesomeIcon icon={iconMap[service.icon] ?? faCode} className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed">{service.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <button onClick={scrollToContact} className="btn-primary px-8 py-4">
            Discuss Your Project
            <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
          </button>
        </div>
      </div>
    </section>
  );
}
