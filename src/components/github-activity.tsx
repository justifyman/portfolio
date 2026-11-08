"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { BrandIcon } from "@/components/brand-icon";
import { cn } from "@/lib/utils";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
type Data = { total: number; days: Day[] };

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LEVELS = [
  "color-mix(in oklab, var(--line) 75%, transparent)",
  "color-mix(in oklab, var(--fg) 22%, transparent)",
  "color-mix(in oklab, var(--fg) 42%, transparent)",
  "color-mix(in oklab, var(--fg) 68%, transparent)",
  "var(--fg)",
];
const CELL = 11;
const GAP = 3;

const parse = (date: string) => {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};
const formatDate = (date: string) =>
  parse(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

/** Groups days into Sunday-first week columns, padding the first week. */
function toWeeks(days: Day[]) {
  const weeks: (Day | null)[][] = [];
  if (!days.length) return weeks;
  let week: (Day | null)[] = Array(parse(days[0].date).getUTCDay()).fill(null);
  for (const day of days) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) weeks.push([...week, ...Array(7 - week.length).fill(null)]);
  return weeks;
}

function monthLabels(weeks: (Day | null)[][]) {
  const labels: { index: number; label: string }[] = [];
  let last = -1;
  weeks.forEach((week, index) => {
    const first = week.find(Boolean);
    if (!first) return;
    const month = parse(first.date).getUTCMonth();
    if (month !== last) {
      // Skip a label squeezed into the first partial column.
      if (index > 0 || parse(first.date).getUTCDate() <= 7) labels.push({ index, label: MONTHS[month] });
      last = month;
    }
  });
  // Drop labels that would overlap the next one.
  return labels.filter((l, i) => !labels[i + 1] || labels[i + 1].index - l.index >= 3);
}

export function GithubActivity({ username }: { username: string }) {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState(false);
  const [tip, setTip] = useState<{ x: number; y: number; text: string } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    fetch("/api/github")
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((d: Data) => alive && setData(d))
      .catch(() => alive && setError(true));
    return () => {
      alive = false;
    };
  }, []);

  const weeks = useMemo(() => (data ? toWeeks(data.days) : []), [data]);
  const labels = useMemo(() => monthLabels(weeks), [weeks]);

  // On small screens, start scrolled to the most recent weeks.
  useEffect(() => {
    const el = scrollRef.current;
    if (el && data) el.scrollLeft = el.scrollWidth;
  }, [data]);

  function onPointerOver(e: PointerEvent<HTMLDivElement>) {
    const target = e.target as HTMLElement;
    const date = target.dataset.date;
    const wrap = wrapRef.current;
    if (!date || !wrap) return setTip(null);
    const count = Number(target.dataset.count);
    const cell = target.getBoundingClientRect();
    const box = wrap.getBoundingClientRect();
    setTip({
      x: cell.left - box.left + cell.width / 2,
      y: cell.top - box.top,
      text: `${count === 0 ? "No" : count} contribution${count === 1 ? "" : "s"} on ${formatDate(date)}`,
    });
  }

  const columns = data ? weeks.length : 53;
  const gridWidth = columns * (CELL + GAP) - GAP;

  return (
    <div ref={wrapRef} className="relative px-3 py-4 sm:px-4">
      <div ref={scrollRef} className="overflow-x-auto pb-1 [scrollbar-width:thin]">
        <div className="mx-auto" style={{ width: gridWidth }}>
          {/* Month labels */}
          <div className="relative mb-1.5 h-4 text-[10px] text-muted">
            {labels.map((l) => (
              <span key={l.index} className="absolute" style={{ left: l.index * (CELL + GAP) }}>
                {l.label}
              </span>
            ))}
          </div>

          {/* Grid */}
          <div
            className="flex"
            style={{ gap: GAP }}
            onPointerOver={onPointerOver}
            onPointerLeave={() => setTip(null)}
            role="img"
            aria-label={data ? `${data.total} GitHub contributions in the last year` : "Loading GitHub activity"}
          >
            {(data ? weeks : Array.from({ length: 53 }, () => Array(7).fill(null))).map((week, w) => (
              <div key={w} className="flex flex-col" style={{ gap: GAP }}>
                {week.map((day: Day | null, d: number) => (
                  <div
                    key={d}
                    data-date={day?.date}
                    data-count={day?.count}
                    className={cn("rounded-[2px]", !data && !error && "animate-pulse")}
                    style={{
                      width: CELL,
                      height: CELL,
                      background: day ? LEVELS[day.level] : data ? "transparent" : LEVELS[0],
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        {error ? (
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-fg"
          >
            <BrandIcon name="github" className="size-3.5" />
            Couldn&apos;t load activity right now. See it on GitHub
          </a>
        ) : (
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 transition-colors hover:text-fg"
          >
            <BrandIcon name="github" className="size-3.5" />
            {data ? (
              <span>
                <span className="font-semibold text-fg">{data.total.toLocaleString()}</span> contributions in the last
                year
              </span>
            ) : (
              <span className="animate-pulse">Loading contributions…</span>
            )}
          </a>
        )}
        <div className="flex items-center gap-1" aria-hidden>
          <span className="mr-1">Less</span>
          {LEVELS.map((bg, i) => (
            <span key={i} className="rounded-[2px]" style={{ width: CELL, height: CELL, background: bg }} />
          ))}
          <span className="ml-1">More</span>
        </div>
      </div>

      {tip && (
        <div
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full rounded-md bg-fg px-2 py-1 text-[11px] whitespace-nowrap text-bg shadow-lg"
          style={{ left: tip.x, top: tip.y - 6 }}
        >
          {tip.text}
        </div>
      )}
    </div>
  );
}
