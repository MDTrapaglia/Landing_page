"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { Experience } from "@/lib/data/experience";

interface ExperienceItemProps {
  experience: Experience;
  isLast: boolean;
}

export default function ExperienceItem({ experience, isLast }: ExperienceItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative flex gap-6 pb-12"
    >
      {/* Timeline Line and Dot */}
      <div className="relative flex flex-col items-center">
        <div className="w-12 h-12 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center z-10">
          <Briefcase className="w-6 h-6 text-accent" />
        </div>
        {!isLast && (
          <div className="absolute top-12 w-0.5 h-full bg-gradient-to-b from-accent/50 to-transparent" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pt-1">
        <div className="glass-card p-6">
          {/* Header */}
          <div className="mb-4">
            <h3 className="text-xl font-bold text-text-primary mb-1">
              {experience.role}
            </h3>
            <p className="text-accent font-medium mb-1">
              {experience.company}
            </p>
            <p className="text-sm text-text-muted">
              {experience.period}
            </p>
          </div>

          {/* Description */}
          <p className="text-text-secondary mb-4">
            {experience.description}
          </p>

          {/* Highlights */}
          <ul className="space-y-2 mb-4">
            {experience.highlights.map((highlight, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-text-secondary">
                <span className="text-accent mt-1">▹</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 text-xs bg-white/5 text-text-secondary border border-white/10 rounded"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
