import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A dashed horizontal line that bleeds to both edges of the screen. */
export function Rule({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("relative h-0", className)}>
      <div className="absolute top-0 left-1/2 w-screen -translate-x-1/2 border-t border-dashed border-line" />
    </div>
  );
}

/** A thin hatched band that separates sections, edge to edge. */
export function Band({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("relative h-5", className)}>
      <div className="hatch absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 border-y border-dashed border-line" />
    </div>
  );
}

type SectionProps = {
  id?: string;
  title: string;
  action?: ReactNode;
  children: ReactNode;
  index?: number;
  className?: string;
};

/** A titled section with a full-bleed rule under its heading. */
export function Section({ id, title, action, children, index = 0, className }: SectionProps) {
  return (
    <section id={id} className={cn("reveal", className)} style={{ "--i": index } as CSSProperties}>
      <div className="flex h-12 items-center justify-between px-3 sm:px-4">
        <h2 className="font-serif text-[30px] leading-none">{title}</h2>
        {action}
      </div>
      <Rule />
      {children}
    </section>
  );
}
