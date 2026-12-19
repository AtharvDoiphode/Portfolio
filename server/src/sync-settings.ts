/**
 * Copies settings.services, stats, skills and links from seedData.ts into the database. Nothing else is touched.
 *   npm run sync-settings -- --dry-run   -> prints old vs new, writes nothing
 *   npm run sync-settings                -> writes, then refreshes the site
 */
import mongoose from "mongoose";
import { env } from "./env.js";
import { revalidateSite } from "./lib/revalidate.js";
import { SYNCED_KEYS, syncSettings, type SettingsStore, type SyncedSettings } from "./lib/syncSettings.js";
import { Settings } from "./models/Settings.js";
import { settings } from "./seedData.js";

const dryRun = process.argv.includes("--dry-run");

const mongoStore: SettingsStore = {
  // Mongoose types stored fields as nullable; syncSettings only reads them to show and compare.
  get: async () => (await Settings.findOne({ key: "main" }).select(SYNCED_KEYS.join(" ")).lean()) as Partial<SyncedSettings> | null,
  set: async (patch) => { await Settings.updateOne({ key: "main" }, { $set: { services: patch.services, stats: patch.stats, skills: patch.skills, links: patch.links } }); },
};

const show = (title: string, rows: object[]) => console.log(`  ${title}:\n${rows.map((r) => "    " + JSON.stringify(r)).join("\n") || "    (none)"}`);

async function main() {
  await mongoose.connect(env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
  const r = await syncSettings(mongoStore, { services: settings.services, stats: settings.stats, skills: settings.skills, links: settings.links }, { dryRun });
  console.log(dryRun ? "DRY RUN: nothing was written.\n" : "");
  if (!r.changed.length) console.log("Already up to date.");
  for (const k of r.changed) {
    console.log(`\n=== ${k}\nOLD`);
    show(k, r.old[k]);
    console.log("NEW");
    show(k, r.next[k]);
  }
  if (r.changed.length && !dryRun) {
    await revalidateSite();
    console.log(`\nUpdated ${r.changed.join(", ")}. Asked the site to refresh.`);
  }
  await mongoose.disconnect();
}

main().catch((e) => { console.error("Sync failed:", e.message); process.exit(1); });
