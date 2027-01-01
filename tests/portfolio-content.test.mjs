import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { projects } from "../src/data/projects.ts";

test("every project has unique id, text and something listed as built with", () => {
  assert.equal(new Set(projects.map(({ id }) => id)).size, projects.length);
  for (const project of projects) {
    assert.match(project.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(project.title && project.kind && project.description, project.id);
    assert.ok(project.stack.length > 0, project.id);
    assert.equal(new Set(project.stack).size, project.stack.length, project.id);
  }
});

test("screenshots exist and are described; links are HTTPS", () => {
  for (const project of projects) {
    for (const { src, alt } of project.shots ?? []) {
      assert.ok(existsSync(path.join(process.cwd(), "public", src)), `Missing ${src}`);
      assert.ok(alt.length >= 12, `Missing description for ${src}`);
    }
    for (const { href } of project.links ?? []) assert.equal(new URL(href).protocol, "https:");
  }
});
