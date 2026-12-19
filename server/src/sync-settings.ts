/**
 * Copies settings.services and settings.stats from seedData.ts into the database. Nothing else is touched.
 *   npm run sync-settings -- --dry-run   -> prints old vs new, writes nothing
 *   npm run sync-settings                -> writes, then refreshes the site
 */
import mongoose from "mongoose";
import { env } from "./env.js";
import { revalidateSite } from "./lib/revalidate.js";
import { syncSettings, type ServicesAndStats, type SettingsStore } from "./lib/syncSettings.js";
import { Settings } from "./models/Settings.js";
import { settings } from "./seedData.js";

const dryRun = process.argv.includes("--dry-run");

const mongoStore: SettingsStore = {
  // Mongoose types stored fields as nullable; syncSettings only reads them to show and compare.
  get: async () => (await Settings.findOne({ key: "main" }).select("services stats").lean()) as Partial<ServicesAndStats> | null,
  set: async (patch) => { await Settings.updateOne({ key: "main" }, { $set: { services: patch.services, stats: patch.stats } }); },
};

const show = (title: string, rows: object[]) => console.log(`  ${title}:\n${rows.map((r) => "    " + JSON.stringify(r)).join("\n") || "    (none)"}`);

async function main() {
  await mongoose.connect(env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
  const r = await syncSettings(mongoStore, { services: settings.services, stats: settings.stats }, { dryRun });
  console.log(dryRun ? "DRY RUN: nothing was written.\n" : "");
  console.log("OLD");
  show("services", r.old.services);
  show("stats", r.old.stats);
  console.log("NEW");
  show("services", r.next.services);
  show("stats", r.next.stats);
  if (!r.changed) console.log("\nAlready up to date.");
  else if (!dryRun) {
    await revalidateSite();
    console.log("\nUpdated services and stats. Asked the site to refresh.");
  }
  await mongoose.disconnect();
}

main().catch((e) => { console.error("Sync failed:", e.message); process.exit(1); });
