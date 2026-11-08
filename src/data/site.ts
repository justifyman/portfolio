import type { BrandSlug } from "@/lib/brand-icons";

/**
 * Everything personal on the site lives here.
 * Edit this file to change your name, bio, links, etc.
 */
export const site = {
  name: "justify",
  role: "Fullstack & App Developer",
  age: 16,
  location: "Jordan",
  url: "https://justifyman.vercel.app",
  avatar: "https://avatars.githubusercontent.com/u/143286685?v=4",
  github: "justifyman",
  description:
    "fullstack and app developer from Jordan building fast web apps and cross-platform apps.",

  /** About bullets. Wrap words in **double asterisks** to highlight them. */
  about: [
    "I'm a **fullstack & app developer** who turns rough ideas into real products people actually use.",
    "I build fast web apps with **several tools such as React, Next.js, and Node.js**, and cross-platform apps, from the database and API all the way to the pixels.",
    "I'm 16 and I learn by shipping: experimenting with AI, side projects, and getting a little better with every release.",
  ],

  email: "manjustify@gmail.com",
};

export type Social = {
  s;
  label: string;
  handle: string;
  href: string;
  icon: BrandSlug | "mail";
  external: boolean;
};

export const socials: Social[] = [
  {
    label: "GitHub",
    handle: "@justifyman",
    href: "https://github.com/justifyman",
    icon: "github",
    external: true,
  },
  {
    label: "Discord",
    handle: "aburuqayya",
    href: "https://discord.com/users/644217281609596938",
    icon: "discord",
    external: true,
  },
  {
    label: "X",
    handle: "@aburuqqayyah",
    href: "https://x.com/aburuqqayyah",
    icon: "x",
    external: true,
  },
  {
    label: "Email",
    handle: site.email,
    href: `mailto:${site.email}`,
    icon: "mail",
    external: false,
  },
];
