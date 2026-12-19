import assert from "node:assert/strict";
import { test } from "node:test";
import { isRetired, syncProjects, type ProjectStore, type StoredProject } from "../src/lib/syncProjects.js";
import { projectSchema } from "../src/models/Project.js";
import { projects as seed, type SeedProject } from "../src/seedData.js";

/** In-memory store that records every write. */
function memoryStore(rows: StoredProject[]) {
  const writes: string[] = [];
  let data = rows.map((r) => ({ ...r }));
  const store: ProjectStore = {
    list: async () => data.map((r) => ({ ...r })),
    insert: async (docs) => { writes.push(`insert ${docs.length}`); data.push(...docs.map((d) => ({ ...d, id: d.slug }))); },
    update: async (id, set) => { writes.push(`update ${id}`); data = data.map((r) => (r.id === id ? { ...r, ...set } : r)); },
    remove: async (ids) => { writes.push(`remove ${ids.length}`); data = data.filter((r) => !ids.includes(r.id)); },
  };
  return { store, writes, rows: () => data };
}

const peerlearn = seed.find((p) => p.title === "PeerLearn")!;
const existing = (): StoredProject[] => [
  { id: "1", slug: "peerlearn", title: "PeerLearn", cat: "Websites", desc: "old text", order: 9 },
  { id: "2", slug: "cutpro", title: "CutPro", cat: "Websites" },
  { id: "3", slug: "john-s-journey", title: "John's Journey", cat: "AI Videos" },
  { id: "4", slug: "personal-habit-tracker", title: "Personal habit tracker", cat: "Excel" },
  { id: "5", slug: "energy-aware-droo", title: "Energy-Aware DROO", cat: "Research" },
  { id: "6", slug: "my-own-thing", title: "My own thing", cat: "Designs" }, // added in /admin: must survive
  { id: "7", slug: "side-site", title: "Side site", cat: "Websites" }, // added in /admin under the old name: moves to Projects
];

test("dry run reports inserts, updates and deletes but writes nothing", async () => {
  const mem = memoryStore(existing());
  const r = await syncProjects(mem.store, seed, { dryRun: true });
  assert.deepEqual(mem.writes, []);
  assert.equal(mem.rows().length, 7);
  assert.equal(r.inserted.length, seed.length - 1);
  assert.deepEqual(r.updated, ["PeerLearn", "Side site (Websites → Projects)"]);
  assert.deepEqual(r.deleted.sort(), ["CutPro (Websites)", "Energy-Aware DROO (Research)", "John's Journey (AI Videos)", "Personal habit tracker (Excel)"]);
});

test("real run upserts by slug, deletes only retired projects, keeps others", async () => {
  const mem = memoryStore(existing());
  await syncProjects(mem.store, seed);
  const titles = mem.rows().map((r) => r.title);
  assert.equal(mem.rows().length, seed.length + 2);
  assert.ok(titles.includes("My own thing"));
  assert.equal(mem.rows().find((r) => r.slug === "side-site")!.cat, "Projects");
  assert.equal(mem.rows().find((r) => r.slug === "peerlearn")!.cat, "Projects");
  assert.ok(!titles.includes("CutPro"));
  assert.equal(mem.rows().find((r) => r.slug === "peerlearn")!.desc, peerlearn.desc);
  // running again changes nothing
  const again = await syncProjects(mem.store, seed);
  assert.equal(again.inserted.length + again.updated.length + again.deleted.length, 0);
});

test("isRetired matches old categories and retired titles", () => {
  assert.ok(isRetired({ title: "Anything", cat: "Excel" }));
  assert.ok(isRetired({ title: "Business client tracker", cat: "Websites" }));
  assert.ok(!isRetired({ title: "Oya Kekars", cat: "Projects" })); // back on the site
  assert.ok(!isRetired({ title: "VCONAGRO", cat: "Client Work" }));
});

test("an existing Oya Kekars row is updated, not deleted", async () => {
  const mem = memoryStore([{ id: "o", slug: "oya-kekars", title: "Oya Kekars", cat: "Websites" }]);
  const r = await syncProjects(mem.store, seed);
  assert.deepEqual(r.deleted, []);
  assert.ok(r.updated.includes("Oya Kekars"));
  const oya = mem.rows().find((p) => p.slug === "oya-kekars")!;
  assert.equal(oya.cat, "Projects");
  assert.equal(oya.status, "github");
});

test("seed data fits the rules: valid schema, short desc, max 4 tags", () => {
  for (const p of seed as SeedProject[]) {
    assert.equal(projectSchema.safeParse(p).success, true, p.title);
    assert.ok(p.desc.split(/\s+/).length <= 8, `desc too long: ${p.title}`);
    assert.ok(p.tags.length <= 4, `too many tags: ${p.title}`);
  }
});
