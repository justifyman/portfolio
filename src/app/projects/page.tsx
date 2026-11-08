import type { Metadata } from "next";
import { ProjectsExplorer } from "@/components/projects-explorer";
import { Band } from "@/components/section";

export const metadata: Metadata = {
  title: "Projects",
  description: "Web apps, mobile apps and everything in between.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="reveal px-3 pt-10 pb-6 sm:px-4">
        <h1 className="font-serif text-5xl leading-none sm:text-6xl">Projects</h1>
        <p className="mt-3 max-w-lg text-sm text-muted sm:text-base">
          Things I&apos;ve built and things I&apos;m building. Web apps, mobile apps and everything in between.
        </p>
      </section>
      <Band />
      <ProjectsExplorer />
    </>
  );
}
