"use client";

import { motion } from "framer-motion";
import SkillBadge from "./SkillBadge";
import { skillCategories } from "@/lib/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="section-container py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Skills & <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl">
            A comprehensive toolkit spanning hardware validation, blockchain development, IoT, and automation.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="space-y-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1, duration: 0.5 }}
              className="glass-card p-6"
            >
              {/* Category Name */}
              <h3 className="text-xl font-semibold text-accent mb-4">
                {category.name}
              </h3>

              {/* Skills */}
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBadge
                    key={skill}
                    skill={skill}
                    index={skillIndex}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
