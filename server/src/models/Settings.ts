import { Schema, model } from "mongoose";
import { z } from "zod";

// Settings images and links: https, or a same-site path ("/x", never protocol-relative "//host").
const url = z.string().trim().max(500).refine((v) => v === "" || /^(https:\/\/|\/(?!\/))/.test(v), "Must start with https:// or /");
const s = (max: number) => z.string().trim().max(max).default("");
export const settingsSchema = z.object({
  profile: z.object({
    name: s(80), headline: s(160), location: s(80), email: s(200),
    photoUrl: url.default(""), introPhotoUrl: url.default(""), aboutPhotoUrl: url.default(""),
  }),
  services: z.array(z.object({ glyph: s(4), hue: z.number().min(0).max(360).default(25), title: s(80), short: s(80), desc: s(300) })).max(12),
  skills: z.array(z.object({ group: s(40), items: z.array(z.string().trim().min(1).max(40)).max(20) })).max(12),
  stats: z.array(z.object({ value: s(12), label: s(60) })).max(8),
  links: z.array(z.object({ g: s(4), hue: z.number().min(-1).max(360).default(250), name: s(60), sub: s(80), href: url.default("") })).max(12),
});


const clean = {
  versionKey: false,
  transform: (_doc: unknown, ret: Record<string, unknown>) => {
    delete ret._id;
    return ret;
  },
};

const SettingsSchema = new Schema(
  {
    key: { type: String, unique: true, default: "main" },
    profile: {
      name: { type: String, default: "" },
      headline: { type: String, default: "" },
      location: { type: String, default: "" },
      email: { type: String, default: "" },
      photoUrl: { type: String, default: "" }, // badge photo (3:4)
      introPhotoUrl: { type: String, default: "" }, // intro section (4:5)
      aboutPhotoUrl: { type: String, default: "" }, // about section (4:5)
    },
    services: [{ glyph: String, hue: Number, title: String, short: String, desc: String }],
    skills: [{ group: String, items: [String] }],
    stats: [{ value: String, label: String }],
    links: [{ g: String, hue: Number, name: String, sub: String, href: String }],
  },
  { timestamps: true, toJSON: clean },
);

export const Settings = model("Settings", SettingsSchema);
