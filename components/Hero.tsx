"use client";

import { motion } from "framer-motion";
import { ArrowDown, FileDown } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5 },
  },
};

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center section-container py-20">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center max-w-4xl"
      >
        {/* Greeting */}
        <motion.p
          variants={itemVariants}
          className="text-accent font-medium mb-4"
        >
          Hi, I'm
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold mb-4 gradient-text"
        >
          Matias Trapaglia
        </motion.h1>

        {/* Role */}
        <motion.h2
          variants={itemVariants}
          className="text-2xl md:text-3xl font-semibold text-text-primary mb-6"
        >
          Principal Validation Engineer
        </motion.h2>

        {/* Company */}
        <motion.p
          variants={itemVariants}
          className="text-lg text-text-secondary mb-8"
        >
          at <span className="text-accent font-semibold">Marvell Technology</span>
        </motion.p>

        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-text-secondary mb-12 max-w-3xl mx-auto text-balance"
        >
          Bridging Hardware & Blockchain | IoT • Smart Contracts • ML-Driven Validation
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={scrollToProjects}
            className="flex items-center gap-2 px-8 py-3 bg-accent hover:bg-accent-hover text-background rounded-lg transition-colors font-medium text-lg"
          >
            View Projects
            <ArrowDown className="w-5 h-5" />
          </button>
          <a
            href="/cv/Matias%20Trapaglia%20-%20CV.pdf"
            download="Matias Trapaglia - CV.pdf"
            className="flex items-center gap-2 px-8 py-3 glass-card-hover text-text-primary rounded-lg font-medium text-lg"
          >
            <FileDown className="w-5 h-5" />
            Download CV
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-accent rounded-full mx-auto p-1"
          >
            <motion.div className="w-1.5 h-3 bg-accent rounded-full mx-auto" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
