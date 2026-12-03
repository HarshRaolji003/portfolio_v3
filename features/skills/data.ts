export interface SkillGroup {
  label: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Programming Languages",
    items: ["Go", "Python", "TypeScript", "JavaScript"],
  },
  {
    label: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "React Query",
      "Redux",
      "Styled Components",
    ],
  },
  {
    label: "Backend & APIs",
    items: ["Node.js", "Express.js", "NestJS", "Supabase"],
  },
  {
    label: "Databases & ORMs",
    items: ["PostgreSQL", "TypeORM", "Prisma", "pgvector"],
  },
  {
    label: "AI / LLM",
    items: ["GPT", "Claude", "Gemini", "Tool calling", "RAG"],
  },
  {
    label: "Cloud & DevOps",
    items: ["AWS", "Docker", "GitHub Actions"],
  },
  {
    label: "Developer Tools",
    items: ["Git", "GitHub", "GitLab", "Postman"],
  },
];
