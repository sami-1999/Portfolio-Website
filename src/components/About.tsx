"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { About as AboutData } from "../types/portfolio";
import VerticalLabel from "./ui/VerticalLabel";

interface AboutProps {
  about: AboutData;
  avatar: string;
  profileName: string;
}

export default function About({ about, avatar, profileName }: AboutProps) {
  return (
    <section id="about" className="py-20" aria-labelledby="about-heading">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center md:justify-start"
          >
            <div className="relative">
              <div className="absolute -inset-3 bg-accent/10 rounded-3xl blur-xl"></div>
              <div className="relative rounded-3xl border-4 border-accent/30 shadow-2xl overflow-hidden bg-background-alt w-72 h-72 md:w-80 md:h-96">
                <Image
                  src={avatar}
                  alt={`${profileName} - portrait`}
                  fill
                  sizes="(max-width: 768px) 288px, 320px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-start gap-6"
          >
            <VerticalLabel text="ABOUT ME" />
            <div>
              <h2 id="about-heading" className="text-3xl md:text-4xl font-bold text-navy mb-6">
                {about.heading}
              </h2>
              <div className="space-y-4">
                {about.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-slate-300 text-lg leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
