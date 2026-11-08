import type { BrandSlug } from "@/lib/brand-icons";

export const stackCategories = [
  "Frontend",
  "Backend",
  "Mobile",
  "Tools",
] as const;
export type StackCategory = (typeof stackCategories)[number];

export type StackItem = {
  name: string;
  icon: BrandSlug;
  href: string;
  category: StackCategory;
};

/** Your tech stack. Icons must exist in src/lib/brand-icons.ts. */
export const stack: StackItem[] = [
  {
    name: "TypeScript",
    icon: "typescript",
    href: "https://www.typescriptlang.org",
    category: "Frontend",
  },
  {
    name: "JavaScript",
    icon: "javascript",
    href: "https://developer.mozilla.org/docs/Web/JavaScript",
    category: "Frontend",
  },
  {
    name: "React",
    icon: "react",
    href: "https://react.dev",
    category: "Frontend",
  },
  {
    name: "Next.js",
    icon: "nextdotjs",
    href: "https://nextjs.org",
    category: "Frontend",
  },
  {
    name: "Tailwind CSS",
    icon: "tailwindcss",
    href: "https://tailwindcss.com",
    category: "Frontend",
  },

  {
    name: "Node.js",
    icon: "nodedotjs",
    href: "https://nodejs.org",
    category: "Backend",
  },

  {
    name: "MongoDB",
    icon: "mongodb",
    href: "https://www.mongodb.com",
    category: "Backend",
  },

  {
    name: "Supabase",
    icon: "supabase",
    href: "https://supabase.com",
    category: "Backend",
  },

  { name: "Git", icon: "git", href: "https://git-scm.com", category: "Tools" },
  {
    name: "GitHub",
    icon: "github",
    href: "https://github.com",
    category: "Tools",
  },

  {
    name: "Vercel",
    icon: "vercel",
    href: "https://vercel.com",
    category: "Tools",
  },
  {
    name: "Figma",
    icon: "figma",
    href: "https://figma.com",
    category: "Tools",
  },
  {
    name: "Linux",
    icon: "linux",
    href: "https://kernel.org",
    category: "Tools",
  },
];
