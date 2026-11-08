"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { site } from "@/data/site";

export function Cta() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  return (
    <div className="flex flex-col items-center px-3 py-12 text-center sm:px-4">
      <p className="max-w-md text-sm text-muted sm:text-base">
        Got an idea, a project, or just want to say hi? My inbox is always open and I reply fast.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <a
          href={`mailto:${site.email}`}
          className="group flex h-10 items-center gap-2 rounded-md bg-fg px-4 text-sm font-medium text-bg transition-transform active:scale-[0.98]"
        >
          Say hello
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="flex h-10 cursor-pointer items-center gap-2 rounded-md border border-dashed border-line bg-surface px-4 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-fg"
          aria-live="polite"
        >
          {copied ? <Check className="size-4 text-green-500" /> : <Copy className="size-4" />}
          {copied ? "Copied!" : "Copy email"}
        </button>
      </div>
    </div>
  );
}
