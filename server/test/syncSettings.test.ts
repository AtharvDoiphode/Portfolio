import assert from "node:assert/strict";
import { test } from "node:test";
import { syncSettings, type SettingsStore } from "../src/lib/syncSettings.js";
import { settings as seed } from "../src/seedData.js";

/** In-memory settings document; only the synced keys are exposed, like the Mongo store. */
function memoryStore(doc: Record<string, unknown> | null) {
  let writes = 0;
  const store: SettingsStore = {
    get: async () => (doc ? structuredClone({ services: doc.services, stats: doc.stats, skills: doc.skills, links: doc.links }) as never : null),
    set: async (patch) => { writes++; Object.assign(doc!, structuredClone(patch)); },
  };
  return { store, writes: () => writes };
}

const oldDoc = () => ({
  profile: { name: "Atharv" },
  photos: ["keep me"],
  skills: [{ group: "Data analytics", items: ["Excel", "Power BI (familiar)"] }],
  links: [{ _id: "l", g: "IG", hue: 300, name: "ProductMotion AI", sub: "Instagram", href: "https://www.instagram.com/productmotionai" }],
  services: [{ _id: "x", glyph: "▶", hue: 300, title: "AI videos for brands", short: "AI", desc: "old" }],
  stats: [{ _id: "y", value: "4", label: "old" }],
});
const input = { services: seed.services, stats: seed.stats, skills: seed.skills, links: seed.links };

test("dry run lists the changed keys, shows old vs new and writes nothing", async () => {
  const doc = oldDoc();
  const mem = memoryStore(doc);
  const r = await syncSettings(mem.store, input, { dryRun: true });
  assert.deepEqual(r.changed, ["services", "stats", "skills", "links"]);
  assert.equal(mem.writes(), 0);
  assert.equal(r.old.services[0].title, "AI videos for brands");
  assert.equal(r.old.links[0].name, "ProductMotion AI");
  assert.deepEqual(r.next.stats.map((s) => s.value), ["8.28", "8", "2", "3"]);
  assert.equal(r.next.skills.length, 6);
  assert.deepEqual(r.next.links.map((l) => l.name), ["GitHub", "LinkedIn", "NailedItBro", "NailedItBro Instagram", "Rulio", "Moneyville"]);
  assert.deepEqual(doc, oldDoc()); // untouched
});

test("only keys that differ are reported", async () => {
  const doc = { ...oldDoc(), services: structuredClone(seed.services), stats: structuredClone(seed.stats) };
  const r = await syncSettings(memoryStore(doc).store, input, { dryRun: true });
  assert.deepEqual(r.changed, ["skills", "links"]);
});

test("real run replaces only the synced keys; a second run is a no-op", async () => {
  const doc = oldDoc();
  const mem = memoryStore(doc);
  await syncSettings(mem.store, input);
  assert.equal(mem.writes(), 1);
  assert.deepEqual(doc.profile, oldDoc().profile);
  assert.deepEqual(doc.photos, oldDoc().photos);
  assert.equal(doc.services.length, 3);
  assert.equal(doc.skills.length, 6);
  assert.deepEqual((await syncSettings(mem.store, input)).changed, []);
  assert.equal(mem.writes(), 1);
});

test("seed links are clean https URLs and none point to retired accounts", () => {
  for (const l of seed.links) {
    assert.ok(l.href.startsWith("https://"), l.name);
    assert.doesNotMatch(l.href + l.name, /productmotion|weblinq|johnfitness|youtube/i, l.name);
    assert.doesNotMatch(l.href, /[?&](utm_\w+|si|bqrl|jplx)=/i, `${l.name} has a tracking param`);
  }
});

test("rejects a non-https link before writing", async () => {
  const mem = memoryStore(oldDoc());
  for (const href of ["http://example.com", "/resume.pdf"]) {
    const bad = { ...input, links: [{ g: "GH", hue: -1, name: "Bad", sub: "", href }] };
    await assert.rejects(syncSettings(mem.store, bad), /https/);
  }
  assert.equal(mem.writes(), 0);
});

test("rejects invalid seed content before writing", async () => {
  const mem = memoryStore(oldDoc());
  const bad = { ...input, services: [{ glyph: "toolong", hue: 25, title: "x", short: "x", desc: "x" }] };
  await assert.rejects(syncSettings(mem.store, bad));
  assert.equal(mem.writes(), 0);
});

test("refuses to run when there is no settings document", async () => {
  await assert.rejects(syncSettings(memoryStore(null).store, input), /npm run seed/);
});
