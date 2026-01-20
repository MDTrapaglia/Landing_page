"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, FileText, ArrowUp } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socials = [
    { name: "GitHub", url: SOCIAL_LINKS.github, icon: Github },
    { name: "LinkedIn", url: SOCIAL_LINKS.linkedin, icon: Linkedin },
    {
      name: "CV",
      url: "/cv/Matias%20Trapaglia%20-%20CV.pdf",
      icon: FileText,
    },
  ];

  return (
    <footer className="section-container py-12 border-t border-white/10">
      <div className="glass-card p-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Left: Name/Logo */}
          <div>
            <h3 className="text-xl font-bold gradient-text">
              Matias Trapaglia
            </h3>
            <p className="text-text-muted text-sm mt-1">
              Principal Validation Engineer
            </p>
          </div>

          {/* Center: Social Links */}
          <div className="flex gap-4">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target={social.name !== "CV" ? "_blank" : undefined}
                  rel={social.name !== "CV" ? "noopener noreferrer" : undefined}
                  download={
                    social.name === "CV" ? "Matias Trapaglia - CV.pdf" : undefined
                  }
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="glass-card-hover p-3 rounded-lg"
                  aria-label={social.name}
                >
                  <Icon className="w-5 h-5 text-text-secondary hover:text-accent transition-colors" />
                </motion.a>
              );
            })}
          </div>

          {/* Right: Back to Top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glass-card-hover px-4 py-2 rounded-lg flex items-center gap-2 text-text-secondary hover:text-accent transition-colors"
          >
            <span className="text-sm font-medium">Back to Top</span>
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-white/10 text-center">
          <p className="text-text-muted text-sm">
            © {new Date().getFullYear()} Matias Trapaglia. Built with Next.js 15 & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
