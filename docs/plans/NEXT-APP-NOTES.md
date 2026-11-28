---
title: Next app — notes for the owner
description: What the Next.js app work left for a person to do or decide, collected while it was built, with the evidence for each.
---

# Next app — notes for the owner

Things the Next.js work could not finish alone, or that need a person's decision. Each one says
what was seen and what to do.

## To do

- **Browser walk of both web apps.** The build, boot-smoke and HTTP probes were run here; a
  click-through of sign-up → Mailpit verification → sign-in → every settings and platform page →
  messaging and an assistant stream → theme and locale changes was not. The checklist is in the
  plan's Verification section.
- **Push both kits' `dev` branches** and let CI run (a "Dev" PR, as before). Nothing has been pushed.

- **A local test account was created** for the HTTP checks: `next-check@loadbearing.test`, a
  verified platform admin made with `seed:dev`, in the big kit's local database only. Delete it, or
  set a password you know with `ADMIN_EMAIL=next-check@loadbearing.test ADMIN_PASSWORD=… pnpm seed:dev`.

## To decide

- **Turbopack.** The Next app builds with webpack (`--webpack`), because Turbopack does not map
  the kit's `.js` relative imports onto `.ts` sources. The cost is a slow first `next dev` compile
  (about 38 s for `/`, since the server graph is bundled). Revisit when Turbopack supports
  `extensionAlias`, or decide to drop `.js` extensions in the Next app only.

- **Public docs caching on Next.** The TanStack app sends `public, s-maxage=60` on `/docs/*` for
  a request with no credential, so a CDN can share it. Next overrides `Cache-Control` on every
  dynamic page (`private, no-cache, no-store`), even when `proxy.ts` sets it — measured with `curl -D`.
  Options: a CDN rule keyed on "no cookie" for `/docs/*`, or accept no shared caching on Next.
- **No public doc space locally.** `/docs` lists nothing and `/llms.txt` is empty in both apps, so a
  docs reading page was only checked for the 404 path. Publish one public space (`pnpm docs:publish`)
  and open `/docs/<space>` in both apps.

## Seen, not fixed

- `packages/infrastructure/tests/vector/pg-vector.store.spec.ts` — "finds text with no vector, and
  lists it as stale for the active model" fails locally: `searchText` returns an extra, older row.
  Unrelated to this work (that package only had comments changed); most likely rows left in the local
  database by an earlier run. Re-run on a fresh database to confirm.
