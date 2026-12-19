/** The content currently on the live design. Used by `npm run seed` and `npm run sync-projects`. */
import type { Category, Status } from "./models/Project.js";

export const settings = {
  key: "main",
  profile: {
    name: "Atharv Doiphode",
    headline: "Full-Stack Developer · Co-founder, NailedItBro",
    location: "Pune, India",
    email: "doiphodeatharva750@gmail.com",
    photoUrl: "",
    introPhotoUrl: "",
    aboutPhotoUrl: "",
  },
  services: [
    { glyph: "</>", hue: 25, title: "Full-stack web apps", short: "Web Apps", desc: "Next.js, Node and MongoDB, built and shipped." },
    { glyph: "▦", hue: 150, title: "Dashboards & internal tools", short: "Dashboards", desc: "CRMs that track clients, leads and income." },
    { glyph: "◐", hue: 300, title: "UI/UX design", short: "UI/UX", desc: "From Figma to code, pixel-true." },
  ],
  // An item ending in "(familiar)" shows with a dashed outline on the site.
  skills: [
    { group: "Languages", items: ["Java", "Python", "JavaScript (ES6+)", "TypeScript", "SQL", "HTML5 / CSS3"] },
    { group: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS", "Bootstrap", "Framer Motion"] },
    { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT auth", "Socket.IO", "WebRTC"] },
    { group: "Databases", items: ["MongoDB", "Supabase (Postgres)", "MySQL"] },
    { group: "AI / ML", items: ["PyTorch", "Deep reinforcement learning", "Prompt engineering", "AI video generation", "Scikit-learn (familiar)"] },
    { group: "Data analytics", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn (familiar)", "Power BI (familiar)"] },
    { group: "Tools & deployment", items: ["Git", "GitHub", "Postman", "Vercel", "Render", "Cloudinary", "Figma", "Excel", "Docker (familiar)"] },
    { group: "AI tools", items: ["Claude Code", "Claude", "ChatGPT", "Gemini", "Google Flow"] },
  ],
  // Only real numbers.
  stats: [
    { value: "8.28", label: "CGPA in B.Tech Computer Science Engineering, VIIT Pune" },
    { value: "8", label: "live sites shipped: SpeakUp, RepoMap, NailedItBro, Aamrai and more" },
    { value: "2", label: "client projects: Aamrai (live) and VCONAGRO (in delivery)" },
    { value: "3", label: "YouTube channels I run: Rulio, Kiko Knows, Moneyville" },
  ],
  // https only. GH / in / NailedItBro also feed the About buttons and footer icons.
  links: [
    { g: "GH", hue: -1, name: "GitHub", sub: "Code and projects", href: "https://github.com/AtharvDoiphode" },
    { g: "in", hue: 250, name: "LinkedIn", sub: "Experience and updates", href: "https://linkedin.com/in/atharv-doiphode-07045125a" },
    { g: "NB", hue: 25, name: "NailedItBro", sub: "Studio I co-founded", href: "https://www.naileditbro.com" },
    { g: "IG", hue: 300, name: "NailedItBro Instagram", sub: "Instagram · studio updates", href: "https://www.instagram.com/nailedit.bro/" },
    { g: "IG", hue: 85, name: "Rulio", sub: "Instagram · animated stories", href: "https://www.instagram.com/rulio.stories/" },
    { g: "IG", hue: 150, name: "Moneyville", sub: "Instagram · money stories", href: "https://www.instagram.com/moneyville17/" },
  ],
};

export type SeedProject = {
  title: string; cat: Category; status: Status; statusLabel: string; desc: string; long: string; tags: string[]; ph: string;
  liveUrl: string; liveLabel: string; codeUrl: string; codeLabel: string; coverUrl: string; featured: boolean;
};

const site = (url: string) => ({ liveUrl: url, liveLabel: url ? "Visit site" : "" });
const code = (url: string) => ({ codeUrl: url, codeLabel: url ? "View code" : "" });
const channel = (url: string) => ({ liveUrl: url, liveLabel: url ? "Watch on YouTube" : "" });
const none = { liveUrl: "", liveLabel: "", codeUrl: "", codeLabel: "", statusLabel: "" }; // no links, default pill text

// Order matters: it is the order inside each tab.
export const projects: SeedProject[] = [
  // Projects
  { title: "PeerLearn", cat: "Projects", status: "github", featured: true, coverUrl: "", ph: "session room screenshot",
    desc: "Real-time learning rooms with chat and video.",
    long: "Socket.IO chat, WebRTC video calls and JWT auth on MongoDB.",
    tags: ["Socket.IO", "WebRTC", "JWT", "MongoDB"], ...none, ...code("https://github.com/AtharvDoiphode/peerlearn") },
  { title: "SpeakUp: AI English Tutor", cat: "Projects", status: "live", featured: true, coverUrl: "/work/speakup.webp", ph: "app screenshot",
    desc: "AI tutor that corrects grammar while you speak.",
    long: "Speaking, grammar, essay checking and read-aloud coaching in one app. Built for my family with login and a real backend.",
    tags: ["Next.js", "Node.js", "MongoDB", "AI"], ...none, ...site("https://speakup-kfcg.onrender.com"), ...code("https://github.com/AtharvDoiphode/speakup") },
  { title: "RepoMap", cat: "Projects", status: "live", featured: false, coverUrl: "/work/repomap.webp", ph: "repo map screenshot",
    desc: "Visual map of any GitHub repo.", long: "",
    tags: ["Next.js", "GitHub API", "Vercel"], ...none, ...site("https://repomap-eta.vercel.app"), ...code("https://github.com/AtharvDoiphode/Repomap") },
  { title: "NailedItBro website", cat: "Projects", status: "live", featured: false, coverUrl: "/work/nailedit.webp", ph: "site screenshot",
    desc: "Studio site for the agency I co-founded.",
    long: "Landing site for NailedItBro, a 4-founder digital studio building websites, apps and automation.",
    tags: ["Next.js", "Framer Motion", "Branding"], ...none, ...site("https://www.naileditbro.com") },
  { title: "NailedItBro CRM", cat: "Projects", status: "live", featured: true, coverUrl: "/work/crm.webp", ph: "dashboard screenshot",
    desc: "Internal CRM for leads, clients and income.",
    long: "Built for our 4-founder studio: leads, clients, projects and finance with an equal income split. Private login for the team.",
    tags: ["Next.js", "MongoDB", "Auth", "Dashboard"], ...none, liveUrl: "https://crm.naileditbro.com", liveLabel: "Team login" },
  { title: "Oya Kekars", cat: "Projects", status: "github", featured: false, coverUrl: "/work/oyakekars.webp", ph: "store screenshot",
    desc: "Bakery store with WhatsApp ordering and admin.", long: "",
    tags: ["Next.js", "MongoDB", "JWT", "WhatsApp"], ...none, ...code("https://github.com/AtharvDoiphode/OYA-KEKARS-") },
  { title: "AI Thumbnail Generator", cat: "Projects", status: "github", featured: false, coverUrl: "/work/thumbnail.webp", ph: "generated thumbnail",
    desc: "Generates YouTube thumbnails from a prompt.", long: "",
    tags: ["Python", "AI"], ...none, ...code("https://github.com/AtharvDoiphode/ai-thumbnail-generator") },
  { title: "Weather Now", cat: "Projects", status: "github", featured: false, coverUrl: "/work/weather.webp", ph: "app screenshot",
    desc: "Live weather app with a Gradio UI.", long: "",
    tags: ["Python", "Gradio", "API"], ...none, ...code("https://github.com/AtharvDoiphode/weather-now-gradio-app") },
  { title: "Carto", cat: "Projects", status: "building", featured: false, coverUrl: "/work/carto.webp", ph: "in progress",
    desc: "Multi-stop trip planner with group expense split.", long: "",
    tags: ["MERN", "Maps"], ...none },
  { title: "Stickman Video Engine", cat: "Projects", status: "building", featured: false, coverUrl: "/work/stickman.webp", ph: "rendered frame",
    desc: "Renders stickman videos from a written script.", long: "",
    tags: ["Node.js", "Video", "Automation"], ...none, ...code("https://github.com/AtharvDoiphode/stickman-video-engine") },
  // Designs
  { title: "Rao Textile", cat: "Designs", status: "concept", featured: false, coverUrl: "" /* TODO add /work/raotextile.webp */, ph: "design preview",
    desc: "Website concept for a textile factory outlet.", long: "",
    tags: [], ...none, ...site("https://rao-textiles-demo.vercel.app"), ...code("https://github.com/AtharvDoiphode/Rao_textiles-demo") },
  { title: "Little House", cat: "Designs", status: "concept", featured: false, coverUrl: "/work/littlehouse.webp", ph: "design preview",
    desc: "Website concept designed for a local business.", long: "",
    tags: [], ...none, ...site("https://the-little-house-design.vercel.app"), ...code("https://github.com/AtharvDoiphode/The-little-house-design-") },
  // Client work
  { title: "Aamrai", cat: "Client Work", status: "live", featured: true, coverUrl: "/work/aamrai.webp", ph: "site screenshot",
    desc: "Restaurant site for an Indian kitchen in Tennessee.", long: "",
    tags: ["Next.js", "Framer Motion"], ...none, ...site("https://aamrai-kappa.vercel.app") },
  { title: "VCONAGRO", cat: "Client Work", status: "building", featured: false, coverUrl: "/work/vconagro.webp", ph: "site screenshot",
    desc: "Irrigation brand product site in 3 languages.",
    long: "Vijay Agro Industries, Solapur. Products, a crop guide, one-tap call and WhatsApp, English/Hindi/Marathi, and an admin panel so the client never touches code.",
    tags: ["Next.js", "Supabase", "Admin", "i18n"], ...none, statusLabel: "In delivery" /* repo is private: no code link */ },
  // YouTube
  { title: "Rulio", cat: "YouTube", status: "live", featured: true, coverUrl: "/work/rulio.webp", ph: "Short still · 9:16",
    desc: "Animated story Shorts made in code and Roblox.", long: "",
    tags: [], ...none, ...channel("https://youtube.com/@rulio.stories") },
  { title: "Kiko Knows", cat: "YouTube", status: "live", featured: false, coverUrl: "/work/kiko.webp", ph: "Short still · 9:16",
    desc: "Fun-facts Shorts with an original lip-synced mascot.", long: "",
    tags: [], ...none, ...channel("https://www.youtube.com/channel/UCbwBb0MHl037QB2C0wRJdAQ") },
  { title: "Moneyville", cat: "YouTube", status: "live", featured: false, coverUrl: "/work/moneyville.webp", ph: "reel still · 9:16",
    desc: "Money stories for beginners, as animated reels.", long: "",
    tags: [], ...none, ...channel("https://youtube.com/@moneyville17") },
];
