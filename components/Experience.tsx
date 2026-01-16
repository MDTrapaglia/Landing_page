"use client";

import { motion } from "framer-motion";
import ExperienceItem from "./ExperienceItem";
import { experiences } from "@/lib/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="section-container py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl">
            Career journey in hardware validation, blockchain development, and ML-driven automation.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl">
          {experiences.map((exp, index) => (
            <ExperienceItem
              key={exp.id}
              experience={exp}
              isLast={index === experiences.length - 1}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
