export const COLORS = {
  accent: "#06B6D4",
  accentHover: "#0891B2",
} as const;

export const SOCIAL_LINKS = {
  github: "https://github.com/MDTrapaglia",
  linkedin: "https://www.linkedin.com/in/your-profile", // Update when available
} as const;

export const SITE_CONFIG = {
  name: "Matias Trapaglia",
  title: "Matias Trapaglia | Principal Validation Engineer",
  description: "Electronic Engineer at Marvell Technology specializing in Hardware/Software Validation, Blockchain, IoT, and ML-driven automation. Bridging hardware and decentralized networks.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3020",
} as const;
