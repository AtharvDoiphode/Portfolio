import assert from "node:assert/strict";
import { test } from "node:test";
import { projectSchema } from "../src/models/Project.js";

const base = { title: "Test project", cat: "Projects" };

test("accepts a new category and defaults status to live", () => {
  const p = projectSchema.parse({ ...base, cat: "Client Work" });
  assert.equal(p.cat, "Client Work");
  assert.equal(p.status, "live");
});

test("accepts every status", () => {
  for (const status of ["live", "building", "concept", "github"]) assert.equal(projectSchema.parse({ ...base, status }).status, status);
  assert.equal(projectSchema.safeParse({ ...base, status: "done" }).success, false);
});

test("rejects the old and renamed categories", () => {
  for (const cat of ["AI Videos", "Excel", "Research", "Websites"]) assert.equal(projectSchema.safeParse({ ...base, cat }).success, false, cat);
});

test("coverUrl allows https and bundled /work/ images only", () => {
  for (const coverUrl of ["", "https://res.cloudinary.com/x/image/upload/a.png", "/work/crm.png", "/work/a-b.webp", "/work/x.JPG"])
    assert.equal(projectSchema.safeParse({ ...base, coverUrl }).success, true, coverUrl);
  for (const coverUrl of ["javascript:alert(1)", "JAVASCRIPT:alert(1)", "data:image/png;base64,AAAA", "http://example.com/a.png",
    "//evil.com/a.png", "/work/../secret.png", "/work/a.svg", "/images/a.png", "https://exa mple.com/a.png"])
    assert.equal(projectSchema.safeParse({ ...base, coverUrl }).success, false, coverUrl);
});

test("liveUrl, codeUrl and videoUrl allow https only", () => {
  for (const field of ["liveUrl", "codeUrl", "videoUrl"]) {
    assert.equal(projectSchema.safeParse({ ...base, [field]: "https://example.com" }).success, true, field);
    for (const bad of ["javascript:alert(1)", "http://example.com", "//example.com", "/contact", "/work/a.png"])
      assert.equal(projectSchema.safeParse({ ...base, [field]: bad }).success, false, `${field}=${bad}`);
  }
});
