import { NextResponse } from "next/server";

/**
 * Profile view counter.
 *   GET  /api/views  -> { views }  (read)
 *   POST /api/views  -> { views }  (increment, then read)
 *
 * Storage:
 *   - Upstash Redis when UPSTASH_REDIS_REST_URL / _TOKEN (or Vercel's KV_REST_API_*) are set.
 *   - Otherwise the free, keyless Abacus counter API (https://abacus.jasoncameron.dev).
 */
export const dynamic = "force-dynamic";

const NAMESPACE = (process.env.VIEWS_NAMESPACE || "justifyman-portfolio").replace(/[^a-zA-Z0-9_.-]/g, "-");
const KEY = "views";
const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

async function redis(command: string[]) {
  const res = await fetch(REDIS_URL!, {
    method: "POST",
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`Redis responded ${res.status}`);
  const data = (await res.json()) as { result?: unknown };
  return Number(data.result ?? 0) || 0;
}

async function abacus(action: "hit" | "get") {
  const res = await fetch(`https://abacus.jasoncameron.dev/${action}/${NAMESPACE}/${KEY}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (action === "get" && res.status === 404) return 0; // counter not created yet
  if (!res.ok) throw new Error(`Abacus responded ${res.status}`);
  const data = (await res.json()) as { value?: unknown };
  return Number(data.value ?? 0) || 0;
}

const useRedis = Boolean(REDIS_URL && REDIS_TOKEN);
const read = () => (useRedis ? redis(["GET", `${NAMESPACE}:${KEY}`]) : abacus("get"));
const increment = () => (useRedis ? redis(["INCR", `${NAMESPACE}:${KEY}`]) : abacus("hit"));

function respond(views: number | null, status = 200) {
  return NextResponse.json({ views }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET() {
  try {
    return respond(await read());
  } catch (error) {
    console.error("[views] read failed:", error);
    return respond(null, 503);
  }
}

export async function POST() {
  try {
    return respond(await increment());
  } catch (error) {
    console.error("[views] increment failed:", error);
    return respond(null, 503);
  }
}
