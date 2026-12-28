/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  SINGLE SOURCE OF TRUTH — EDIT EVERYTHING HERE
 * ───────────────────────────────────────────────────────────────────────────
 *  This is the ONLY file you need to touch to update your portfolio:
 *  name, bio, links, experience, education, projects, skills, etc.
 *
 *  Inspired by the structure of chanhdai.com (data-driven panels), but all
 *  copy below is your own (Prabhat Kumar).
 * ═══════════════════════════════════════════════════════════════════════════
 */

// ─── Site / SEO ─────────────────────────────────────────────────────────────

export const SITE = {
  name: "Prabhat Kumar",
  tagline: "Software Engineer — full-stack, data & AI.",
  url: process.env.NEXT_PUBLIC_BASE_URL || "https://www.prabhat-dev.me",
  description:
    "Prabhat Kumar — Software Engineer building production-ready systems across full-stack, backend, data, and AI.",
  keywords: [
    "Prabhat Kumar",
    "Software Engineer",
    "MAQ Software",
    "Tech Mahindra",
    "AWS",
    "Full Stack Developer",
    ".NET",
    "Next.js",
    "React",
    "Microsoft Fabric",
    "Azure",
    "Agentic AI",
    "Portfolio",
  ],
  ogImage: "/opengraph-image.png",
} as const;

// ─── User / Profile ─────────────────────────────────────────────────────────

export const USER = {
  firstName: "Prabhat",
  lastName: "Kumar",
  displayName: "Prabhat Kumar",
  username: "real-prabhat",
  jobTitle: "Software Engineer",
  bio: "Software Engineer. Full-stack, data & AI.",
  flipSentences: [
    "Software Engineer.",
    "Full-stack • Data • AI.",
    ".NET • React • Fabric • Azure.",
    "Building agentic AI systems.",
  ],
  address: "Noida, India",
  mapsQuery: "Noida, India",
  email: "pk993105@gmail.com",
  phone: "+91-9508849044",
  website: "https://www.prabhat-dev.me",
  avatar: "/images/hero.png",
  timeZone: "Asia/Kolkata",
  pronouns: "he/him",
  availability: "Open to work",
  about: [
    "I'm Prabhat Kumar, an AI Engineer at Tech Mahindra, previously at MAQ Software. I build scalable applications, data-driven systems, and agentic AI solutions, with experience in .NET, Azure, Microsoft Fabric, and LLM-powered workflows. I'm currently working on AWS cloud and AI solutions.",
  ],
  resumeUrl: "/resume.pdf",
} as const;

export type Job = {
  title: string;
  company: string;
  website?: string;
  anchor?: string; // section id to jump to, e.g. "#experience"
};

export const JOBS: Job[] = [
  {
    title: "AI Engineer",
    company: "Tech Mahindra",
    website: "https://www.techmahindra.com/",
    anchor: "#experience",
  },
  {
    title: "B.Tech CSE (AI&ML)",
    company: "Galgotias University",
    anchor: "#education",
  },
];

// ─── Navigation ─────────────────────────────────────────────────────────────

export const NAV = [
  { title: "About", href: "#about" },
  { title: "Stack", href: "#stack" },
  { title: "Experience", href: "#experience" },
  { title: "Projects", href: "#projects" },
  { title: "Contact", href: "#contact" },
] as const;

// ─── Social links ───────────────────────────────────────────────────────────

export type Social = {
  name: string;
  title: string;
  handle: string;
  href: string;
};

export const SOCIALS: Social[] = [
  {
    name: "github",
    title: "GitHub",
    handle: "@Prabhat2912",
    href: "https://github.com/Prabhat2912",
  },
  {
    name: "linkedin",
    title: "LinkedIn",
    handle: "real-prabhat",
    href: "https://www.linkedin.com/in/real-prabhat/",
  },
  {
    name: "instagram",
    title: "Instagram",
    handle: "@real_prabhat1",
    href: "https://www.instagram.com/real_prabhat1/",
  },
  {
    name: "email",
    title: "Email",
    handle: "pk993105@gmail.com",
    href: "mailto:pk993105@gmail.com",
  },
  {
    name: "links",
    title: "Codolio",
    handle: "real_prabhat",
    href: "https://codolio.com/profile/real_prabhat",
  },
];

// ─── Tech stack ─────────────────────────────────────────────────────────────

export type TechItem = {
  key: string;
  title: string;
  href: string;
  category:
    | "Language"
    | "Frontend"
    | "Backend"
    | "Data & Cloud"
    | "AI"
    | "Workflow & Tools";
  /** Brand-icon slug rendered from components/icons.tsx. "" = monogram fallback. */
  icon: string;
};

export const TECH_STACK: TechItem[] = [
  {
    key: "cpp",
    title: "C++",
    href: "https://isocpp.org",
    category: "Language",
    icon: "cpp",
  },
  {
    key: "c",
    title: "C",
    href: "https://en.wikipedia.org/wiki/C_(programming_language)",
    category: "Language",
    icon: "c",
  },
  {
    key: "csharp",
    title: "C#",
    href: "https://learn.microsoft.com/en-us/dotnet/csharp/",
    category: "Language",
    icon: "",
  },
  {
    key: "javascript",
    title: "JavaScript",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    category: "Language",
    icon: "javascript",
  },
  {
    key: "typescript",
    title: "TypeScript",
    href: "https://www.typescriptlang.org",
    category: "Language",
    icon: "typescript",
  },
  {
    key: "python",
    title: "Python",
    href: "https://www.python.org",
    category: "Language",
    icon: "python",
  },
  {
    key: "sql",
    title: "SQL",
    href: "https://en.wikipedia.org/wiki/SQL",
    category: "Language",
    icon: "",
  },
  {
    key: "react",
    title: "React",
    href: "https://react.dev",
    category: "Frontend",
    icon: "react",
  },
  {
    key: "nextjs",
    title: "Next.js",
    href: "https://nextjs.org",
    category: "Frontend",
    icon: "nextjs",
  },
  {
    key: "tailwind",
    title: "Tailwind CSS",
    href: "https://tailwindcss.com",
    category: "Frontend",
    icon: "tailwind",
  },
  {
    key: "aspnet",
    title: "ASP.NET Core",
    href: "https://dotnet.microsoft.com/en-us/apps/aspnet",
    category: "Backend",
    icon: "dotnet",
  },
  {
    key: "nodejs",
    title: "Node.js",
    href: "https://nodejs.org",
    category: "Backend",
    icon: "nodejs",
  },
  {
    key: "express",
    title: "Express",
    href: "https://expressjs.com",
    category: "Backend",
    icon: "express",
  },
  {
    key: "rest",
    title: "REST API",
    href: "https://restfulapi.net",
    category: "Backend",
    icon: "",
  },
  {
    key: "sqlserver",
    title: "SQL Server",
    href: "https://www.microsoft.com/en-us/sql-server",
    category: "Data & Cloud",
    icon: "",
  },
  {
    key: "postgresql",
    title: "PostgreSQL",
    href: "https://www.postgresql.org",
    category: "Data & Cloud",
    icon: "postgresql",
  },
  {
    key: "mongodb",
    title: "MongoDB",
    href: "https://www.mongodb.com",
    category: "Data & Cloud",
    icon: "mongodb",
  },
  {
    key: "fabric",
    title: "Microsoft Fabric",
    href: "https://www.microsoft.com/en-us/microsoft-fabric",
    category: "Data & Cloud",
    icon: "",
  },
  {
    key: "azure",
    title: "Azure",
    href: "https://azure.microsoft.com",
    category: "Data & Cloud",
    icon: "",
  },
  {
    key: "aws",
    title: "AWS",
    href: "https://aws.amazon.com/",
    category: "Data & Cloud",
    icon: "",
  },
  {
    key: "bedrock",
    title: "Amazon Bedrock",
    href: "https://aws.amazon.com/bedrock/",
    category: "AI",
    icon: "",
  },
  {
    key: "maf",
    title: "Microsoft Agent Framework",
    href: "https://learn.microsoft.com/en-us/agent-framework/",
    category: "AI",
    icon: "",
  },
  {
    key: "LangChain",
    title: "LangChain",
    href: "https://langchain.com",
    category: "AI",
    icon: "langchain",
  },
  {
    key: "git",
    title: "Git",
    href: "https://git-scm.com",
    category: "Workflow & Tools",
    icon: "git",
  },
  {
    key: "github",
    title: "GitHub",
    href: "https://github.com",
    category: "Workflow & Tools",
    icon: "github",
  },
  {
    key: "azuredevops",
    title: "Azure DevOps",
    href: "https://azure.microsoft.com/en-us/products/devops",
    category: "Workflow & Tools",
    icon: "",
  },
  {
    key: "vercel",
    title: "Vercel",
    href: "https://vercel.com",
    category: "Workflow & Tools",
    icon: "vercel",
  },
];

// ─── Experience ─────────────────────────────────────────────────────────────

export type ExperiencePosition = {
  title: string;
  employmentType: string;
  start: string; // e.g. "2024" or "08.2024"
  end?: string; // omit = Present
  description: string[];
  skills: string[];
};

export type Experience = {
  id: string;
  company: string;
  website?: string;
  location: string;
  locationType: "Remote" | "On-site" | "Hybrid";
  current?: boolean;
  positions: ExperiencePosition[];
};

export const EXPERIENCES: Experience[] = [
  {
    id: "tech-mahindra",
    company: "Tech Mahindra",
    website: "https://www.techmahindra.com/",
    location: "Noida, India",
    locationType: "Remote",
    current: true,
    positions: [
      {
        title: "Associate Analyst – AI Engineering",
        employmentType: "Full-time",
        start: "12.2026",
        description: [
          "Designing AWS-based cloud architectures and developing ETL proof-of-concepts for data ingestion, processing, and transformation.",
          "Prototyping agentic AI solutions using Amazon Bedrock to automate business workflows and explore LLM integration into enterprise applications.",
        ],
        skills: ["AWS", "Amazon Bedrock", "Python", "SQL", "ETL", "Agentic AI"],
      },
    ],
  },
  {
    id: "maq-software",
    company: "MAQ Software",
    website: "https://maqsoftware.com",
    location: "Noida, India",
    locationType: "On-site",
    positions: [
      {
        title: "Associate Software Engineer",
        employmentType: "Internship",
        start: "11.2025",
        end: "09.2026",
        description: [
          "Independently owned and delivered user stories end-to-end for a client-facing React + ASP.NET Core data visualization application used by a 30+ member enterprise marketing team.",
          "Developed and enhanced C# backend APIs and business logic, integrating Microsoft Fabric lakehouse data into application workflows and analytics.",
          "Implemented multiple agentic AI use cases for natural-language data analysis and report generation, achieving 80%+ accuracy against validated data.",
          "Developed and maintained 6+ Microsoft Fabric pipelines, notebooks, and data workflows supporting enterprise reporting and analytics.",
          "Independently conducted 3 technical spikes to evaluate architecture, tooling, and implementation approaches before development.",
        ],
        skills: [
          "React",
          "ASP.NET Core",
          "C#",
          "TypeScript",
          "Microsoft Fabric",
          "Azure",
          "SQL",
          "Agentic AI",
        ],
      },
    ],
  },
  {
    id: "elitekods",
    company: "EliteKods",
    website: "https://elitekods.com/",
    location: "India",
    locationType: "Remote",
    positions: [
      {
        title: "Frontend Blockchain Intern",
        employmentType: "Internship",
        start: "03.2024",
        end: "05.2024",
        description: [
          "Integrated frontend applications with multiple external APIs and production systems.",
          "Collaborated with engineers to debug and stabilize production features.",
        ],
        skills: ["TypeScript", "React Native", "React", "REST API"],
      },
    ],
  },
];

// ─── Education ──────────────────────────────────────────────────────────────

export type Education = {
  id: string;
  school: string;
  degree?: string;
  field?: string;
  start: string;
  end?: string;
  description: string[];
  skills: string[];
};

export const EDUCATION: Education[] = [
  {
    id: "galgotias",
    school: "Galgotias University",
    degree: "B.Tech",
    field: "Computer Science (AI&ML)",
    start: "2022",
    end: "2026",
    description: [
      "B.Tech in Computer Science (AI&ML), CGPA 8.18.",
      "Focus on systems, databases and AI — applied in C++ engine projects and industry internships.",
    ],
    skills: ["C++", "DSA", "DBMS", "AI/ML", "MERN"],
  },
];

// ─── Projects ───────────────────────────────────────────────────────────────

export type Project = {
  id: string;
  title: string;
  date?: string;
  link: string;
  description: string;
  skills: string[];
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    id: "ai-mock-interview",
    title: "AI Mock Interview Platform",
    date: "2024",
    link: "https://gemini-ai-mock-interview.vercel.app/",
    description:
      "Built an AI-powered interview platform with Gemini integration and a behavioral-analysis backend that processes video and audio signals to estimate interview confidence, nervousness, and stress indicators.",
    skills: ["Next.js", "Gemini API", "Python", "OpenCV", "Audio Processing"],
    featured: true,
  },
  {
    id: "geo-price",
    title: "Geo-Price – Regional Pricing SDK",
    date: "2026",
    link: "https://github.com/Prabhat2912/geo-price",
    description:
      "Built and published an open-source, framework-independent TypeScript SDK for country-specific pricing and localized checkout. Published @geo-price/client and @geo-price/server on npm, supporting browser geolocation, fallback pricing, server-authoritative checkout, and country-based eligibility verification.",
    skills: ["TypeScript", "Node.js", "npm", "SDK Development", "Geolocation"],
    featured: true,
  },
  {
    id: "quiz-app",
    title: "Full Stack Quiz App",
    date: "2024",
    link: "https://quiz-app-frontend-prabhat.vercel.app/",
    description:
      "Built a full-stack quiz platform with JWT authentication, role-based access, AI-powered question generation and explanations, exam management, performance analytics, leaderboards, and gamified progress tracking.",
    skills: ["React", "Node.js", "Express.js", "MongoDB", "Gemini API"],
    featured: true,
  },
  {
    id: "mini-database-engine",
    title: "Mini Database Engine",
    date: "2024",
    link: "https://github.com/Prabhat2912/mini-database-engine",
    description:
      "Built a relational database engine in C++ featuring SQL parsing, query execution, B-tree indexing, buffer pool caching, write-ahead logging, transaction management, and persistent storage.",
    skills: ["C++", "SQL", "B-Trees", "Storage Systems"],
    featured: true,
  },
  {
    id: "crypto-matching-engine",
    title: "Cryptocurrency Matching Engine",
    date: "2026",
    link: "https://github.com/Prabhat2912/high-performance-cryptocurrency-matching-engine",
    description:
      "Developed a C++ order-matching engine implementing price-time priority, market and limit orders, IOC/FOK execution, REST APIs, WebSocket market feeds, and thread-safe order-book management.",
    skills: ["C++", "Concurrency", "REST API", "WebSockets"],
    featured: true,
  },

  {
    id: "collaborative-whiteboard",
    title: "Real-Time Collaborative Whiteboard",
    date: "2026",
    link: "https://collabrative-whiteboard.vercel.app/",
    description:
      "Built a real-time collaborative whiteboard with live cursors, shared drawing tools, layer management, user presence, and organization-based boards, enabling multiple users to collaborate on the same canvas.",
    skills: ["Next.js", "React", "TypeScript", "Convex", "Liveblocks", "Clerk"],
    featured: true,
  },
  {
    id: "youtube-replica",
    title: "PlayTube - Full Stack Video Platform",
    date: "2026",
    link: "https://github.com/Prabhat2912/Youtube-Replica",
    description:
      "Developed a full-stack video-sharing platform with a React frontend and Express/MongoDB backend, featuring JWT authentication with refresh tokens, email OTP verification, video uploads, streaming, comments, likes, subscriptions, playlists, and creator dashboards.",
    skills: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary"],
    featured: true,
  },
];

// ─── Services (What I do) ───────────────────────────────────────────────────

export const SERVICES = [
  {
    title: "Web Applications",
    description:
      "End-to-end web applications built with modern technologies and scalable architectures.",
  },
  {
    title: "Frontend Development",
    description:
      "Responsive, intuitive user interfaces built with React, Next.js, TypeScript and Tailwind CSS.",
  },
  {
    title: "Backend Development",
    description:
      "Secure APIs, business logic and backend systems using .NET, C#, Node.js and Express.",
  },
  {
    title: "Azure Cloud Services",
    description:
      "Cloud-native solutions, API integrations, data workflows and deployments using Microsoft Azure.",
  },
  {
    title: "Data Engineering",
    description:
      "Scalable data pipelines, ETL workflows and medallion architectures using Microsoft Fabric, Azure and SQL.",
  },
  {
    title: "AI Engineer",
    description:
      "Building intelligent AI applications with LLMs, RAG pipelines, agentic workflows and multi-agent systems to automate complex tasks and turn data into actionable insights.",
  },
] as const;

// ─── Stats ──────────────────────────────────────────────────────────────────

export const STATS = [
  { value: "1+", label: "Years of industrial experience" },
  { value: "10+", label: "Projects built" },
  { value: "5+", label: "Real-world industrial project contributions" },
] as const;

// ─── Keyboard shortcuts (documented in UI) ──────────────────────────────────

export const SHORTCUTS = [
  { keys: ["Ctrl", "K"], description: "Open command menu" },
  { keys: ["/"], description: "Open command menu" },
  { keys: ["G", "H"], description: "Go to top" },
  { keys: ["G", "S"], description: "Go to stack" },
  { keys: ["G", "E"], description: "Go to experience" },
  { keys: ["G", "P"], description: "Go to projects" },
  { keys: ["T"], description: "Toggle theme" },
  { keys: ["C"], description: "Copy email" },
  { keys: ["?"], description: "Show shortcuts" },
] as const;

// ─── Footer ─────────────────────────────────────────────────────────────────

export const GITHUB_USERNAME = "Prabhat2912";

export const FOOTER = {
  craftedBy: "Prabhat Kumar",
  craftedHandle: "@Prabhat2912",
  craftedHref: "https://github.com/Prabhat2912",
  inspiredBy: ["Tailwind CSS", "shadcn/ui", "Vercel", "Minimal portfolios"],
  deployedOn: "Vercel",
  sourceHref: "https://github.com/Prabhat2912",
  license: "MIT",
  typeface: "Inter + JetBrains Mono",
  stack: ["next@15.5.25", "react@19.0.0", "tailwindcss@3.4.1"],
} as const;
