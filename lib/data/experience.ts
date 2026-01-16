export interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  startDate: string;
  endDate: string | null;
  description: string;
  highlights: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: 1,
    company: "Marvell Technology",
    role: "Principal Validation Engineer",
    period: "May 2021 - Present",
    startDate: "2021-05",
    endDate: null,
    description: "Strategic Lead with strong technical background in DSP and HW/SW interaction. Transitioned from hands-on verification to leading multidisciplinary teams, focusing on optimizing the product lifecycle through Machine Learning, automated flows, and AI-driven data processing.",
    highlights: [
      "Led team of 4 engineers, overseeing resource allocation across multiple projects",
      "Implemented ML algorithms for proactive risk identification in regression analysis",
      "Designed automated scripting flows for HW/FW fault isolation",
      "Provided strategic decision-making with data-driven options for stakeholders",
    ],
    technologies: ["DSP", "Machine Learning", "Jenkins", "Python", "ELK Stack", "Embedded Systems"],
  },
  {
    id: 2,
    company: "Marvell Technology",
    role: "Senior System Verification Engineer",
    period: "Jan 2019 - May 2021",
    startDate: "2019-01",
    endDate: "2021-05",
    description: "Engineer specializing in hardware-software intersection. Experienced in high-level verification, firmware debugging, and digital signal processing (DSP) validation. Proven track record of collaborating with multidisciplinary teams to deliver customized features.",
    highlights: [
      "Performed top-level verification and hardware characterization for DSP products",
      "Developed automated test suites using Python for regressions and feature development",
      "Collaborated with Analog Design, Digital Design, and Simulation teams",
      "Provided direct technical support for customer debugging and custom feature implementation",
    ],
    technologies: ["Python", "DSP", "Firmware", "HDL", "ATE", "Automation"],
  },
];
