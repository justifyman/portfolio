import { Band } from "@/components/section";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer>
      <Band />
      <div className="flex flex-col items-center justify-between gap-1 px-3 py-6 text-xs text-muted sm:flex-row sm:px-4">
        <p>
          built by <span className="font-semibold text-fg">{site.name}</span>
        </p>
        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
}
