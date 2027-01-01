/**
 * Chromium smoke tests for the actual Next.js server.
 * Usage: npm ci; npm install --no-save --package-lock=false playwright@1.56.1;
 * npx playwright install chromium; npm run build; npm run smoke:browser
 *
 * Screenshots are saved as workflow artifacts to support visual review.
 * No credentials or data are sent to the public site: this runs locally.
 */
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { setTimeout as wait } from "node:timers/promises";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const ORIGIN = "http://127.0.0.1:3000";
const screenshots = "artifacts/browser-smoke";
const measurements = [];
const accessibilityResults = [];
const accessibilityFailures = [];
const routes = ["/"];

async function ready() {
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      const response = await fetch(ORIGIN);
      if (response.ok) return;
    } catch { /* waiting for the local Next.js server */ }
    await wait(350);
  }
  throw Error("Next.js did not start on " + ORIGIN);
}

const server = spawn("npm", ["run", "start", "--", "--hostname", "127.0.0.1", "--port", "3000"], {
  stdio: "inherit",
  detached: process.platform !== "win32",
  env: { ...process.env, NODE_ENV: "production" },
});
let browser;

try {
  await ready();
  await mkdir(screenshots, { recursive: true });
  browser = await chromium.launch({ headless: true });
  for (const [name, viewport] of Object.entries({
    mobile: { width: 375, height: 812 },
    tablet: { width: 768, height: 1024 },
    desktop: { width: 1440, height: 900 },
  })) {
    const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));

    for (const route of routes) {
      const response = await page.goto(ORIGIN + route, { waitUntil: "domcontentloaded", timeout: 30000 });
      await page.locator("h1").waitFor({ state: "visible", timeout: 15000 });
      assert.equal(response?.status(), 200, `${name} ${route} returned ${response?.status()}`);
      assert.equal(await page.locator("h1").count(), 1, `${name} ${route} does not have one h1`);
      const viewportOverflow = await page.evaluate(() =>
        document.documentElement.scrollWidth > innerWidth + 2,
      );
      assert.equal(viewportOverflow, false, `${name} ${route} has horizontal document overflow`);
      measurements.push(await page.evaluate(({ device, route }) => {
        const nav = performance.getEntriesByType("navigation")[0];
        const fcp = performance.getEntriesByName("first-contentful-paint")[0];
        return {
          device,
          route,
          note: "local CI Chromium timing, not real-user Core Web Vitals",
          ttfbMs: nav ? Math.round(nav.responseStart - nav.requestStart) : null,
          dclMs: nav ? Math.round(nav.domContentLoadedEventEnd - nav.startTime) : null,
          fcpMs: fcp ? Math.round(fcp.startTime) : null,
        };
      }, { device: name, route }));
      const axe = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const findings = axe.violations.map(({ id, impact, description, nodes }) => ({
        id, impact, description, nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
      }));
      accessibilityResults.push({ device: name, route, violations: findings });
      if (findings.length) accessibilityFailures.push({ device: name, route, findings });
      await page.screenshot({
        path: `${screenshots}/${name}-${route === "/" ? "home" : route.replaceAll("/", "-").replace(/^-/, "")}.png`,
        fullPage: true,
        animations: "disabled",
      });
    }

    // Lazy images only load once scrolled to; then every one must decode.
    for (const image of await page.locator("img").all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate((element) => element.decode());
    }
    for (const old of ["/projects", "/projects/ltm-todo-app", "/about", "/contact", "/services/websites"]) {
      await page.goto(ORIGIN + old, { waitUntil: "domcontentloaded" });
      assert.equal(new URL(page.url()).pathname, "/", `${old} did not redirect home`);
    }

    assert.deepEqual(errors, [], `${name} browser errors: ${errors.join("; ")}`);
    await context.close();
    console.log(`PASS ${name}: ${routes.length} page, images, redirects`);
  }
  await writeFile(`${screenshots}/timings.json`, JSON.stringify(measurements, null, 2) + "\n");
  await writeFile(`${screenshots}/accessibility.json`, JSON.stringify(accessibilityResults, null, 2) + "\n");
  assert.equal(accessibilityFailures.length, 0, `WCAG violations: ${JSON.stringify(accessibilityFailures).slice(0, 12000)}`);
} finally {
  if (browser) await browser.close();
  if (server.pid) {
    if (process.platform === "win32") server.kill();
    else {
      try { process.kill(-server.pid, "SIGTERM"); }
      catch { server.kill(); }
    }
  }
}
