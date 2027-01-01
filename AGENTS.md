<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# LTM-Website Agent Rules

These instructions apply to all automated coding work in this repository.

## 1. Project purpose

`LTM-Website` is Liam Mo's personal portfolio at `liamthemo.com`.

It is one page that shows proof of work: a numbered list of projects with real screenshots or code, then short experience and education lists and contact links. No filler sections, skill marquees or marketing copy. It does not list itself as a project.

## 2. Source-of-truth order

When instructions conflict, follow this order:

1. The user's current explicit request.
2. This file and `README.md`.
3. Existing implementation patterns.

Do not invent outcomes, metrics or authorship. Team projects must say they are team projects.

The future passkey-protected visual CMS/editor roadmap lives under `docs/v4.00/` and becomes authoritative only when v4.00 work begins.

## 3. Branching and versioning — mandatory

Major branches are only:

- `main`
- version branches matching `vX.XX`, such as `v2.01`

Never implement work directly on a major branch.

For every feature, fix, cleanup, refactor, or documentation task:

1. Identify the current major branch.
2. Create a new minor working branch from that exact major branch.
3. Make all changes on the minor branch.
4. Validate the work.
5. Open a pull request back into the same major branch.
6. Merge only after the requested work is complete.

Use clear minor branch names such as:

- `feat/v2.01-design-system`
- `fix/v2.01-mobile-nav`
- `chore/v2.01-repository-cleanup`
- `docs/v2.01-content-update`

Do not implement phase work directly on `main`. After a change is complete, validated, and merged into the active version branch, release that version branch to `main` for production visual verification unless the user explicitly says not to release it.

### Versions

`v2.00` and `v3.03` are snapshots of earlier designs; do not change them. The one-page redesign starts at `v3.04`. The passkey-protected visual CMS/editor is planned for `v4.00`.

## 4. Deployment ownership — mandatory

Production deployment is owned by Cloudflare's automatic Git integration.

### Production deployment

- Cloudflare's automatic Git integration deploys production from `main`.
- GitHub Actions must not deploy, publish, or otherwise update production.
- Keep deployment credentials out of GitHub Actions because Actions has no deployment role.

### Pull-request validation

`.github/workflows/ci.yml` validates pull requests targeting permanent version branches matching `vX.XX` only. It must never run for `main` or deploy.

### Version and minor branches

- Minor branches never deploy.
- Version branches are permanent development/release milestones and do not automatically deploy.
- After validated work is merged into the active version branch, merge the version branch into `main` to let Cloudflare's Git integration deploy it for visual verification.
- Treat this main release as the default final step for every completed change unless Liam explicitly says to keep the change off production.
- Production changes only when completed version work is intentionally released to `main`.

### Manual deployment

Production deployment is managed by Cloudflare's automatic Git integration. Do not add GitHub Actions deployment steps.

## 5. Workflow

Make the change, validate it, and report what still needs manual checking.

## 6. Architecture and code quality

Content belongs in `src/data/`, UI in `src/components/`. Add a project by editing data, not markup.

## 7. Design rules

- Light paper background, near-black ink, deep sunset orange accent. Tokens are in `src/app/globals.css`; use them instead of raw colours.
- Schibsted Grotesk for text, IBM Plex Mono for labels and code.
- Heavy horizontal rules between rows; no rounded cards, gradients or decorative animation.
- Screenshots must be real captures or the project's own art, never mock-ups presented as gameplay.

## 8. Accessibility

Every change must preserve or improve accessibility.

At minimum:

- semantic heading order
- keyboard-operable interactive elements
- visible focus states
- meaningful accessible names for icon-only links
- sufficient text/background contrast
- decorative graphics hidden from assistive technology where appropriate
- reduced-motion alternatives for continuous or decorative animation
- no interaction that depends only on hover

## 9. Next.js and rendering

This project uses Next.js 16 App Router and React 19.

Follow the Next.js rules at the top of this file and verify unfamiliar APIs against the installed Next.js documentation before changing routing, metadata, caching, server/client component boundaries, or request APIs.

Prefer Server Components by default. Add `"use client"` only when browser state, effects, event handlers, or client-only APIs are actually required.

Keep secrets and authenticated external API access server-side.

## 10. Cloudflare/OpenNext constraints

The deployment stack is:

- Next.js 16
- `@opennextjs/cloudflare`
- Cloudflare Workers
- Wrangler 4

Important commands:

```bash
npm run build
npm run build:worker
npm run preview
npx opennextjs-cloudflare deploy
```

Cloudflare Workers Builds must use `npm run build:worker` as its build command and `npx opennextjs-cloudflare deploy` as its deploy command. The build must produce `.open-next/worker.js` and `.open-next/assets` before deployment. Do not run a plain `next build` followed by `wrangler deploy`.

Do not expose Cloudflare secrets or GitHub tokens through `NEXT_PUBLIC_*` variables or client bundles.

## 11. Validation before merge

For code-bearing changes, run or verify the equivalent of:

```bash
npm ci
npm audit --omit=dev --audit-level=high
npm run lint
npm run cf-typegen
npm run build:worker
npx tsc --noEmit
```

The OpenNext build is the preferred CI build because it validates the Worker artifact Cloudflare will deploy. Typecheck should run after the build so generated Next.js route types exist.

Also manually review, when relevant:

- mobile layout
- desktop layout
- keyboard navigation
- focus states
- reduced motion
- external links
- route redirects
- images and alt text

Do not describe a phase as fully complete when manual validation remains; list it explicitly.

## 12. Repository hygiene

Keep the repository focused on production code, active assets, and current specifications.

- Do not commit temporary mockups to the repository root.
- Do not re-add retired planning documents.
- Remove obsolete assets when their final replacements are established.
- Keep generated build output such as `.next/` and `.open-next/` out of source control unless the repository explicitly changes that policy.
- Avoid unrelated formatting churn in task-focused changes.
