import assert from "node:assert/strict";
import { test } from "node:test";
import { syncSettings, type SettingsStore } from "../src/lib/syncSettings.js";
import { settings as seed } from "../src/seedData.js";

/** In-memory settings document; only services/stats are exposed, like the Mongo store. */
function memoryStore(doc: Record<string, unknown> | null) {
  let writes = 0;
  const store: SettingsStore = {
    get: async () => (doc ? structuredClone({ services: doc.services, stats: doc.stats }) as never : null),
    set: async (patch) => { writes++; Object.assign(doc!, structuredClone(patch)); },
  };
  return { store, writes: () => writes };
}

const oldDoc = () => ({
  profile: { name: "Atharv" },
  links: [{ name: "GitHub" }],
  skills: [{ group: "Languages", items: ["Python"] }],
  services: [{ _id: "x", glyph: "▶", hue: 300, title: "AI videos for brands", short: "AI", desc: "old" }],
  stats: [{ _id: "y", value: "4", label: "old" }],
});
const input = { services: seed.services, stats: seed.stats };

test("dry run shows old vs new and writes nothing", async () => {
  const doc = oldDoc();
  const mem = memoryStore(doc);
  const r = await syncSettings(mem.store, input, { dryRun: true });
  assert.equal(r.changed, true);
  assert.equal(mem.writes(), 0);
  assert.equal(r.old.services[0].title, "AI videos for brands");
  assert.equal(r.next.services.length, 3);
  assert.deepEqual(r.next.stats.map((s) => s.value), ["8.28", "8", "2", "3"]);
  assert.deepEqual(doc, oldDoc()); // untouched
});

test("real run replaces only services and stats; a second run is a no-op", async () => {
  const doc = oldDoc();
  const mem = memoryStore(doc);
  await syncSettings(mem.store, input);
  assert.equal(mem.writes(), 1);
  assert.deepEqual(doc.profile, oldDoc().profile);
  assert.deepEqual(doc.links, oldDoc().links);
  assert.deepEqual(doc.skills, oldDoc().skills);
  assert.equal(doc.services.length, 3);
  assert.equal((await syncSettings(mem.store, input)).changed, false);
  assert.equal(mem.writes(), 1);
});

test("rejects invalid seed content before writing", async () => {
  const mem = memoryStore(oldDoc());
  const bad = { services: [{ glyph: "toolong", hue: 25, title: "x", short: "x", desc: "x" }], stats: [] };
  await assert.rejects(syncSettings(mem.store, bad));
  assert.equal(mem.writes(), 0);
});

test("refuses to run when there is no settings document", async () => {
  await assert.rejects(syncSettings(memoryStore(null).store, input), /npm run seed/);
});
