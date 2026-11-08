"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home", match: (p: string) => p === "/" },
  { href: "/projects", label: "Projects", match: (p: string) => p.startsWith("/projects") },
  { href: "/#stack", label: "Stack", match: () => false },
  { href: "/#contact", label: "Contact", match: () => false },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on navigation and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-dashed border-line bg-bg/85 backdrop-blur-md">
      <nav className="relative mx-auto flex h-12 w-full max-w-[800px] items-center justify-between border-x border-dashed border-line px-3 sm:px-4">
        <Link href="/" className="font-serif text-[28px] leading-none" aria-label={`${site.name}, home`}>
          {site.name}
        </Link>

        <div className="flex items-center gap-1">
          <ul className="mr-3 hidden items-center gap-5 text-sm md:flex">
            {links.map((link) => {
              const active = link.match(pathname);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative py-1 transition-colors duration-200",
                      active ? "font-semibold text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute -bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-fg" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <ThemeToggle />

          <span aria-hidden className="mx-1 h-5 w-px bg-line md:hidden" />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex size-9 cursor-pointer items-center justify-center rounded-md text-fg transition-colors hover:bg-surface-hover md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={cn(
            "absolute inset-x-[-1px] top-12 grid border-x border-b border-dashed border-line bg-bg transition-[grid-template-rows,opacity] duration-300 md:hidden",
            open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] border-b-0 opacity-0",
          )}
        >
          <ul className="overflow-hidden">
            {links.map((link) => {
              const active = link.match(pathname);
              return (
                <li key={link.href} className="border-t border-dashed border-line first:border-t-0">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    tabIndex={open ? 0 : -1}
                    className={cn(
                      "flex items-center justify-between px-4 py-3 text-sm transition-colors",
                      active ? "font-semibold text-fg" : "text-muted hover:bg-surface hover:text-fg",
                    )}
                  >
                    {link.label}
                    {active && <span className="size-1.5 rounded-full bg-fg" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
