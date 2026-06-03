export const personalInfo = {
  name: "Abubakar Ibrahim",
  role: "Full Stack Engineer",
  tagline: "I build exceptional digital experiences for the web...",
  bio: `I'm a software engineer specializing in building scalable, high-performance web applications. With a passion for clean architecture and elegant code, I create products that live at the intersection of thoughtful engineering and exceptional user experience.`,
  bio2: `Currently, I'm a Senior Engineer at <strong class="text-bright">Stripe</strong>, where I work on developer tooling and payment infrastructure that powers millions of businesses worldwide. I'm particularly focused on building systems that are both powerful and a delight to use.`,
  bio3: `Outside of code, I enjoy hiking, contributing to open-source projects, and exploring the local coffee scene. I'm always open to new opportunities and interesting challenges.`,
  email: "alex@example.com",
  location: "San Francisco, CA",
  resumeUrl: "#",
};

export const navItems = [
  { label: "About", href: "#about", number: "01" },
  { label: "Experience", href: "#experience", number: "02" },
  { label: "Projects", href: "#projects", number: "03" },
  { label: "Contact", href: "#contact", number: "04" },
];

export const socialLinks = [
  { name: "GitHub", url: "https://github.com", icon: "github" },
  { name: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
  { name: "Twitter", url: "https://twitter.com", icon: "twitter" },
  { name: "CodePen", url: "https://codepen.io", icon: "codepen" },
];

export const skills = [
  "TypeScript", "React", "Next.js", "Node.js",
  "Python", "PostgreSQL", "AWS", "Docker",
  "GraphQL", "Redis", "Kubernetes", "Terraform",
];

export const experiences = [
  {
    company: "Stripe",
    role: "Senior Software Engineer",
    period: "2022 — Present",
    url: "https://stripe.com",
    description: [
      "Lead development of the Stripe CLI, improving developer experience for 2M+ developers worldwide",
      "Architected a new webhook delivery system handling 50B+ events/month with 99.99% reliability",
      "Mentored 4 junior engineers and established engineering best practices across the team",
      "Collaborated with product and design to ship the revamped Stripe Dashboard used by 100K+ businesses",
    ],
    tech: ["TypeScript", "Go", "React", "PostgreSQL", "Kafka"],
  },
  {
    company: "Vercel",
    role: "Software Engineer",
    period: "2020 — 2022",
    url: "https://vercel.com",
    description: [
      "Built core features for Vercel's deployment pipeline, reducing build times by 40%",
      "Developed the Edge Functions runtime, enabling sub-10ms response times globally",
      "Contributed to Next.js open source with features shipped to 1M+ projects",
      "Implemented real-time build log streaming using WebSockets and server-sent events",
    ],
    tech: ["Next.js", "TypeScript", "Rust", "AWS Lambda"],
  },
  {
    company: "Shopify",
    role: "Software Engineer",
    period: "2018 — 2020",
    url: "https://shopify.com",
    description: [
      "Scaled checkout infrastructure to handle Black Friday traffic spikes of 100x normal load",
      "Built internal developer tooling used by 3000+ engineers across the company",
      "Refactored the order management system, reducing latency by 60%",
    ],
    tech: ["Ruby on Rails", "React", "MySQL", "Redis"],
  },
  {
    company: "Freelance",
    role: "Independent Consultant",
    period: "2016 — 2018",
    url: "#",
    description: [
      "Delivered full-stack web applications for 15+ clients across fintech, e-commerce, and SaaS",
      "Specialized in performance optimization and API design",
      "Built a real-time collaborative document editor used by 10K+ users",
    ],
    tech: ["React", "Node.js", "MongoDB", "Socket.io"],
  },
];

export const projects = [
  {
    title: "Nexus UI",
    description: "An open-source component library built with React and TypeScript. Features 50+ accessible, customizable components used by 5K+ developers. Includes a design token system, dark mode support, and comprehensive documentation.",
    tech: ["React", "TypeScript", "Storybook", "Rollup"],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
  },
  {
    title: "CodeStream",
    description: "A real-time collaborative code editor with syntax highlighting for 30+ languages, video chat, and instant deployment to cloud environments. Built to replace slow pair programming workflows.",
    tech: ["Next.js", "WebRTC", "Monaco Editor", "Redis"],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
  },
  {
    title: "PulseDB",
    description: "A developer tool that provides real-time query analytics and performance insights for PostgreSQL. Identifies slow queries, missing indexes, and optimization opportunities with visual flame graphs.",
    tech: ["Go", "PostgreSQL", "React", "eBPF"],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
  },
  {
    title: "APIForge",
    description: "Mock API generator that creates realistic fake endpoints from OpenAPI specs with configurable latency, error rates, and response shapes.",
    tech: ["Node.js", "OpenAPI", "Docker"],
    github: "https://github.com",
    live: null,
    featured: false,
  },
  {
    title: "GitPulse",
    description: "GitHub activity dashboard that visualizes contribution patterns, pull request metrics, and code review turnaround times across organizations.",
    tech: ["React", "GitHub API", "D3.js"],
    github: "https://github.com",
    live: "https://example.com",
    featured: false,
  },
  {
    title: "Deploybot",
    description: "Slack bot that streamlines deployment workflows with one-click rollbacks, environment comparisons, and deployment notifications.",
    tech: ["TypeScript", "Slack API", "AWS"],
    github: "https://github.com",
    live: null,
    featured: false,
  },
];
