export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  liveUrl?: string;
  githubUrl: string;
  tech: string[];
  featured: boolean;
  category: "blockchain" | "iot" | "web" | "ml";
}

export const projects: Project[] = [
  {
    id: 1,
    title: "IoT Signature System",
    description: "Production-ready IoT certification with ESP32 + Cardano blockchain. Captures sensor data, signs with Ed25519, and validates on-chain.",
    longDescription: "End-to-end IoT solution combining custom hardware (ESP32) with blockchain-based certificate verification on Cardano. Features include real-time dashboard, automatic transaction submission, and cryptographic data integrity.",
    image: "/projects/iot-signature.png",
    liveUrl: "https://matiastrapaglia.space/iot?token=gaelito2025",
    githubUrl: "https://github.com/MDTrapaglia/IoT_signature",
    tech: ["ESP32", "Ed25519", "Node.js", "Next.js", "PostgreSQL", "Cardano", "Aiken"],
    featured: true,
    category: "iot",
  },
  {
    id: 2,
    title: "Status Page",
    description: "Python-powered monitoring dashboard tracking real-time service availability, firewall logs, and network traffic analysis.",
    longDescription: "Lightweight monitoring solution with automated HTTP validation, security threat visualization from firewall logs, and resource performance tracking. Built with Flask and featuring a minimalist interface.",
    image: "/projects/status-page.png",
    liveUrl: "https://matiastrapaglia.space/status/?token=gaelito2025",
    githubUrl: "https://github.com/MDTrapaglia/status_page",
    tech: ["Python", "Flask", "HTML5", "Nginx", "Shell"],
    featured: false,
    category: "web",
  },
  {
    id: 3,
    title: "Onchain Game Engine",
    description: "Fully on-chain RPG game engine built on Cardano. Player stats and progress stored immutably on blockchain with Ed25519 validation.",
    longDescription: "Decentralized game engine using Aiken smart contracts for Plutus V3. Features include cryptographic stat validation, user sovereignty with NFT custody, and sophisticated state transition rules for HP, EXP, and attributes.",
    image: "/projects/onchain-game.png",
    liveUrl: undefined,
    githubUrl: "https://github.com/MDTrapaglia/Onchain_game",
    tech: ["Aiken", "TypeScript", "Lucid Evolution", "Cardano", "Prisma", "Express"],
    featured: false,
    category: "blockchain",
  },
];
