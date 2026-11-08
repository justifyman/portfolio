"use client";

import { useState } from "react";
import { ProjectGrid } from "@/components/project-card";
import { projects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const filters: { id: "all" | Project["kind"]; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "desktop", label: "Desktop" },
];

export function ProjectsExplorer() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const shown = filter === "all" ? projects : projects.filter((p) => p.kind === filter);

  return (
    <div className="reveal" style={{ animationDelay: "90ms" }}>
      <div role="tablist" aria-label="Filter projects" className="flex gap-1 border-b border-dashed border-line px-3 py-2 sm:px-4">
        {filters.map((f) => {
          const count = f.id === "all" ? projects.length : projects.filter((p) => p.kind === f.id).length;
          const active = f.id === filter;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.id)}
              className={cn(
                "flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-sm transition-colors",
                active ? "bg-fg text-bg" : "text-muted hover:bg-surface-hover hover:text-fg",
              )}
            >
              {f.label}
              <span className={cn("font-mono text-[10px]", active ? "text-bg/60" : "text-subtle")}>{count}</span>
            </button>
          );
        })}
      </div>
      <div key={filter}>
        <ProjectGrid projects={shown} animate />
      </div>
    </div>
  );
}
