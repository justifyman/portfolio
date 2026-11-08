# Justify — Portfolio

Next.js 16 · React 19 · Tailwind CSS 4 · TypeScript

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Editing content

| What | File |
| --- | --- |
| Name, role, bio, avatar, socials | `src/data/site.ts` |
| Projects (dummy for now) | `src/data/projects.ts` |
| Tech stack | `src/data/stack.ts` |
| Brand icons | `src/lib/brand-icons.ts` (Simple Icons paths) |

**Projects:** set `kind` to `"web"` (browser mockup) or `"mobile"` (phone mockup).
Drop a screenshot in `public/projects/` and set `image: "/projects/name.png"` to show it inside the mockup.
`featured: true` puts a project on the home page (first 4). Remove `live` / `repo` to hide those buttons.

**Adding a tech icon:** grab the path from https://simpleicons.org and add an entry to `src/lib/brand-icons.ts`.

## Features

- **Theme toggle**: light/dark with a circular reveal (View Transitions API). Follows the OS until you pick one,
  then remembers it. No flash on load, and it syncs across tabs.
- **View counter**: `/api/views`. Counts a visitor at most once every 12 hours.
  Works out of the box with the free Abacus API. For a permanent counter you own, add Upstash Redis
  (free tier, or Vercel Marketplace → Upstash) and set `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`
  (Vercel's `KV_REST_API_*` names also work).
- **GitHub activity**: `/api/github` pulls your last year of contributions (cached for 1 hour).
  Set `GITHUB_TOKEN` (a fine-grained token with no extra permissions) to use the official GitHub API.
- Filterable tech stack and projects, mobile menu, copy-email button, reduced-motion support.

## Deploy

Push to GitHub and import the repo on https://vercel.com/new. No config needed.
Update `url` in `src/data/site.ts` to your final domain.
