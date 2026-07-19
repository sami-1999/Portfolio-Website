"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import SectionHeading from "./ui/SectionHeading";
import Card from "./ui/Card";
import { Testimonial } from "../types/portfolio";

interface TestimonialsProps {
  // NOTE: these are placeholder/sample testimonials — replace with real client
  // reviews once available. See testimonials[] in src/data/portfolio.json.
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <section className="py-20 section-alt">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading kicker="FEEDBACK" title="What Clients Say About My Work" />

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
            >
              <Card className="h-full flex flex-col">
                <div className="flex text-amber-400 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <FontAwesomeIcon key={i} icon={faStar} className="mr-1" />
                  ))}
                </div>
                <p className="text-slate-300 leading-relaxed mb-6 flex-1">&ldquo;{testimonial.review}&rdquo;</p>
                <div className="flex items-center gap-2">
                  <span className="text-xl">{testimonial.countryFlag}</span>
                  <div>
                    <div className="font-semibold text-white text-sm">{testimonial.name}</div>
                    <div className="text-slate-500 text-xs">{testimonial.country}</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-accent bg-accent/10 border border-accent/30 px-4 py-2 rounded-full">
            <FontAwesomeIcon icon={faCircleCheck} />
            Verified reviews
          </div>
        </div>
      </div>
    </section>
  );
}
