import { OLD_CATEGORIES, RENAMED_CATEGORIES } from "../models/Project.js";
import type { SeedProject } from "../seedData.js";
import { slugify } from "./slug.js";

/** What the sync needs from storage, so it can run against MongoDB or an in-memory list (tests). */
export interface ProjectStore {
  list(): Promise<StoredProject[]>;
  insert(docs: (SeedProject & { slug: string; order: number; published: boolean })[]): Promise<void>;
  update(id: string, set: Partial<SeedProject> & { order?: number }): Promise<void>;
  remove(ids: string[]): Promise<void>;
}
export type StoredProject = Omit<Partial<SeedProject>, "cat"> & { id: string; slug: string; title: string; cat: string; order?: number }; // cat may be a retired one

// Retired projects, matched case-insensitively anywhere in the title.
const RETIRED_TITLES = ["cutpro", "productmotion ai", "john's journey", "habit tracker", "client tracker", "energy-aware droo"];
const FIELDS = ["title", "cat", "status", "statusLabel", "desc", "long", "tags", "ph", "liveUrl", "liveLabel", "codeUrl", "codeLabel", "coverUrl", "featured"] as const;

export const isRetired = (p: { title: string; cat: string }) =>
  (OLD_CATEGORIES as readonly string[]).includes(p.cat) || RETIRED_TITLES.some((t) => p.title.toLowerCase().includes(t));

export interface SyncResult { inserted: string[]; updated: string[]; unchanged: string[]; deleted: string[] }

/**
 * Upserts the seed projects by slug and deletes only retired projects (old category or retired title).
 * Any other project you added in /admin is left alone. `published` is set on insert only, so a project
 * you unpublished stays unpublished.
 */
export async function syncProjects(store: ProjectStore, seed: SeedProject[], { dryRun = false } = {}): Promise<SyncResult> {
  const existing = await store.list();
  const bySlug = new Map(existing.map((p) => [p.slug, p]));
  const seedSlugs = new Set<string>();
  const result: SyncResult = { inserted: [], updated: [], unchanged: [], deleted: [] };
  const toInsert: Parameters<ProjectStore["insert"]>[0] = [];

  for (const [order, p] of seed.entries()) {
    const slug = slugify(p.title);
    if (seedSlugs.has(slug)) throw new Error(`Two seed projects share the slug "${slug}"`);
    seedSlugs.add(slug);
    const cur = bySlug.get(slug);
    if (!cur) {
      toInsert.push({ ...p, slug, order, published: true });
      result.inserted.push(p.title);
      continue;
    }
    const set: Partial<SeedProject> & { order: number } = { order };
    let changed = cur.order !== order;
    for (const k of FIELDS) {
      if (JSON.stringify(cur[k] ?? null) !== JSON.stringify(p[k])) {
        (set as Record<string, unknown>)[k] = p[k];
        changed = true;
      }
    }
    if (!changed) { result.unchanged.push(p.title); continue; }
    result.updated.push(p.title);
    if (!dryRun) await store.update(cur.id, set);
  }

  const doomed = existing.filter((p) => !seedSlugs.has(p.slug) && isRetired(p));
  // Projects you added in /admin under a renamed category (e.g. Websites) move to the new name.
  for (const p of existing) {
    const to = RENAMED_CATEGORIES[p.cat];
    if (!to || seedSlugs.has(p.slug) || isRetired(p)) continue;
    result.updated.push(`${p.title} (${p.cat} → ${to})`);
    if (!dryRun) await store.update(p.id, { cat: to });
  }
  result.deleted = doomed.map((p) => `${p.title} (${p.cat})`);
  if (!dryRun) {
    if (toInsert.length) await store.insert(toInsert);
    if (doomed.length) await store.remove(doomed.map((p) => p.id));
  }
  return result;
}
