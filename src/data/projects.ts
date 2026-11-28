/**
 * Placeholder projects. Replace these with your real work.
 *
 * - kind:   "web" shows a browser mockup, "mobile" shows a phone mockup.
 * - image:  optional screenshot path in /public (e.g. "/projects/nimbus.png").
 *           Without one, the mockup shows a generated preview.
 * - live / repo: leave out to hide the button.
 */
export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  kind: "web" | "mobile" | "desktop";
  tags: string[];
  image?: string;
  live?: string;
  repo?: string;
  featured?: boolean;
  /** Shown next to the green dot; "Live" also makes the dot pulse. */
  status?: "Live" | "In progress";
};

export const projects: Project[] = [
  {
    slug: "cutcrow",
    title: "Cutcrow",
    tagline: "AI video and image maker",
    description:
      "Paste a link to your app or website, and your own AI agent (Claude Code, Codex, Cursor or OpenCode) makes launch videos, ads, App Store screenshots and slides in your brand. Built with Remotion, editable on a timeline.",
    kind: "desktop",
    tags: ["TypeScript", "SolidJS", "Electron", "Remotion"],
    image: "/projects/cutcrow-landing.png",
    live: "https://cutcrow.com",
    repo: "https://github.com/justifyman/cutcrow-editor",
    featured: true,
    status: "Live",
  },
  {
    slug: "Itqan",
    title: "Itqan",
    tagline: "An Islamic search engine, fetching from trusted sources only.",
    description:
      "Islamic search engine fetching from trusted sources only, using a SERP API.",
    kind: "web",
    tags: ["React", "Tailwind", "Supabase"],
    image: "/projects/itqan-full.png",
    live: "https://useitqan.com/",
    featured: true,
  },
  {
    slug: "Bookmoth",
    title: "Bookmoth",
    tagline: "Interactive 3D Book Reader.",
    description:
      "Bookmoth is a realistic interactive 3D book reader that allows you to read books in a more immersive way.",
    kind: "web",

    tags: ["Three.js", "React", "Tailwind CSS"],
    image: "/projects/bookmoth.png",
    live: "https://bookmoth.netlify.app",
    repo: "https://github.com/justifyman/bookmoth",
    featured: true,
  },
  {
    slug: "ostrich",
    title: "Ostrich",
    tagline: "Open-source AI chatbot built on the Nostr protocol.",
    description:
      "Ostrich is an open-source AI chatbot built on the Nostr protocol, allowing users to interact with AI in a decentralized manner.",
    kind: "web",

    tags: ["TypeScript", "Nostr"],
    image: "/projects/ostrich.png",
    repo: "https://github.com/justifyman/ostrich",
    featured: true,
  },
];
