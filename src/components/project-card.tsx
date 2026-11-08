import type { CSSProperties } from "react";
import Image from "next/image";
import { Globe } from "lucide-react";
import { BrandIcon } from "@/components/brand-icon";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

function linkProps(href: string) {
  return href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

/** Generated stand-in UI shown inside the mockup until you add a screenshot. */
function PreviewSkeleton({ project }: { project: Project }) {
  const mobile = project.kind === "mobile";
  return (
    <div className="flex h-full flex-col gap-2 bg-neutral-950 p-3 text-white">
      <div className="flex items-center gap-2">
        <span className="size-4 rounded-[5px] bg-white/70" />
        <span className="text-[11px] font-semibold tracking-tight">{project.title}</span>
        {!mobile && (
          <span className="ml-auto flex gap-1.5">
            <span className="h-1.5 w-6 rounded-full bg-white/15" />
            <span className="h-1.5 w-6 rounded-full bg-white/15" />
            <span className="h-1.5 w-6 rounded-full bg-white/15" />
          </span>
        )}
      </div>
      <div className="mt-1 h-2 w-3/4 rounded-full bg-white/20" />
      <div className="h-2 w-1/2 rounded-full bg-white/10" />
      <div className={cn("mt-1 grid flex-1 gap-2", mobile ? "grid-cols-1" : "grid-cols-3")}>
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-md border border-white/10 bg-white/[0.04] p-2">
            <div className="size-3 rounded-sm bg-white" style={{ opacity: 0.2 + i * 0.2 }} />
            <div className="mt-2 h-1.5 w-2/3 rounded-full bg-white/15" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Mockup({ project }: { project: Project }) {
  const screen = <PreviewSkeleton project={project} />;

  if (project.kind === "mobile") {
    return (
      <div className="absolute -bottom-16 right-8 w-[150px] rounded-[26px] border-[5px] border-white/25 bg-black shadow-2xl transition-transform duration-300 ease-out group-hover/cover:-translate-y-3 group-hover/cover:-rotate-2">
        <div className="relative h-[270px] overflow-hidden rounded-[21px]">
          <span className="absolute top-1.5 left-1/2 z-10 h-3.5 w-12 -translate-x-1/2 rounded-full bg-black" />
          <div className="h-full pt-5">{screen}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute -right-12 -bottom-8 w-[85%] overflow-hidden rounded-xl border-[5px] border-white/25 bg-black shadow-2xl transition-transform duration-300 ease-out group-hover/cover:-translate-x-2 group-hover/cover:-translate-y-2">
      <div className="flex h-6 items-center gap-1.5 border-b border-white/10 bg-neutral-900 px-2.5">
        <span className="size-2 rounded-full bg-white/25" />
        <span className="size-2 rounded-full bg-white/25" />
        <span className="size-2 rounded-full bg-white/25" />
        <span className="ml-2 h-3 w-28 rounded-full bg-white/10" />
      </div>
      <div className="relative h-[180px]">{screen}</div>
    </div>
  );
}

export function ProjectCard({ project, className, style }: { project: Project; className?: string; style?: CSSProperties }) {
  const primary = project.live ?? project.repo;
  const cover = (
    <div className="group/cover relative h-56 overflow-hidden rounded-md bg-neutral-900">
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-center transition-transform duration-300 ease-out group-hover/cover:scale-[1.03]"
        />
      ) : (
        <Mockup project={project} />
      )}
    </div>
  );

  return (
    <article className={cn("flex flex-col p-3 sm:p-4", className)} style={style}>
      {primary ? (
        <a href={primary} {...linkProps(primary)} aria-label={`Open ${project.title}`} className="block">
          {cover}
        </a>
      ) : (
        cover
      )}

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
          <p className="text-xs text-muted">{project.tagline}</p>
        </div>
        <p className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-muted">
          <span className="relative flex size-2">
            {project.status === "Live" && (
              <span className="absolute inset-0 animate-ping rounded-full bg-green-500 opacity-60" />
            )}
            <span
              className={cn("relative size-2 rounded-full", "bg-green-500")}
            />
          </span>
          {project.status}
        </p>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-sm border border-dotted border-line bg-surface px-2 py-1 text-[11px] sm:text-xs"
            >
              {tag}
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-0.5">
          {project.live && (
            <a
              href={project.live}
              {...linkProps(project.live)}
              aria-label={`${project.title} live site`}
              title="Live site"
              className="flex size-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-hover hover:text-fg"
            >
              <Globe className="size-[18px]" />
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              {...linkProps(project.repo)}
              aria-label={`${project.title} source code on GitHub`}
              title="Source code"
              className="flex size-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-hover hover:text-fg"
            >
              <BrandIcon name="github" className="size-[17px]" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

/** Two-column grid with dashed dividers between cards. */
export function ProjectGrid({ projects, animate = false }: { projects: Project[]; animate?: boolean }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      {projects.map((project, i) => (
        <ProjectCard
          key={project.slug}
          project={project}
          style={animate ? ({ "--i": i } as CSSProperties) : undefined}
          className={cn(
            "border-b border-dashed border-line last:border-b-0 md:odd:border-r",
            "md:[&:nth-last-child(2):nth-child(odd)]:border-b-0",
            animate && "pop-in",
          )}
        />
      ))}
    </div>
  );
}
