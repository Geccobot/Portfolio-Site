export type Project = {
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  readmeUrl?: string;
  liveUrl?: string;
  accentClass: string;
  demoUrl?: string;
};

export const projects: Project[] = [
  {
    title: "Fourfold",
    category: "Full-Stack Game Development",
    description:
      "An original two-player elemental strategy card game. As team lead and game engine developer, I designed and implemented card effects, turn resolution, scoring, deck validation, and automated tests, coordinating integration with the multiplayer backend and React interface.",
    image: "/images/fourfold.svg",
    imageAlt: "Fourfold emblem and elemental wordmark",
    technologies: ["TypeScript", "React", "Node.js", "PostgreSQL", "Vitest", "Multiplayer"],
    readmeUrl: "https://github.com/Geccobot/Fourfold",
    liveUrl: "https://fourfold-3znh.onrender.com/",
    accentClass: "project-card--cyan",
  },
  {
    title: "Mana Market",
    category: "Full-Stack Engineering",
    description: "A deck shopping and inventory comparison prototype for Magic: The Gathering. Imports decklists, tracks acquisition progress, integrates Scryfall and MTGJSON pricing data, and compares seeded store inventory through bulk search.",
    image: "/images/mana-market.svg",
    imageAlt: "Illustrated Mana Market inventory and decklist motif",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Jest"],
    readmeUrl: "https://github.com/Geccobot/Mana-Market",
    accentClass: "project-card--lime",
  },
  {
    title: "Arcane Archive",
    category: "Mobile Development",
    description: "A mobile trading-card collection tracker with card search, detailed card views, authenticated API requests, real-time collection updates, and asynchronous task progress.",
    image: "/images/arcane-archive.svg",
    imageAlt: "Illustrated mobile card collection motif",
    technologies: ["React Native", "Expo", "TypeScript", "Firebase", "Redux Toolkit", "Express"],
    accentClass: "project-card--magenta",
  },
  {
    title: "Secure Chat",
    category: "Mobile Development",
    description: "A real-time mobile messaging application with email-based chat initiation, persistent authentication, protected routes, and Firestore access rules.",
    image: "/images/secure-chat.svg",
    imageAlt: "Illustrated mobile messaging motif",
    technologies: ["React Native", "Expo", "TypeScript", "Firebase Auth", "Firestore"],
    accentClass: "project-card--cyan",
  },
  {
    title: "React Zustand Todo Application",
    category: "Frontend Engineering",
    description:
      "A responsive React and TypeScript application demonstrating reusable components, asynchronous server-state management, pagination, testing, and accessible interaction design.",
    image: "/images/ToDoAppScreenShot.png",
    imageAlt: "Preview of the React Zustand Todo application",
    technologies: [
      "React",
      "TypeScript",
      "Zustand",
      "Vite",
      "Testing",
    ],
    readmeUrl: "https://github.com/Geccobot/ToDo-Application",
    accentClass: "project-card--cyan",
  },
  {
    title: "Runic Winds",
    category: "Game Development and UX",
    description:
      "An original action-adventure RPG built in Godot. The demo is live on Steam. I designed gameplay systems, menus, interaction flows, quests, dialogue, save systems, and gesture-based magic with a strong focus on player experience.",
    image: "/images/RunicWindsScreenShot.png",
    imageAlt: "Preview of the Runic Winds game project",
    technologies: ["Godot", "GDScript", "Game UX", "Systems Design"],
    readmeUrl: "https://github.com/Geccobot/Runic-Winds",
    demoUrl: "https://store.steampowered.com/app/4332210/Runic_Winds/",
    accentClass: "project-card--lime",
  },
  {
    title: "Task Management API",
    category: "Backend Engineering",
    description:
      "A secure TypeScript REST API featuring PostgreSQL, Prisma, Redis caching, JWT authentication, role-based authorization, validation, and automated testing.",
    image: "/images/TaskMgmtAPIScreenShot.png",
    imageAlt: "Preview of the Task Management API",
    technologies: ["TypeScript", "Express", "PostgreSQL", "Redis", "JWT"],
    readmeUrl: "https://github.com/Geccobot/Task-Managment-API",
    accentClass: "project-card--magenta",
  },

  {
  title: "Cloud-Native Full-Stack Application",
  category: "Cloud & DevOps Engineering",
  description:
    "A production-style React and Node.js application deployed to AWS with Pulumi infrastructure, Docker, GitHub Actions CI/CD, PostgreSQL RDS, automated rollback, CloudWatch monitoring, and SNS alerts.",
  image: "/images/CICDsiteSS.png",
  imageAlt: "Preview of the AWS cloud-native full-stack application",
  technologies: [
    "TypeScript",
    "React",
    "Node.js",
    "Docker",
    "AWS",
    "Pulumi",
    "GitHub Actions",
    "PostgreSQL",
  ],
  readmeUrl: "https://github.com/Geccobot/cloud-cicd-project",
  accentClass: "project-card--cyan",
  },
];
