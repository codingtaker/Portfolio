import type {
  DomainCategory,
  GitHubRepo,
  ProjectType,
  TechCategory,
} from "./types";

/**
 * Automatic categorization rules.
 * Everything is derived from the repo language + GitHub "topics"
 * (add topics on GitHub to control how a project is tagged),
 * with manual overrides available in src/data/projects-overrides.ts.
 */

const TECH_RULES: { tech: TechCategory; match: string[] }[] = [
  { tech: "Next.js", match: ["nextjs", "next", "next-js"] },
  { tech: "React", match: ["react", "reactjs", "react-native", "vite"] },
  { tech: "TypeScript", match: ["typescript", "ts"] },
  { tech: "Node.js", match: ["node", "nodejs", "express", "nestjs", "fastify"] },
  {
    tech: "Python",
    match: ["python", "django", "flask", "fastapi", "pandas", "numpy"],
  },
  { tech: "Java", match: ["java", "spring", "springboot", "kotlin"] },
  {
    tech: "AI / ML",
    match: [
      "ai",
      "ia",
      "ml",
      "machine-learning",
      "deep-learning",
      "llm",
      "nlp",
      "tensorflow",
      "pytorch",
      "openai",
      "genai",
    ],
  },
  {
    tech: "Database",
    match: [
      "database",
      "sql",
      "postgres",
      "postgresql",
      "mysql",
      "mongodb",
      "prisma",
      "supabase",
      "redis",
    ],
  },
  {
    tech: "Mobile",
    match: ["mobile", "android", "ios", "flutter", "react-native", "expo"],
  },
  {
    tech: "Cloud / DevOps",
    match: [
      "cloud",
      "aws",
      "azure",
      "gcp",
      "docker",
      "kubernetes",
      "k8s",
      "terraform",
      "devops",
      "ci-cd",
    ],
  },
];

const LANGUAGE_TECH: Record<string, TechCategory> = {
  typescript: "TypeScript",
  javascript: "Node.js",
  python: "Python",
  java: "Java",
  kotlin: "Java",
  "jupyter notebook": "AI / ML",
  dart: "Mobile",
  swift: "Mobile",
  html: "Web",
  css: "Web",
  scss: "Web",
  vue: "Web",
  go: "Cloud / DevOps",
  rust: "Cloud / DevOps",
  shell: "Cloud / DevOps",
  "c#": "Java",
  php: "Web",
};

const DOMAIN_RULES: { domain: DomainCategory; match: string[] }[] = [
  {
    domain: "Artificial Intelligence",
    match: ["ai", "ia", "ml", "machine-learning", "llm", "nlp", "chatbot", "genai"],
  },
  {
    domain: "Education",
    match: ["education", "learning", "course", "school", "edtech", "quiz"],
  },
  {
    domain: "FinTech",
    match: ["fintech", "finance", "banking", "payment", "crypto", "wallet"],
  },
  {
    domain: "Healthcare",
    match: ["health", "healthcare", "medical", "medtech", "fitness"],
  },
  {
    domain: "Productivity",
    match: ["productivity", "todo", "task", "notes", "calendar", "tracker"],
  },
  { domain: "SaaS", match: ["saas", "platform", "dashboard", "b2b"] },
  {
    domain: "Data Engineering",
    match: ["data", "etl", "pipeline", "analytics", "bigdata", "data-engineering"],
  },
  {
    domain: "Business",
    match: ["business", "ecommerce", "e-commerce", "crm", "marketing"],
  },
];

const TYPE_RULES: { type: ProjectType; match: string[] }[] = [
  { type: "Startup", match: ["startup", "mvp"] },
  { type: "Freelance", match: ["freelance", "client"] },
  { type: "Academic", match: ["academic", "school", "university", "thesis", "course"] },
  { type: "Professional", match: ["professional", "work", "company"] },
  { type: "Open Source", match: ["open-source", "oss", "library", "package"] },
];

/** Topics entiers + mots du nom, des topics et de la description. */
function haystack(repo: GitHubRepo): string[] {
  const topics = repo.topics.map((t) => t.toLowerCase());
  const text = [...topics, repo.name, repo.description ?? ""].join(" ").toLowerCase();
  return [...topics, ...text.split(/[^\p{L}\p{N}]+/u).filter(Boolean)];
}

/**
 * Les mots-clés courts (« ts », « ai », « java »...) doivent correspondre au mot
 * entier, sinon « débutants » compte comme TypeScript. Les plus longs acceptent
 * un suffixe (« chatbotLBS », « wallets »).
 */
function anyMatch(tokens: string[], targets: string[]): boolean {
  return targets.some((target) =>
    tokens.some((token) => token === target || (target.length >= 5 && token.startsWith(target)))
  );
}

export function deriveTech(repo: GitHubRepo): TechCategory[] {
  const tokens = haystack(repo);
  const found = new Set<TechCategory>();

  for (const rule of TECH_RULES) {
    if (anyMatch(tokens, rule.match)) found.add(rule.tech);
  }

  const lang = repo.language?.toLowerCase();
  if (lang && LANGUAGE_TECH[lang]) found.add(LANGUAGE_TECH[lang]);

  if (found.size === 0) found.add("Web");
  return Array.from(found);
}

export function deriveDomain(repo: GitHubRepo): DomainCategory {
  const tokens = haystack(repo);
  for (const rule of DOMAIN_RULES) {
    if (anyMatch(tokens, rule.match)) return rule.domain;
  }
  return "Web / General";
}

export function deriveType(repo: GitHubRepo): ProjectType {
  const tokens = haystack(repo);
  for (const rule of TYPE_RULES) {
    if (anyMatch(tokens, rule.match)) return rule.type;
  }
  return "Personal";
}
