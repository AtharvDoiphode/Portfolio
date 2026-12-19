/**
 * Brings the Projects collection in line with seedData.ts without wiping anything else.
 *   npm run sync-projects -- --dry-run   -> prints what would change, writes nothing
 *   npm run sync-projects                -> upserts by slug, deletes only retired projects, refreshes the site
 * Settings, Messages and Resume are never read or written.
 */
import mongoose from "mongoose";
import { env } from "./env.js";
import { revalidateSite } from "./lib/revalidate.js";
import { syncProjects, type ProjectStore, type StoredProject } from "./lib/syncProjects.js";
import { Project } from "./models/Project.js";
import { projects } from "./seedData.js";

const dryRun = process.argv.includes("--dry-run");

const mongoStore: ProjectStore = {
  list: async () => (await Project.find().lean()).map((p) => ({ ...p, id: String(p._id) }) as unknown as StoredProject),
  insert: async (docs) => { await Project.insertMany(docs); },
  update: async (id, set) => { await Project.updateOne({ _id: id }, { $set: set }, { runValidators: true }); },
  remove: async (ids) => { await Project.deleteMany({ _id: { $in: ids } }); },
};

async function main() {
  await mongoose.connect(env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
  const r = await syncProjects(mongoStore, projects, { dryRun });
  const show = (label: string, list: string[]) => console.log(`${label} (${list.length})${list.length ? ":\n  - " + list.join("\n  - ") : ""}`);
  console.log(dryRun ? "DRY RUN: nothing was written.\n" : "");
  show(dryRun ? "Would insert" : "Inserted", r.inserted);
  show(dryRun ? "Would update" : "Updated", r.updated);
  show(dryRun ? "Would delete" : "Deleted", r.deleted);
  console.log(`Unchanged (${r.unchanged.length})`);
  if (!dryRun) {
    await revalidateSite();
    console.log("\nAsked the site to refresh.");
  }
  await mongoose.disconnect();
}

main().catch((e) => { console.error("Sync failed:", e.message); process.exit(1); });
