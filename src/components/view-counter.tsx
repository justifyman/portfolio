"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { cn } from "@/lib/utils";

const LAST_COUNTED_KEY = "views:last-counted";
/** A returning visitor only counts as a new view after this long. */
const COUNT_WINDOW_MS = 12 * 60 * 60 * 1000;

// Shared across mounts so React Strict Mode and client navigations
// never count the same visit twice.
let request: Promise<number | null> | null = null;

function loadViews(): Promise<number | null> {
  if (request) return request;

  let shouldCount = true;
  try {
    const last = Number(localStorage.getItem(LAST_COUNTED_KEY));
    if (last && Date.now() - last < COUNT_WINDOW_MS) shouldCount = false;
  } catch {}

  request = fetch("/api/views", { method: shouldCount ? "POST" : "GET", cache: "no-store" })
    .then((res) => (res.ok ? res.json() : null))
    .then((data: { views?: number | null } | null) => {
      if (typeof data?.views !== "number") return null;
      if (shouldCount) {
        try {
          localStorage.setItem(LAST_COUNTED_KEY, String(Date.now()));
        } catch {}
      }
      return data.views;
    })
    .catch(() => null)
    .then((views) => {
      if (views === null) request = null; // allow a retry on the next mount
      return views;
    });

  return request;
}

function useCountUp(target: number | null, duration = 1100) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (target === null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || target === 0) {
      setValue(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      setValue(Math.round(target * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);
  return value;
}

export function ViewCounter({ className }: { className?: string }) {
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [views, setViews] = useState<number | null>(null);
  const shown = useCountUp(views);

  useEffect(() => {
    let alive = true;
    loadViews().then((v) => {
      if (!alive) return;
      setViews(v);
      setState(v === null ? "error" : "ready");
    });
    return () => {
      alive = false;
    };
  }, []);

  const label =
    state === "ready"
      ? `${views!.toLocaleString()} profile view${views === 1 ? "" : "s"}`
      : state === "error"
        ? "View count unavailable"
        : "Loading views";

  return (
    <div
      title={label}
      aria-label={label}
      role="status"
      className={cn(
        "inline-flex h-7 cursor-default items-center gap-1.5 rounded-md border border-dashed border-line bg-surface px-2 text-muted",
        className,
      )}
    >
      <Eye className="size-3.5 shrink-0" aria-hidden />
      <span
        aria-hidden
        className={cn(
          "min-w-[2ch] font-mono text-xs tabular-nums sm:text-[13px]",
          state === "loading" && "animate-pulse",
        )}
      >
        {state === "ready" ? shown.toLocaleString() : state === "error" ? "—" : "···"}
      </span>
    </div>
  );
}
