"use client";

import { useState, type CSSProperties } from "react";
import { BrandIcon, brandVars } from "@/components/brand-icon";
import { stack, stackCategories, type StackCategory } from "@/data/stack";
import { cn } from "@/lib/utils";

type Filter = "All" | StackCategory;
const filters: Filter[] = ["All", ...stackCategories];

export function TechStack() {
  const [filter, setFilter] = useState<Filter>("All");
  const items = filter === "All" ? stack : stack.filter((item) => item.category === filter);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter tech stack"
        className="flex gap-1 overflow-x-auto border-b border-dashed border-line px-3 py-2 [scrollbar-width:none] sm:px-4"
      >
        {filters.map((f) => {
          const count = f === "All" ? stack.length : stack.filter((s) => s.category === f).length;
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f)}
              className={cn(
                "flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-sm transition-colors",
                active ? "bg-fg text-bg" : "text-muted hover:bg-surface-hover hover:text-fg",
              )}
            >
              {f}
              <span className={cn("font-mono text-[10px]", active ? "text-bg/60" : "text-subtle")}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* Re-keying on the filter replays the entrance animation */}
      <ul key={filter} className="flex flex-wrap gap-2 px-3 py-4 sm:px-4">
        {items.map((item, i) => (
          <li key={item.name} className="pop-in" style={{ "--i": i } as CSSProperties}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              style={brandVars(item.icon)}
              className="group flex items-center gap-2 rounded-md border border-dashed border-line bg-surface px-2.5 py-1.5 text-sm transition-colors hover:border-fg/25 hover:bg-surface-hover"
            >
              <BrandIcon
                name={item.icon}
                className="size-4 text-muted transition-colors duration-200 group-hover:text-(--brand-light) dark:group-hover:text-(--brand-dark)"
              />
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
