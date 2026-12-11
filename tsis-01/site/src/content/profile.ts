// Edit your public links here. Leave a value as null to show it as "coming soon" instead of a broken link.
export const profile = {
  email: "mahdijafari.dev@gmail.com",
  github: "https://github.com/Jafari-mahdiCSF" as string | null,
  linkedin: "https://www.linkedin.com/in/mahdi-jafari-csf/" as string | null,
};

export type ProjectLinks = { live: string | null; repo: string | null };

// Project links: add real URLs when they exist.
export const projectLinks: Record<"taskflow" | "jobmatch" | "vision", ProjectLinks> = {
  taskflow: { live: null, repo: null },
  jobmatch: { live: null, repo: null },
  vision: { live: null, repo: null },
};

export const skills = {
  frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "shadcn/ui"],
  backend: ["Node.js", "Python", "Django", "REST APIs"],
  database: ["PostgreSQL", "Prisma"],
  tools: ["Git", "GitHub", "VS Code", "Cursor", "Figma"],
} as const;

export const projectTech = {
  taskflow: ["Angular", "Django", "Python"],
  jobmatch: ["Next.js", "TypeScript", "DeepSeek API"],
  vision: ["Python", "YOLOv8", "OpenCV"],
} as const;
