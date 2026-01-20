"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import Image from "next/image";
import { Project } from "@/lib/data/projects";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export default function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`glass-card-hover p-6 h-full flex flex-col ${featured ? "md:col-span-2" : ""}`}
    >
      {/* Project Image */}
      <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden bg-surface">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
          priority={featured}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-background/10 to-transparent" />
      </div>

      {/* Project Title */}
      <h3 className="text-xl font-bold text-text-primary mb-2">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-text-secondary mb-4 flex-grow">
        {project.description}
      </p>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.slice(0, featured ? 7 : 4).map((tech) => (
          <span
            key={tech}
            className="px-2 py-1 text-xs bg-accent/10 text-accent border border-accent/20 rounded"
          >
            {tech}
          </span>
        ))}
        {project.tech.length > (featured ? 7 : 4) && (
          <span className="px-2 py-1 text-xs text-text-muted">
            +{project.tech.length - (featured ? 7 : 4)} more
          </span>
        )}
      </div>

      {/* Links */}
      <div className="flex gap-3 mt-auto">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent-hover text-background rounded-lg transition-colors text-sm font-medium"
          >
            <ExternalLink className="w-4 h-4" />
            Live Demo
          </a>
        )}
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 glass-card-hover text-text-primary rounded-lg text-sm font-medium"
        >
          <Github className="w-4 h-4" />
          GitHub
        </a>
      </div>
    </motion.div>
  );
}
