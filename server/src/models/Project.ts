import { Schema, model } from "mongoose";
import { z } from "zod";

export const CATEGORIES = ["Projects", "Designs", "Client Work", "YouTube"] as const;
export const RENAMED_CATEGORIES: Record<string, (typeof CATEGORIES)[number]> = { Websites: "Projects" }; // sync-projects moves these
export type Category = (typeof CATEGORIES)[number];
export const OLD_CATEGORIES = ["AI Videos", "Excel", "Research"] as const; // retired; npm run sync-projects deletes these
export const STATUSES = ["live", "building", "concept", "github"] as const;
export type Status = (typeof STATUSES)[number];

/** https:// links only (no http:, javascript:, data: or protocol-relative //host). */
const isHttps = (v: string) => {
  try {
    return new URL(v).protocol === "https:" && !/\s/.test(v);
  } catch {
    return false;
  }
};
const httpsUrl = z.string().trim().max(500).refine((v) => v === "" || isHttps(v), "Must be an https:// link");
/** A cover is an uploaded (https) image or a bundled screenshot in client/public/work. */
const coverUrl = z.string().trim().max(500).refine((v) => v === "" || isHttps(v) || /^\/work\/[\w.-]+\.(png|jpe?g|webp)$/i.test(v), "Must be an https:// link or /work/<file>.png|jpg|webp");

export const projectSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(120),
  cat: z.enum(CATEGORIES),
  status: z.enum(STATUSES).default("live"),
  statusLabel: z.string().trim().max(20).default(""), // overrides the pill text, e.g. "In delivery"
  desc: z.string().trim().max(200).default(""),
  long: z.string().trim().max(2000).default(""),
  tags: z.array(z.string().trim().min(1).max(30)).max(10).default([]),
  liveUrl: httpsUrl.default(""),
  liveLabel: z.string().trim().max(40).default(""),
  codeUrl: httpsUrl.default(""),
  codeLabel: z.string().trim().max(40).default(""),
  ph: z.string().trim().max(80).default(""),
  coverUrl: coverUrl.default(""),
  videoUrl: httpsUrl.default(""),
  featured: z.boolean().default(false),
  published: z.boolean().default(false),
});
export type ProjectInput = z.infer<typeof projectSchema>;

const ProjectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    slug: { type: String, required: true, unique: true },
    cat: { type: String, enum: CATEGORIES, required: true },
    status: { type: String, enum: STATUSES, default: "live" },
    statusLabel: { type: String, default: "", maxlength: 20 },
    desc: { type: String, default: "", maxlength: 200 },
    long: { type: String, default: "", maxlength: 2000 },
    tags: { type: [String], default: [] },
    liveUrl: { type: String, default: "" },
    liveLabel: { type: String, default: "" },
    codeUrl: { type: String, default: "" },
    codeLabel: { type: String, default: "" },
    ph: { type: String, default: "" }, // caption shown on the striped placeholder until a cover is uploaded
    coverUrl: { type: String, default: "" },
    videoUrl: { type: String, default: "" },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_doc, ret: Record<string, unknown>) => {
        delete ret._id;
        return ret;
      },
    },
  },
);

export const Project = model("Project", ProjectSchema);
