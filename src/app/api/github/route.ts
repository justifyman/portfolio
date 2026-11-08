import { NextResponse } from "next/server";
import { site } from "@/data/site";

/**
 * GitHub contributions for the last year.
 * Uses GitHub's GraphQL API when GITHUB_TOKEN is set, then falls back to a
 * public contributions API and GitHub's own contribution calendar. Successful results are cached.
 */
export const dynamic = "force-dynamic";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
type Result = { total: number; days: Day[] };

const TTL_MS = 60 * 60 * 1000;
let memo: { at: number; data: Result } | null = null;

const clampLevel = (n: number) => Math.max(0, Math.min(4, Math.round(n))) as Day["level"];

async function fromGraphql(user: string): Promise<Result> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN not set");
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    cache: "no-store",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "User-Agent": "portfolio-site" },
    body: JSON.stringify({
      query: `query($login: String!) {
        user(login: $login) {
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks { contributionDays { date contributionCount contributionLevel } }
            }
          }
        }
      }`,
      variables: { login: user },
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`github graphql ${res.status}`);
  const json = (await res.json()) as {
    errors?: { message: string }[];
    data?: {
      user?: {
        contributionsCollection: {
          contributionCalendar: {
            totalContributions: number;
            weeks: { contributionDays: { date: string; contributionCount: number; contributionLevel: string }[] }[];
          };
        };
      } | null;
    };
  };
  if (json.errors?.length) throw new Error(json.errors[0].message);
  const calendar = json.data?.user?.contributionsCollection.contributionCalendar;
  if (!calendar) throw new Error("user not found");
  const LEVEL: Record<string, Day["level"]> = {
    NONE: 0,
    FIRST_QUARTILE: 1,
    SECOND_QUARTILE: 2,
    THIRD_QUARTILE: 3,
    FOURTH_QUARTILE: 4,
  };
  const days = calendar.weeks.flatMap((w) =>
    w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount, level: LEVEL[d.contributionLevel] ?? 0 })),
  );
  return { total: calendar.totalContributions, days };
}

async function fromContributionsApi(user: string): Promise<Result> {
  const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`, {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`contributions api ${res.status}`);
  const json = (await res.json()) as { contributions?: { date: string; count: number; level: number }[] };
  if (!Array.isArray(json.contributions) || !json.contributions.length) throw new Error("no contributions");
  const days = json.contributions.map((d) => ({ date: d.date, count: d.count, level: clampLevel(d.level) }));
  return { total: days.reduce((sum, d) => sum + d.count, 0), days };
}

async function fromGithubCalendar(user: string): Promise<Result> {
  const res = await fetch(`https://github.com/users/${user}/contributions`, {
    cache: "no-store",
    headers: { "User-Agent": "portfolio-site" },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`github calendar ${res.status}`);
  const html = await res.text();

  // Counts live in <tool-tip for="contribution-day-component-X-Y">N contributions on ...</tool-tip>
  const counts = new Map<string, number>();
  for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const n = /^(\d[\d,]*)\s+contribution/i.exec(m[2].trim());
    counts.set(m[1], n ? Number(n[1].replace(/,/g, "")) : 0);
  }

  const days: Day[] = [];
  for (const m of html.matchAll(/<td\b[^>]*ContributionCalendar-day[^>]*>/g)) {
    const tag = m[0];
    const date = /data-date="(\d{4}-\d{2}-\d{2})"/.exec(tag)?.[1];
    const level = /data-level="(\d)"/.exec(tag)?.[1];
    const id = /\bid="([^"]+)"/.exec(tag)?.[1];
    if (!date) continue;
    days.push({ date, level: clampLevel(Number(level ?? 0)), count: id ? (counts.get(id) ?? 0) : 0 });
  }
  if (!days.length) throw new Error("calendar parse failed");
  days.sort((a, b) => a.date.localeCompare(b.date));
  return { total: days.reduce((sum, d) => sum + d.count, 0), days };
}

export async function GET() {
  if (memo && Date.now() - memo.at < TTL_MS) return ok(memo.data);

  const sources = [
    { name: "github graphql", load: fromGraphql },
    { name: "contributions api", load: fromContributionsApi },
    { name: "github calendar", load: fromGithubCalendar },
  ];
  for (const source of sources) {
    try {
      const data = await source.load(site.github);
      memo = { at: Date.now(), data };
      return ok(data);
    } catch (error) {
      console.warn(`[github] ${source.name} failed:`, error instanceof Error ? error.message : error);
    }
  }

  // Serve stale data rather than nothing.
  if (memo) return ok(memo.data);
  return NextResponse.json({ error: "unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
}

function ok(data: Result) {
  return NextResponse.json(data, {
    headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
  });
}
