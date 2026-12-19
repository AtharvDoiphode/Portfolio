// Static content, plus the fallback for what the API serves (see lib/site.ts).

export const chip = (h: number) => `oklch(0.8 0.12 ${h})`;
export const C = { coral: chip(25), lilac: chip(300), green: chip(150), yellow: chip(85), blue: chip(250) };

export const SITE = {
  name: "Atharv Doiphode",
  email: "doiphodeatharva750@gmail.com",
  location: "Pune, India",
  resume: "/resume.pdf",
  links: {
    github: "https://github.com/AtharvDoiphode",
    linkedin: "https://linkedin.com/in/atharv-doiphode-07045125a",
  },
};

export const heroPhrases = [
  "Building websites that bring in customers",
  "Designing CRM dashboards for real businesses",
  "Co-founding NailedItBro with a team of 4",
  "Telling stories on YouTube with code-made animation",
];

export const introText = "Full-Stack Developer · Co-founder, NailedItBro";

export const services = [
  { n: "01", glyph: "</>", chip: C.coral, title: "Full-stack web apps", short: "Web Apps", desc: "Next.js, Node and MongoDB, built and shipped." },
  { n: "02", glyph: "▦", chip: C.green, title: "Dashboards & internal tools", short: "Dashboards", desc: "CRMs that track clients, leads and income." },
  { n: "03", glyph: "◐", chip: C.lilac, title: "UI/UX design", short: "UI/UX", desc: "From Figma to code, pixel-true." },
];

export const roles = [
  { n: "01", word: "DEVELOPER", lines: ["DEVELOPER"], chip: C.coral },
  { n: "02", word: "DESIGNER", lines: ["DESIGNER"], chip: C.lilac },
  { n: "03", word: "CO-FOUNDER", lines: ["CO-FOUNDER"], chip: C.green },
  { n: "04", word: "CREATOR", lines: ["CREATOR"], chip: C.yellow },
];

// Badge back side (static: the badge no longer reads the admin Services labels).
export const hireCard = [
  { glyph: "</>", chip: C.coral, label: "Open to", value: "SDE / Full-Stack roles" },
  { glyph: "▶", chip: C.lilac, label: "Stack", value: "TypeScript · React · Next.js · Node · MongoDB" },
  { glyph: "▦", chip: C.green, label: "Now", value: "Co-founder, NailedItBro (team of 4)" },
  { glyph: "@", chip: C.yellow, label: "Based", value: "Pune, India · open to remote" },
];

export const barcode = [2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 1, 3, 2, 1, 4, 1, 1, 2, 1, 3, 1, 2, 1, 1, 3, 1, 2, 2];

// Only real numbers. `to` is what the counter ends on.
export const stats = [
  { to: 8.28, decimals: 2, suffix: "", label: "CGPA in B.Tech Computer Science Engineering, VIIT Pune" },
  { to: 8, decimals: 0, suffix: "", label: "live sites shipped: SpeakUp, RepoMap, NailedItBro, Aamrai and more" },
  { to: 2, decimals: 0, suffix: "", label: "client projects: Aamrai (live) and VCONAGRO (in delivery)" },
  { to: 3, decimals: 0, suffix: "", label: "YouTube channels I run: Rulio, Kiko Knows, Moneyville" },
];

export const tools = ["Next.js", "React", "TypeScript", "Node.js", "Express", "MongoDB", "Supabase", "Tailwind", "Framer Motion", "Figma", "Vercel", "Python"];
export const toolDots = [C.coral, C.lilac, C.green, C.yellow];

export type Category = "Projects" | "Designs" | "Client Work" | "YouTube";
export const categories: Category[] = ["Projects", "Designs", "Client Work", "YouTube"];

export type Status = "live" | "building" | "concept" | "github";
export const statusMeta: Record<Status, { label: string; dot: string }> = {
  live: { label: "Live", dot: C.green },
  building: { label: "In building", dot: C.yellow },
  concept: { label: "Concept", dot: C.lilac },
  github: { label: "On GitHub", dot: "#A9A3B5" }, // grey
};

const stripe = (a: string, b: string) => `repeating-linear-gradient(135deg,${a} 0 1px,${b} 1px 10px)`;
export const covers: Record<Category, string> = {
  Projects: stripe("#E9C9B9", "#F2D9CC"), // coral
  Designs: stripe("#D5C8F0", "#E3D9F6"), // lilac
  "Client Work": stripe("#BFE3CB", "#D3EDDB"), // green
  YouTube: stripe("#EADBA6", "#F2E7BF"), // yellow
};

export interface ProjectLink { label: string; href: string }
export interface Project {
  id: string;
  cat: Category;
  status: Status;
  statusLabel?: string; // overrides the pill text, e.g. "In delivery"
  title: string;
  desc: string;
  tags: string[];
  ph: string; // placeholder caption until a real cover is uploaded
  long: string;
  links: ProjectLink[]; // first = primary button, second = outline button
  coverUrl?: string; // uploaded from /admin, else the bundled default below
  coverPos?: string; // CSS background-position for the 4:3 crop of a bundled default
  videoUrl?: string;
  featured?: boolean;
}

// Shown until a photo is uploaded in /admin (an upload always wins).
export const defaultPhotos = {
  photoUrl: "/images/badge-headshot.jpg",
  introPhotoUrl: "/images/intro-portrait.jpg",
  aboutPhotoUrl: "/images/about-seated.jpg",
};

// Bundled project covers, keyed by project title, shown until a cover is uploaded in /admin.
export const defaultCovers: Record<string, { url: string; pos?: string }> = {
  PeerLearn: { url: "/images/projects/peerlearn.png" },
};

/** Fills in the bundled cover for a project that has no uploaded one. */
export const withDefaultCover = (p: Project): Project => {
  if (p.coverUrl) return p;
  const d = defaultCovers[p.title];
  return d ? { ...p, coverUrl: d.url, coverPos: d.pos } : p;
};

// Mirrors server/src/seedData.ts, in the same order.
export const projects: Project[] = [
  {
    id: "peerlearn", cat: "Projects", status: "github", title: "PeerLearn", featured: true,
    desc: "Real-time learning rooms with chat and video.",
    long: "Socket.IO chat, WebRTC video calls and JWT auth on MongoDB.",
    tags: ["Socket.IO", "WebRTC", "JWT", "MongoDB"], ph: "session room screenshot",
    links: [{ label: "View code", href: "https://github.com/AtharvDoiphode/peerlearn" }],
  },
  {
    id: "speakup-ai-english-tutor", cat: "Projects", status: "live", title: "SpeakUp: AI English Tutor", featured: true, coverUrl: "/work/speakup.webp",
    desc: "AI tutor that corrects grammar while you speak.",
    long: "Speaking, grammar, essay checking and read-aloud coaching in one app. Built for my family with login and a real backend.",
    tags: ["Next.js", "Node.js", "MongoDB", "AI"], ph: "app screenshot",
    links: [{ label: "Visit site", href: "https://speakup-kfcg.onrender.com" }, { label: "View code", href: "https://github.com/AtharvDoiphode/speakup" }],
  },
  {
    id: "repomap", cat: "Projects", status: "live", title: "RepoMap", coverUrl: "/work/repomap.webp",
    desc: "Visual map of any GitHub repo.",
    long: "Visual map of any GitHub repo.",
    tags: ["Next.js", "GitHub API", "Vercel"], ph: "repo map screenshot",
    links: [{ label: "Visit site", href: "https://repomap-eta.vercel.app" }, { label: "View code", href: "https://github.com/AtharvDoiphode/Repomap" }],
  },
  {
    id: "naileditbro-website", cat: "Projects", status: "live", title: "NailedItBro website", coverUrl: "/work/nailedit.webp",
    desc: "Studio site for the agency I co-founded.",
    long: "Landing site for NailedItBro, a 4-founder digital studio building websites, apps and automation.",
    tags: ["Next.js", "Framer Motion", "Branding"], ph: "site screenshot",
    links: [{ label: "Visit site", href: "https://www.naileditbro.com" }],
  },
  {
    id: "naileditbro-crm", cat: "Projects", status: "live", title: "NailedItBro CRM", featured: true, coverUrl: "/work/crm.webp",
    desc: "Internal CRM for leads, clients and income.",
    long: "Built for our 4-founder studio: leads, clients, projects and finance with an equal income split. Private login for the team.",
    tags: ["Next.js", "MongoDB", "Auth", "Dashboard"], ph: "dashboard screenshot",
    links: [{ label: "Team login", href: "https://crm.naileditbro.com" }],
  },
  {
    id: "oya-kekars", cat: "Projects", status: "github", title: "Oya Kekars", coverUrl: "/work/oyakekars.webp",
    desc: "Bakery store with WhatsApp ordering and admin.",
    long: "Bakery store with WhatsApp ordering and admin.",
    tags: ["Next.js", "MongoDB", "JWT", "WhatsApp"], ph: "store screenshot",
    links: [{ label: "View code", href: "https://github.com/AtharvDoiphode/OYA-KEKARS-" }],
  },
  {
    id: "ai-thumbnail-generator", cat: "Projects", status: "github", title: "AI Thumbnail Generator", coverUrl: "/work/thumbnail.webp",
    desc: "Generates YouTube thumbnails from a prompt.",
    long: "Generates YouTube thumbnails from a prompt.",
    tags: ["Python", "AI"], ph: "generated thumbnail",
    links: [{ label: "View code", href: "https://github.com/AtharvDoiphode/ai-thumbnail-generator" }],
  },
  {
    id: "weather-now", cat: "Projects", status: "github", title: "Weather Now", coverUrl: "/work/weather.webp",
    desc: "Live weather app with a Gradio UI.",
    long: "Live weather app with a Gradio UI.",
    tags: ["Python", "Gradio", "API"], ph: "app screenshot",
    links: [{ label: "View code", href: "https://github.com/AtharvDoiphode/weather-now-gradio-app" }],
  },
  {
    id: "carto", cat: "Projects", status: "building", title: "Carto", coverUrl: "/work/carto.webp",
    desc: "Multi-stop trip planner with group expense split.",
    long: "Multi-stop trip planner with group expense split.",
    tags: ["MERN", "Maps"], ph: "in progress",
    links: [],
  },
  {
    id: "stickman-video-engine", cat: "Projects", status: "building", title: "Stickman Video Engine", coverUrl: "/work/stickman.webp",
    desc: "Renders stickman videos from a written script.",
    long: "Renders stickman videos from a written script.",
    tags: ["Node.js", "Video", "Automation"], ph: "rendered frame",
    links: [{ label: "View code", href: "https://github.com/AtharvDoiphode/stickman-video-engine" }],
  },
  {
    id: "rao-textile", cat: "Designs", status: "concept", title: "Rao Textile",
    desc: "Website concept for a textile factory outlet.",
    long: "Website concept for a textile factory outlet.",
    tags: [], ph: "design preview",
    links: [{ label: "Visit site", href: "https://rao-textiles-demo.vercel.app" }, { label: "View code", href: "https://github.com/AtharvDoiphode/Rao_textiles-demo" }],
  },
  {
    id: "little-house", cat: "Designs", status: "concept", title: "Little House", coverUrl: "/work/littlehouse.webp",
    desc: "Website concept designed for a local business.",
    long: "Website concept designed for a local business.",
    tags: [], ph: "design preview",
    links: [{ label: "Visit site", href: "https://the-little-house-design.vercel.app" }, { label: "View code", href: "https://github.com/AtharvDoiphode/The-little-house-design-" }],
  },
  {
    id: "aamrai", cat: "Client Work", status: "live", title: "Aamrai", featured: true, coverUrl: "/work/aamrai.webp",
    desc: "Restaurant site for an Indian kitchen in Tennessee.",
    long: "Restaurant site for an Indian kitchen in Tennessee.",
    tags: ["Next.js", "Framer Motion"], ph: "site screenshot",
    links: [{ label: "Visit site", href: "https://aamrai-kappa.vercel.app" }],
  },
  {
    id: "vconagro", cat: "Client Work", status: "building", statusLabel: "In delivery", title: "VCONAGRO", coverUrl: "/work/vconagro.webp",
    desc: "Irrigation brand product site in 3 languages.",
    long: "Vijay Agro Industries, Solapur. Products, a crop guide, one-tap call and WhatsApp, English/Hindi/Marathi, and an admin panel so the client never touches code.",
    tags: ["Next.js", "Supabase", "Admin", "i18n"], ph: "site screenshot",
    links: [],
  },
  {
    id: "rulio", cat: "YouTube", status: "live", title: "Rulio", featured: true, coverUrl: "/work/rulio.webp",
    desc: "Animated story Shorts made in code and Roblox.",
    long: "Animated story Shorts made in code and Roblox.",
    tags: [], ph: "Short still · 9:16",
    links: [{ label: "Watch on YouTube", href: "https://youtube.com/@rulio.stories" }],
  },
  {
    id: "kiko-knows", cat: "YouTube", status: "live", title: "Kiko Knows", coverUrl: "/work/kiko.webp",
    desc: "Fun-facts Shorts with an original lip-synced mascot.",
    long: "Fun-facts Shorts with an original lip-synced mascot.",
    tags: [], ph: "Short still · 9:16",
    links: [{ label: "Watch on YouTube", href: "https://www.youtube.com/channel/UCbwBb0MHl037QB2C0wRJdAQ" }],
  },
  {
    id: "moneyville", cat: "YouTube", status: "live", title: "Moneyville", coverUrl: "/work/moneyville.webp",
    desc: "Money stories for beginners, as animated reels.",
    long: "Money stories for beginners, as animated reels.",
    tags: [], ph: "reel still · 9:16",
    links: [{ label: "Watch on YouTube", href: "https://youtube.com/@moneyville17" }],
  },
];

// Mirrors the résumé (public/resume.pdf), newest first.
export const experience = [
  { when: "2026 – now", org: "NailedItBro", title: "Co-founder", desc: "Co-founded a 4-person digital studio. Built our studio website and the internal CRM the team uses for leads, clients, projects and finance.", dot: C.lilac },
  { when: "2026 – now", org: "Freelance", title: "Full-stack developer", desc: "Client websites: Aamrai, a restaurant site (live), and VCONAGRO, a 3-language product site with an admin panel on Supabase (in delivery). Earlier: Oya Kekars bakery store with WhatsApp ordering.", dot: C.coral },
  { when: "2026 – now", org: "YouTube", title: "Creator & tooling", desc: "Run 3 channels (Rulio, Kiko Knows, Moneyville) with code-made animation. Building Stickman Video Engine to render videos from a script.", dot: C.blue },
  { when: "Feb – May 2026", org: "Mobile edge computing", title: "Research internship", desc: "Built an energy-aware extension of the DROO deep reinforcement learning algorithm. Tested on 30,000 wireless channel samples at ~0.03 s per channel, and compared against GA, ACO and DQN.", dot: C.yellow },
  { when: "2026", org: "VIIT, Pune", title: "B.Tech, Computer Science Engineering", desc: "Vishwakarma Institute of Information Technology. CGPA 8.28.", dot: C.green },
];

// Fallback when the API is down; the live list is edited in /admin > Settings.
// An item ending in "(familiar)" renders with a dashed outline, matching the résumé's "Familiar:" notes.
export const skills = [
  { group: "Languages", items: ["Java", "Python", "JavaScript (ES6+)", "TypeScript", "SQL", "HTML5 / CSS3"] },
  { group: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS", "Bootstrap", "Framer Motion"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT auth", "Socket.IO", "WebRTC"] },
  { group: "Databases", items: ["MongoDB", "Supabase (Postgres)", "MySQL"] },
  { group: "AI / ML", items: ["PyTorch", "Deep reinforcement learning", "Prompt engineering", "AI video generation", "Scikit-learn (familiar)"] },
  { group: "Data analytics", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn (familiar)", "Power BI (familiar)"] },
  { group: "Tools & deployment", items: ["Git", "GitHub", "Postman", "Vercel", "Render", "Cloudinary", "Figma", "Excel", "Docker (familiar)"] },
  { group: "AI tools", items: ["Claude Code", "Claude", "ChatGPT", "Gemini", "Google Flow"] },
];

// PDFs live in public/certificates. `verify` is the issuer's public check page, where one exists.
export interface Certificate { title: string; issuer: string; via?: string; date: string; file: string; verify?: string; c: string }
export const certificates: Certificate[] = [
  { title: "Fundamentals of Deep Learning", issuer: "NVIDIA", via: "Deep Learning Institute", date: "Certificate of competency", file: "/certificates/nvidia-deep-learning.pdf", c: C.green },
  { title: "Introduction to Containers with Docker, Kubernetes & OpenShift", issuer: "IBM", via: "Coursera", date: "Apr 2025", file: "/certificates/ibm-docker-kubernetes.pdf", verify: "https://coursera.org/verify/C16HCPOA9P4I", c: C.blue },
  { title: "Django Application Development with SQL and Databases", issuer: "IBM", via: "Coursera", date: "Apr 2025", file: "/certificates/ibm-django-sql.pdf", verify: "https://coursera.org/verify/FEEGIKJIRQAE", c: C.blue },
  { title: "Python for Data Science, AI & Development", issuer: "IBM", via: "Coursera", date: "Mar 2025", file: "/certificates/ibm-python-data-science.pdf", verify: "https://coursera.org/verify/JPJJ7I1YE0IA", c: C.blue },
  { title: "Getting Started with Git and GitHub", issuer: "IBM", via: "Coursera", date: "Feb 2025", file: "/certificates/ibm-git-github.pdf", verify: "https://coursera.org/verify/BPGTN7A2IPMQ", c: C.blue },
  { title: "Introduction to HTML, CSS & JavaScript", issuer: "IBM", via: "Coursera", date: "Feb 2025", file: "/certificates/ibm-html-css-js.pdf", verify: "https://coursera.org/verify/U9Y5BV1N23AK", c: C.blue },
  { title: "Introduction to Cloud Computing", issuer: "IBM", via: "Coursera", date: "Jan 2025", file: "/certificates/ibm-cloud-computing.pdf", verify: "https://coursera.org/verify/WGJ799R5M8CM", c: C.blue },
  { title: "Introduction to Software Engineering", issuer: "IBM", via: "Coursera", date: "Jan 2025", file: "/certificates/ibm-software-engineering.pdf", verify: "https://coursera.org/verify/9B23T9SZTXHQ", c: C.blue },
  { title: "TensorFlow 2.0: Deep Learning and Artificial Intelligence", issuer: "Udemy", via: "24 hours", date: "Apr 2024", file: "/certificates/udemy-tensorflow.pdf", verify: "https://ude.my/UC-e515b84f-e312-44de-afb1-447094ed124b", c: C.coral },
  { title: "Introduction to Packet Tracer", issuer: "Cisco", via: "Networking Academy", date: "Jul 2024", file: "/certificates/cisco-packet-tracer.pdf", c: C.lilac },
];

export const learning = [
  { title: "System design", sub: "Scaling, caching and architecture", level: 1 },
  { title: "AWS", sub: "EC2, S3, Lambda and deployment", level: 1 },
  { title: "Docker & Kubernetes", sub: "Containers and orchestration", level: 2 },
];

export const aboutBullets = [
  { t: "B.Tech in Computer Science Engineering from VIIT, Pune, CGPA 8.28.", c: C.green },
  { t: "Co-founder of NailedItBro, a 4-person digital studio.", c: C.lilac },
  { t: "I ship full-stack apps end to end: SpeakUp, RepoMap, a team CRM and client sites.", c: C.coral },
  { t: "Research internship on energy-aware task offloading for mobile edge computing (deep RL).", c: C.yellow },
  { t: "Run 3 YouTube channels with animation built in code.", c: C.blue },
];

export const findMe = [
  { name: "GitHub", sub: "Code and projects", g: "GH", c: "#F7F3F5", href: SITE.links.github },
  { name: "LinkedIn", sub: "Experience and updates", g: "in", c: C.blue, href: SITE.links.linkedin },
  { name: "NailedItBro", sub: "Studio I co-founded", g: "NB", c: C.coral, href: "https://www.naileditbro.com" },
  { name: "NailedItBro Instagram", sub: "Instagram · studio updates", g: "IG", c: C.lilac, href: "https://www.instagram.com/nailedit.bro/" },
  { name: "Rulio", sub: "Instagram · animated stories", g: "IG", c: C.yellow, href: "https://www.instagram.com/rulio.stories/" },
  { name: "Moneyville", sub: "Instagram · money stories", g: "IG", c: C.green, href: "https://www.instagram.com/moneyville17/" },
];

export const needOptions = ["Website", "App or CRM dashboard", "UI/UX design", "YouTube animation", "Something else"];
