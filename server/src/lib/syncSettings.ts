import { settingsSchema } from "../models/Settings.js";

type Services = { glyph: string; hue: number; title: string; short: string; desc: string }[];
type Stats = { value: string; label: string }[];
export type ServicesAndStats = { services: Services; stats: Stats };

/** Reads and writes only settings.services and settings.stats (MongoDB in the script, an object in tests). */
export interface SettingsStore {
  get(): Promise<Partial<ServicesAndStats> | null>;
  set(patch: ServicesAndStats): Promise<void>;
}

const pickSchema = settingsSchema.pick({ services: true, stats: true });
// Compare only the fields we own (Mongo subdocuments also carry an _id).
const services = (l: Services = []) => l.map(({ glyph, hue, title, short, desc }) => ({ glyph, hue, title, short, desc }));
const stats = (l: Stats = []) => l.map(({ value, label }) => ({ value, label }));

export interface SettingsSyncResult { changed: boolean; old: ServicesAndStats; next: ServicesAndStats }

export async function syncSettings(store: SettingsStore, seed: ServicesAndStats, { dryRun = false } = {}): Promise<SettingsSyncResult> {
  const next = pickSchema.parse({ services: services(seed.services), stats: stats(seed.stats) }); // throws before any write
  const cur = await store.get();
  if (!cur) throw new Error('No site settings in the database yet. Run "npm run seed" first.');
  const old = { services: services(cur.services), stats: stats(cur.stats) };
  const changed = JSON.stringify(old) !== JSON.stringify(next);
  if (changed && !dryRun) await store.set(next);
  return { changed, old, next };
}
