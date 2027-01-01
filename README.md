# LiamTheMo Portfolio

Personal portfolio website for **Liam Mo**: one page that shows what has been built, followed by experience and education.

**Live site:** https://liamthemo.com

`v2.00` preserves the site before the first portfolio revamp, and `v3.03` preserves the multi-page dark version before the v3.04 one-page redesign. Neither should be rewritten.

## Git workflow

This repository uses version branches as stable major branches.

- Major branches are `main` and branches matching `vX.XX`.
- Never implement work directly on a major branch.
- Create a minor working branch from the current major branch for every feature, fix, cleanup, or documentation task.
- Complete and validate the work on the minor branch, then merge it back into the same major branch.
- Minor branches must not introduce deployment triggers that can deploy from the minor branch.
- Production deployment is managed by Cloudflare's automatic Git integration from `main`; GitHub Actions must not deploy.
- When a phase is complete, the next phase begins from a new major branch with the version incremented by `0.01`.

Example:

```text
v3.04
  └─ fix/v3.04-some-change
       └─ merge back into v3.04

v3.04 validated
  └─ merge v3.04 into main for Cloudflare production deployment

Future editor/CMS development begins on a new minor branch from v4.00
```

## Stack

| Concern | Technology |
| --- | --- |
| Framework | Next.js 16, App Router |
| UI | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Hosting | Cloudflare Workers |
| Adapter | `@opennextjs/cloudflare` |
| Worker tooling | Wrangler 4 |
| CI | GitHub Actions |
| Production deployment | Cloudflare automatic Git integration → Cloudflare Workers |
| Security scanning | CodeQL, npm audit, Dependabot |

## Local development

Node.js 22.19 or newer is required (pinned for Cloudflare in `.node-version`).

```bash
npm install
npm run dev
```

Useful validation commands:

```bash
npm run lint
npm run test:unit
npm run check:links:remote # optional external HTTP check; requires internet access
npm run build
npx tsc --noEmit
npm run build:worker
```

`npm run build` must remain the normal Next.js production build (`next build`). OpenNext invokes that script internally when creating the Worker artifact.

`npm run build:worker` runs the OpenNext adapter and generates `.open-next/`, including `.open-next/worker.js` and `.open-next/assets`.

Browser regression and automated WCAG 2.0–2.2 AA checks are run in a version-branch CI job using pinned Chromium and axe-core. The job tests mobile, tablet, and desktop widths and uploads responsive screenshots and local load-timing baselines. To run it locally after a production build, install the pinned test-only Playwright dependency (`npm install --no-save --package-lock=false playwright@1.56.1 @axe-core/playwright@4.13.0`), install Chromium (`npx playwright install chromium`), then run `npm run smoke:browser`. The resulting `artifacts/browser-smoke/` directory is generated and must not be committed.

For a local Cloudflare/OpenNext preview:

```bash
npm run preview
```

## Project structure

```text
src/app/          The page, metadata, sitemap and share image
src/components/   ProjectRow
src/data/         Projects, experience, education and contact links
public/work/      Project screenshots
```

To add a project, add an entry to `src/data/projects.ts` and drop its screenshots in `public/work/`.

## Deployment

Production deployment is managed by Cloudflare's automatic Git integration from `main`.

### Deployment workflow

Cloudflare's automatic Git integration is the only production deployment path. GitHub Actions must never deploy or publish production. The repository currently has only CI validation and CodeQL workflows; neither deploys. CI also runs dependency-free Node unit regression tests for the portfolio content, plus a Chromium responsive smoke job.

For Cloudflare Workers Builds, set the build command to `npm run build:worker` and the deploy command to `npx opennextjs-cloudflare deploy`. A plain `npm run build` only creates the Next.js output; deployment requires the OpenNext Worker output first.

### Pull-request validation

`.github/workflows/ci.yml` runs for pull requests targeting permanent version branches matching `vX.XX` only. It installs dependencies, runs a production dependency audit, lints, generates Cloudflare types, builds the OpenNext Worker, and typechecks. It never runs on `main` or deploys.

### Version branches

Branches such as `v2.01`, `v2.12`, `v3.00`, and later versions are permanent development/release milestones. They do not automatically deploy to production. Production changes are released only when intentionally merged/pushed to `main`.

Production releases are deployed automatically by Cloudflare when changes are merged into `main`. Version branches and minor working branches must not deploy to production.

## Public-repository security

This repository is intentionally public, so source code must never be treated as a secret boundary.

- `.env*`, `.dev.vars*`, private keys, Wrangler local state, and build output are ignored by Git.
- Cloudflare credentials are never committed.
- `wrangler.jsonc` preserves dashboard-managed non-secret variables during deployments.
- GitHub Actions validation workflows use explicit least-privilege permissions and immutable action SHAs.
- CodeQL scans only permanent version branches; it never runs on `main`.
- Dependabot checks npm and GitHub Actions dependencies weekly.
- CI blocks pull requests with high/critical production dependency audit findings.
- Baseline browser security headers are applied globally through Next.js.
- See [`SECURITY.md`](./SECURITY.md) for private vulnerability-reporting guidance.

Repository-level branch rules, secret scanning/push protection, private vulnerability reporting, and GitHub Actions allow-list policies are defense-in-depth settings that should also be enabled in GitHub where available.

## License

Copyright © 2026 Liam Mo. All rights reserved.

This repository and its contents are proprietary. Unauthorized copying, modification, distribution, or use of this source code is prohibited.
