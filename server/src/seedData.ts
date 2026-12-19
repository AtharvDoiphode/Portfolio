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
    { glyph: "</>", hue: 25, title: "Websites for businesses", short: "Websites & Apps", desc: "Fast, mobile-first sites with booking, ordering and an admin panel you can run yourself." },
    { glyph: "▦", hue: 300, title: "Apps & CRM dashboards", short: "CRM Dashboards", desc: "Internal tools for leads, clients and income, with a private login for your team." },
    { glyph: "◐", hue: 150, title: "UI/UX design", short: "UI/UX Design", desc: "Figma designs and clickable prototypes before a line of code is written." },
    { glyph: "▶", hue: 85, title: "YouTube animation", short: "YouTube", desc: "Animated Shorts and story channels, built in code." },
  ],
  // From the résumé. An item ending in "(familiar)" shows with a dashed outline on the site.
  skills: [
    { group: "Languages", items: ["Java", "Python", "JavaScript (ES6+)", "TypeScript", "SQL", "HTML5 / CSS3"] },
    { group: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS", "Bootstrap", "Framer Motion"] },
    { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT auth", "Socket.IO", "WebRTC"] },
    { group: "Databases", items: ["MongoDB", "MySQL"] },
    { group: "AI / ML", items: ["PyTorch", "Deep reinforcement learning", "Prompt engineering", "Scikit-learn (familiar)"] },
    { group: "Data analytics", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn (familiar)", "Power BI (familiar)"] },
    { group: "Tools & deployment", items: ["Git", "GitHub", "Postman", "Vercel", "Cloudinary", "Figma", "Docker (familiar)"] },
    { group: "AI tools", items: ["Claude", "ChatGPT", "Gemini", "Google Flow"] },
  ],
  // Only real numbers.
  stats: [
    { value: "8.28", label: "CGPA in B.Tech Computer Science Engineering, VIIT Pune" },
    { value: "3", label: "full-stack apps built: SpeakUp, NailedItBro CRM and PeerLearn" },
    { value: "30k", label: "wireless channel samples tested in my DROO research" },
    { value: "4", label: "freelance clients in my first month" },
  ],
  links: [
    { g: "GH", hue: -1, name: "GitHub", sub: "Code and projects", href: "https://github.com/atharvdoiphode" },
    { g: "in", hue: 250, name: "LinkedIn", sub: "Experience and updates", href: "https://linkedin.com/in/atharv-doiphode-07045125a" },
    { g: "YT", hue: 300, name: "Rulio", sub: "YouTube · animated stories", href: "https://www.youtube.com/@rulio.stories" },
    { g: "YT", hue: 85, name: "Kiko Knows", sub: "YouTube · fun-facts Shorts", href: "https://www.youtube.com/@kikoknowsfacts" },
    { g: "↗", hue: 25, name: "NailedItBro", sub: "The studio I co-founded", href: "https://naileditbro.com" },
  ],
};

export type SeedProject = {
  title: string; cat: Category; status: Status; desc: string; long: string; tags: string[]; ph: string;
  liveUrl: string; liveLabel: string; codeUrl: string; codeLabel: string; coverUrl: string; featured: boolean;
};

const site = (url: string) => ({ liveUrl: url, liveLabel: url ? "Visit site" : "" });
const code = (url: string) => ({ codeUrl: url, codeLabel: url ? "View code" : "" });
const channel = (url: string) => ({ liveUrl: url, liveLabel: url ? "Watch on YouTube" : "" });
const none = { liveUrl: "", liveLabel: "", codeUrl: "", codeLabel: "" };

// TODO links are left empty on purpose: fill them here (then run sync-projects) or in /admin.
// Order matters: it is the order inside each tab, after featured projects.
export const projects: SeedProject[] = [
  // Websites
  { title: "SpeakUp: AI English Tutor", cat: "Websites", status: "live", featured: true, coverUrl: "", ph: "app screenshot",
    desc: "AI tutor that corrects grammar while you speak.",
    long: "Speaking, grammar, essay checking and read-aloud coaching in one app. Built for my family with login and a real backend.",
    tags: ["Next.js", "Node.js", "MongoDB", "AI"], ...none, ...site("") /* TODO liveUrl */ },
  { title: "NailedItBro CRM", cat: "Websites", status: "live", featured: true, coverUrl: "/work/crm.png", ph: "dashboard screenshot",
    desc: "Internal CRM for leads, clients and income.",
    long: "Built for our 4-founder studio: leads, clients, projects and finance with an equal income split. Private login for the team.",
    tags: ["Next.js", "MongoDB", "Auth", "Dashboard"], ...none /* login-only, no public link */ },
  { title: "NailedItBro website", cat: "Websites", status: "live", featured: false, coverUrl: "/work/nailedit.png", ph: "site screenshot",
    desc: "Studio site for the agency I co-founded.",
    long: "Landing site for NailedItBro, a 4-founder digital studio building websites, apps and automation.",
    tags: ["Next.js", "Framer Motion", "Branding"], ...none, ...site("https://naileditbro.com") },
  { title: "RepoMap", cat: "Websites", status: "live", featured: false, coverUrl: "", ph: "repo map screenshot",
    desc: "Visual map of any GitHub repo.", long: "",
    tags: ["Next.js", "GitHub API", "Vercel"], ...none, ...site("https://repomap-eta.vercel.app") },
  { title: "AI Thumbnail Generator", cat: "Websites", status: "live", featured: false, coverUrl: "", ph: "generated thumbnail",
    desc: "Generates YouTube thumbnails from a prompt.", long: "",
    tags: ["Python", "AI"], ...none, ...code("https://github.com/AtharvDoiphode/ai-thumbnail-generator") },
  { title: "PeerLearn", cat: "Websites", status: "live", featured: false, coverUrl: "", ph: "session room screenshot",
    desc: "Real-time learning rooms with chat and video.",
    long: "Socket.IO chat, WebRTC video calls and JWT auth on MongoDB.",
    tags: ["Socket.IO", "WebRTC", "JWT", "MongoDB"], ...none, ...code("https://github.com/AtharvDoiphode/peerlearn") },
  { title: "Weather Now", cat: "Websites", status: "live", featured: false, coverUrl: "", ph: "app screenshot",
    desc: "Live weather app with a Gradio UI.", long: "",
    tags: ["Python", "Gradio", "API"], ...none, ...code("https://github.com/AtharvDoiphode/weather-now-gradio-app") },
  { title: "Carto", cat: "Websites", status: "building", featured: false, coverUrl: "", ph: "in progress",
    desc: "Multi-stop trip planner with group expense split.", long: "",
    tags: ["MERN", "Maps"], ...none },
  // Designs
  { title: "Little House", cat: "Designs", status: "concept", featured: false, coverUrl: "", ph: "design preview",
    desc: "Website concept designed for a local business.", long: "",
    tags: [], ...none, ...site("") /* TODO liveUrl */ },
  { title: "Rao Textile", cat: "Designs", status: "concept", featured: false, coverUrl: "", ph: "design preview",
    desc: "Website concept for a textile factory outlet.", long: "",
    tags: [], ...none, ...site("") /* TODO liveUrl */ },
  // Client work
  { title: "VCONAGRO", cat: "Client Work", status: "live", featured: true, coverUrl: "/work/vconagro-mobile.png", ph: "site screenshot",
    desc: "Irrigation brand product site in 3 languages.",
    long: "Vijay Agro Industries, Solapur. Products, a crop guide, one-tap call and WhatsApp, English/Hindi/Marathi, and an admin panel so the client never touches code.",
    tags: ["Next.js", "Supabase", "Admin", "i18n"], ...none, ...site("") /* TODO liveUrl */ },
  { title: "Aamrai", cat: "Client Work", status: "live", featured: true, coverUrl: "/work/aamrai.png", ph: "site screenshot",
    desc: "Restaurant site for an Indian kitchen in Tennessee.", long: "",
    tags: ["Next.js", "Framer Motion"], ...none, ...site("") /* TODO liveUrl */ },
  // YouTube
  { title: "Rulio", cat: "YouTube", status: "live", featured: true, coverUrl: "", ph: "Short still · 9:16",
    desc: "Animated story Shorts made in code and Roblox.", long: "",
    tags: [], ...none, ...channel("https://www.youtube.com/@rulio.stories") },
  { title: "Kiko Knows", cat: "YouTube", status: "live", featured: false, coverUrl: "", ph: "Short still · 9:16",
    desc: "Fun-facts Shorts with an original lip-synced mascot.", long: "",
    tags: [], ...none, ...channel("https://www.youtube.com/@kikoknowsfacts") },
  { title: "Moneyville", cat: "YouTube", status: "live", featured: false, coverUrl: "", ph: "reel still · 9:16",
    desc: "Money stories for beginners, as animated reels.", long: "",
    tags: [], ...none, ...channel("") /* TODO liveUrl: YouTube handle unknown (Instagram: moneyville17) */ },
  { title: "Stickman Video Engine", cat: "YouTube", status: "building", featured: false, coverUrl: "", ph: "rendered frame",
    desc: "Renders stickman videos from a written script.", long: "",
    tags: ["Node.js", "Video", "Automation"], ...none, ...code("") /* TODO codeUrl */ },
];
