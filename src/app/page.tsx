import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Banner } from "@/components/banner";
import { ContactLinks } from "@/components/contact-links";
import { Cta } from "@/components/cta";
import { GithubActivity } from "@/components/github-activity";
import { ProjectGrid } from "@/components/project-card";
import { Band, Section } from "@/components/section";
import { TechStack } from "@/components/tech-stack";
import { ViewCounter } from "@/components/view-counter";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

/** Turns **bold** markers into highlighted text. */
function rich(text: string): ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold underline decoration-subtle underline-offset-4">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

/** Letters blur in one by one; words stay unbroken so lines wrap between words. */
function RoleText({ text }: { text: string }) {
  let index = 0;
  return (
    <p className="mt-1.5 text-[13px] font-semibold text-muted sm:text-lg" aria-label={text}>
      {text.split(" ").map((word, w) => (
        <span key={w} aria-hidden>
          {w > 0 && " "}
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((char) => (
              <span key={index} className="letter" style={{ "--i": index++ } as CSSProperties}>
                {char}
              </span>
            ))}
          </span>
        </span>
      ))}
    </p>
  );
}

export default function Home() {
  const featured = projects.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      {/* Banner */}
      <div className="reveal px-3 pt-3 sm:px-4" style={{ "--i": 0 } as CSSProperties}>
        <Banner />
      </div>

      {/* Profile */}
      <section className="reveal flex items-center gap-4 px-3 py-4 sm:gap-6 sm:px-4 sm:py-5" style={{ "--i": 1 } as CSSProperties}>
        <div className="shrink-0 rounded-[14px] border border-line bg-surface p-1">
          <Image
            src={site.avatar}
            alt={`${site.name}'s avatar`}
            width={112}
            height={112}
            priority
            className="size-[92px] rounded-[10px] object-cover sm:size-[112px]"
          />
        </div>
        <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="truncate font-serif text-[30px] leading-none sm:text-[44px]">{site.name}</h1>
            <RoleText text={site.role} />
            <p className="mt-0.5 text-[11px] font-medium text-muted sm:text-xs">
              {site.age} · {site.location}
            </p>
          </div>
          <ViewCounter className="shrink-0" />
        </div>
      </section>

      <Band />

      <Section title="About" index={2}>
        <ul className="flex flex-col gap-3 px-3 py-5 text-sm leading-relaxed sm:px-4 sm:text-base">
          {site.about.map((line, i) => (
            <li key={i} className="flex gap-2.5">
              <span className="text-subtle">•</span>
              <p>{rich(line)}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Band />

      <Section id="contact" title="Contact" index={3}>
        <ContactLinks />
      </Section>

      <Band />

      <Section
        title="Projects"
        index={4}
        action={
          <Link href="/projects" className="group flex items-center gap-1 text-sm text-muted transition-colors hover:text-fg">
            View all
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        }
      >
        <ProjectGrid projects={featured} />
      </Section>

      <Band />

      <Section id="stack" title="Tech Stack" index={5}>
        <TechStack />
      </Section>

      <Band />

      <Section title="GitHub Activity" index={6}>
        <GithubActivity username={site.github} />
      </Section>

      <Band />

      <Section title="Let's build something" index={7}>
        <Cta />
      </Section>
    </>
  );
}
