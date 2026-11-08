import { ArrowUpRight, Mail } from "lucide-react";
import { BrandIcon, brandVars } from "@/components/brand-icon";
import { socials } from "@/data/site";

export function ContactLinks() {
  return (
    <ul className="grid grid-cols-4">
      {socials.map((social) => (
        <li key={social.label} className="border-r border-dashed border-line last:border-r-0">
          <a
            href={social.href}
            {...(social.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={`${social.label}: ${social.handle}`}
            title={social.handle}
            style={social.icon === "mail" ? undefined : brandVars(social.icon)}
            className="group flex h-20 items-center justify-center gap-3 px-3 transition-colors duration-200 hover:bg-surface md:justify-start"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border-2 border-line bg-surface text-fg transition-colors duration-200 group-hover:border-fg/25 group-hover:text-(--brand-light) dark:group-hover:text-(--brand-dark)">
              {social.icon === "mail" ? (
                <Mail className="size-[18px]" strokeWidth={2.2} />
              ) : (
                <BrandIcon name={social.icon} className="size-[18px]" />
              )}
            </span>
            <span className="hidden min-w-0 flex-1 md:block">
              <span className="flex items-center gap-1 text-sm font-medium">
                {social.label}
                <ArrowUpRight className="size-3.5 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
              </span>
              <span className="block truncate text-xs text-muted">{social.handle}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
