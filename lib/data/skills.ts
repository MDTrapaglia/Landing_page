export interface SkillCategory {
  name: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Hardware & Validation",
    skills: ["DSP", "HW/SW Verification", "Embedded Systems", "ATE", "DVT", "Firmware Debugging"],
  },
  {
    name: "Blockchain",
    skills: ["Solidity", "Aiken", "Cardano", "Smart Contracts", "Web3", "DeFi"],
  },
  {
    name: "IoT & Hardware",
    skills: ["ESP32", "Ed25519", "Custom Hardware Design", "Remote Monitoring", "Sensor Integration"],
  },
  {
    name: "Automation & DevOps",
    skills: ["Jenkins", "ELK Stack", "Grafana", "Python", "CI/CD", "Shell Scripting"],
  },
  {
    name: "Full-Stack Development",
    skills: ["Node.js", "Next.js", "TypeScript", "PostgreSQL", "React", "Express"],
  },
  {
    name: "Machine Learning",
    skills: ["Predictive Analytics", "Data Processing", "ML Algorithms", "Root Cause Automation"],
  },
];
