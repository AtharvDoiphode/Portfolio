import { settingsSchema } from "../models/Settings.js";

type Services = { glyph: string; hue: number; title: string; short: string; desc: string }[];
type Stats = { value: string; label: string }[];
type Skills = { group: string; items: string[] }[];
type Links = { g: string; hue: number; name: string; sub: string; href: string }[];
export type SyncedSettings = { services: Services; stats: Stats; skills: Skills; links: Links };
export const SYNCED_KEYS = ["services", "stats", "skills", "links"] as const;

/** Reads and writes only the SYNCED_KEYS of settings (MongoDB in the script, an object in tests). */
export interface SettingsStore {
  get(): Promise<Partial<SyncedSettings> | null>;
  set(patch: SyncedSettings): Promise<void>;
}

const pickSchema = settingsSchema.pick({ services: true, stats: true, skills: true, links: true });
// Compare only the fields we own (Mongo subdocuments also carry an _id).
const pick = (x: Partial<SyncedSettings>): SyncedSettings => ({
  services: (x.services ?? []).map(({ glyph, hue, title, short, desc }) => ({ glyph, hue, title, short, desc })),
  stats: (x.stats ?? []).map(({ value, label }) => ({ value, label })),
  skills: (x.skills ?? []).map(({ group, items }) => ({ group, items: [...items] })),
  links: (x.links ?? []).map(({ g, hue, name, sub, href }) => ({ g, hue, name, sub, href })),
});

export interface SettingsSyncResult { changed: SyncedKey[]; old: SyncedSettings; next: SyncedSettings }
type SyncedKey = (typeof SYNCED_KEYS)[number];

export async function syncSettings(store: SettingsStore, seed: SyncedSettings, { dryRun = false } = {}): Promise<SettingsSyncResult> {
  const next = pickSchema.parse(pick(seed)) as SyncedSettings; // throws before any write
  const bad = next.links.find((l) => !l.href.startsWith("https://"));
  if (bad) throw new Error(`Link "${bad.name}" must be an https:// URL`);
  const cur = await store.get();
  if (!cur) throw new Error('No site settings in the database yet. Run "npm run seed" first.');
  const old = pick(cur);
  const changed = SYNCED_KEYS.filter((k) => JSON.stringify(old[k]) !== JSON.stringify(next[k]));
  if (changed.length && !dryRun) await store.set(next);
  return { changed, old, next };
}
