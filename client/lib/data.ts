// Static content, plus the fallback for what the API serves (see lib/site.ts).

export const chip = (h: number) => `oklch(0.8 0.12 ${h})`;
export const C = { coral: chip(25), lilac: chip(300), green: chip(150), yellow: chip(85), blue: chip(250) };

export const SITE = {
  name: "Atharv Doiphode",
  email: "doiphodeatharva750@gmail.com",
  location: "Pune, India",
  resume: "/resume.pdf",
  links: {
    github: "https://github.com/atharvdoiphode",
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
  { n: "01", glyph: "</>", chip: C.coral, title: "Websites for businesses", short: "Websites & Apps", desc: "Fast, mobile-first sites with booking, ordering and an admin panel you can run yourself." },
  { n: "02", glyph: "▦", chip: C.lilac, title: "Apps & CRM dashboards", short: "CRM Dashboards", desc: "Internal tools for leads, clients and income, with a private login for your team." },
  { n: "03", glyph: "◐", chip: C.green, title: "UI/UX design", short: "UI/UX Design", desc: "Figma designs and clickable prototypes before a line of code is written." },
  { n: "04", glyph: "▶", chip: C.yellow, title: "YouTube animation", short: "YouTube", desc: "Animated Shorts and story channels, built in code." },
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
  { to: 3, decimals: 0, suffix: "", label: "full-stack apps built: SpeakUp, NailedItBro CRM and PeerLearn" },
  { to: 30, decimals: 0, suffix: "k", label: "wireless channel samples tested in my DROO research" },
  { to: 4, decimals: 0, suffix: "", label: "freelance clients in my first month" },
];

export const tools = ["Next.js", "React", "Node.js", "MongoDB", "TypeScript", "Python", "PyTorch", "Tailwind", "Framer Motion", "Cloudinary", "Google Flow", "Claude", "ChatGPT", "Gemini", "Figma"];
export const toolDots = [C.coral, C.lilac, C.green, C.yellow];

export type Category = "Websites" | "Designs" | "Client Work" | "YouTube";
export const categories: Category[] = ["Websites", "Designs", "Client Work", "YouTube"];

export type Status = "live" | "building" | "concept";
export const statusMeta: Record<Status, { label: string; dot: string }> = {
  live: { label: "Live", dot: C.green },
  building: { label: "In building", dot: C.yellow },
  concept: { label: "Concept", dot: C.lilac },
};

const stripe = (a: string, b: string) => `repeating-linear-gradient(135deg,${a} 0 1px,${b} 1px 10px)`;
export const covers: Record<Category, string> = {
  Websites: stripe("#E9C9B9", "#F2D9CC"), // coral
  Designs: stripe("#D5C8F0", "#E3D9F6"), // lilac
  "Client Work": stripe("#BFE3CB", "#D3EDDB"), // green
  YouTube: stripe("#EADBA6", "#F2E7BF"), // yellow
};

export interface ProjectLink { label: string; href: string }
export interface Project {
  id: string;
  cat: Category;
  status: Status;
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

// Mirrors server/src/seedData.ts (featured first inside each tab is applied in lib/site.ts).
export const projects: Project[] = [
  {
    id: "speakup-ai-english-tutor", cat: "Websites", status: "live", title: "SpeakUp: AI English Tutor", featured: true,
    desc: "AI tutor that corrects grammar while you speak.",
    long: "Speaking, grammar, essay checking and read-aloud coaching in one app. Built for my family with login and a real backend.",
    tags: ["Next.js", "Node.js", "MongoDB", "AI"], ph: "app screenshot",
    links: [],
  },
  {
    id: "naileditbro-crm", cat: "Websites", status: "live", title: "NailedItBro CRM", featured: true, coverUrl: "/work/crm.png",
    desc: "Internal CRM for leads, clients and income.",
    long: "Built for our 4-founder studio: leads, clients, projects and finance with an equal income split. Private login for the team.",
    tags: ["Next.js", "MongoDB", "Auth", "Dashboard"], ph: "dashboard screenshot",
    links: [],
  },
  {
    id: "naileditbro-website", cat: "Websites", status: "live", title: "NailedItBro website", coverUrl: "/work/nailedit.png",
    desc: "Studio site for the agency I co-founded.",
    long: "Landing site for NailedItBro, a 4-founder digital studio building websites, apps and automation.",
    tags: ["Next.js", "Framer Motion", "Branding"], ph: "site screenshot",
    links: [{ label: "Visit site", href: "https://naileditbro.com" }],
  },
  {
    id: "repomap", cat: "Websites", status: "live", title: "RepoMap",
    desc: "Visual map of any GitHub repo.",
    long: "Visual map of any GitHub repo.",
    tags: ["Next.js", "GitHub API", "Vercel"], ph: "repo map screenshot",
    links: [{ label: "Visit site", href: "https://repomap-eta.vercel.app" }],
  },
  {
    id: "ai-thumbnail-generator", cat: "Websites", status: "live", title: "AI Thumbnail Generator",
    desc: "Generates YouTube thumbnails from a prompt.",
    long: "Generates YouTube thumbnails from a prompt.",
    tags: ["Python", "AI"], ph: "generated thumbnail",
    links: [{ label: "View code", href: "https://github.com/AtharvDoiphode/ai-thumbnail-generator" }],
  },
  {
    id: "peerlearn", cat: "Websites", status: "live", title: "PeerLearn",
    desc: "Real-time learning rooms with chat and video.",
    long: "Socket.IO chat, WebRTC video calls and JWT auth on MongoDB.",
    tags: ["Socket.IO", "WebRTC", "JWT", "MongoDB"], ph: "session room screenshot",
    links: [{ label: "View code", href: "https://github.com/AtharvDoiphode/peerlearn" }],
  },
  {
    id: "weather-now", cat: "Websites", status: "live", title: "Weather Now",
    desc: "Live weather app with a Gradio UI.",
    long: "Live weather app with a Gradio UI.",
    tags: ["Python", "Gradio", "API"], ph: "app screenshot",
    links: [{ label: "View code", href: "https://github.com/AtharvDoiphode/weather-now-gradio-app" }],
  },
  {
    id: "carto", cat: "Websites", status: "building", title: "Carto",
    desc: "Multi-stop trip planner with group expense split.",
    long: "Multi-stop trip planner with group expense split.",
    tags: ["MERN", "Maps"], ph: "in progress",
    links: [],
  },
  {
    id: "little-house", cat: "Designs", status: "concept", title: "Little House",
    desc: "Website concept designed for a local business.",
    long: "Website concept designed for a local business.",
    tags: [], ph: "design preview",
    links: [],
  },
  {
    id: "rao-textile", cat: "Designs", status: "concept", title: "Rao Textile",
    desc: "Website concept for a textile factory outlet.",
    long: "Website concept for a textile factory outlet.",
    tags: [], ph: "design preview",
    links: [],
  },
  {
    id: "vconagro", cat: "Client Work", status: "live", title: "VCONAGRO", featured: true, coverUrl: "/work/vconagro-mobile.png",
    desc: "Irrigation brand product site in 3 languages.",
    long: "Vijay Agro Industries, Solapur. Products, a crop guide, one-tap call and WhatsApp, English/Hindi/Marathi, and an admin panel so the client never touches code.",
    tags: ["Next.js", "Supabase", "Admin", "i18n"], ph: "site screenshot",
    links: [],
  },
  {
    id: "aamrai", cat: "Client Work", status: "live", title: "Aamrai", featured: true, coverUrl: "/work/aamrai.png",
    desc: "Restaurant site for an Indian kitchen in Tennessee.",
    long: "Restaurant site for an Indian kitchen in Tennessee.",
    tags: ["Next.js", "Framer Motion"], ph: "site screenshot",
    links: [],
  },
  {
    id: "rulio", cat: "YouTube", status: "live", title: "Rulio", featured: true,
    desc: "Animated story Shorts made in code and Roblox.",
    long: "Animated story Shorts made in code and Roblox.",
    tags: [], ph: "Short still · 9:16",
    links: [{ label: "Watch on YouTube", href: "https://www.youtube.com/@rulio.stories" }],
  },
  {
    id: "kiko-knows", cat: "YouTube", status: "live", title: "Kiko Knows",
    desc: "Fun-facts Shorts with an original lip-synced mascot.",
    long: "Fun-facts Shorts with an original lip-synced mascot.",
    tags: [], ph: "Short still · 9:16",
    links: [{ label: "Watch on YouTube", href: "https://www.youtube.com/@kikoknowsfacts" }],
  },
  {
    id: "moneyville", cat: "YouTube", status: "live", title: "Moneyville",
    desc: "Money stories for beginners, as animated reels.",
    long: "Money stories for beginners, as animated reels.",
    tags: [], ph: "reel still · 9:16",
    links: [],
  },
  {
    id: "stickman-video-engine", cat: "YouTube", status: "building", title: "Stickman Video Engine",
    desc: "Renders stickman videos from a written script.",
    long: "Renders stickman videos from a written script.",
    tags: ["Node.js", "Video", "Automation"], ph: "rendered frame",
    links: [],
  },
];

// Mirrors the résumé (public/resume.pdf), newest first.
export const experience = [
  { when: "May 2026 – now", org: "Bakery client", title: "Freelance full-stack developer", desc: "Built and launched a live bakery store with WhatsApp ordering, a JWT-secured admin panel and Cloudinary image uploads. Worked with the owner from brief to launch.", dot: C.coral },
  { when: "2026 – now", org: "NailedItBro", title: "Co-founder", desc: "Digital studio of 4 founders building websites, apps and automation for businesses.", dot: C.lilac },
  { when: "Feb – May 2026", org: "Mobile edge computing", title: "Research internship", desc: "Built an energy-aware extension of the DROO deep reinforcement learning algorithm. Tested on 30,000 wireless channel samples at ~0.03 s per channel, and compared against GA, ACO and DQN.", dot: C.yellow },
  { when: "Jan – May 2025", org: "IBM", title: "Full Stack Software Developer", desc: "Professional certificate in full-stack web development.", dot: C.blue },
  { when: "2026", org: "VIIT, Pune", title: "B.Tech, Computer Science Engineering", desc: "Vishwakarma Institute of Information Technology. CGPA 8.28.", dot: C.green },
];

// Fallback when the API is down; the live list is edited in /admin > Settings.
// An item ending in "(familiar)" renders with a dashed outline, matching the résumé's "Familiar:" notes.
export const skills = [
  { group: "Languages", items: ["Java", "Python", "JavaScript (ES6+)", "TypeScript", "SQL", "HTML5 / CSS3"] },
  { group: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS", "Bootstrap", "Framer Motion"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT auth", "Socket.IO", "WebRTC"] },
  { group: "Databases", items: ["MongoDB", "MySQL"] },
  { group: "AI / ML", items: ["PyTorch", "Deep reinforcement learning", "Prompt engineering", "Scikit-learn (familiar)"] },
  { group: "Data analytics", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn (familiar)", "Power BI (familiar)"] },
  { group: "Tools & deployment", items: ["Git", "GitHub", "Postman", "Vercel", "Cloudinary", "Figma", "Docker (familiar)"] },
  { group: "AI tools", items: ["Claude", "ChatGPT", "Gemini", "Google Flow"] },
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
  { title: "Introduction to Packet Tracer", issuer: "Cisco", via: "Networking Academy", date: "Jul 2024", file: "/certificates/cisco-packet-tracer.pdf", c: C.lilac },
  { title: "TensorFlow 2.0: Deep Learning and Artificial Intelligence", issuer: "Udemy", via: "24 hours", date: "Apr 2024", file: "/certificates/udemy-tensorflow.pdf", verify: "https://ude.my/UC-e515b84f-e312-44de-afb1-447094ed124b", c: C.coral },
  { title: "Soft Skills Training", issuer: "Infosys", via: "Springboard", date: "Apr 2024", file: "/certificates/infosys-soft-skills.pdf", c: C.yellow },
];

export const learning = [
  { title: "Agentic AI with Claude Code", sub: "CampusX", level: 3 },
  { title: "Data structures & algorithms", sub: "Daily practice", level: 2 },
  { title: "SEO for websites", sub: "Meta tags, sitemaps, schema markup and Core Web Vitals", level: 2 },
  { title: "System design", sub: "Scaling and architecture", level: 1 },
];

export const aboutBullets = [
  { t: "B.Tech in Computer Science Engineering from VIIT, Pune, with a CGPA of 8.28.", c: C.green },
  { t: "Took on 4 clients in my first month of freelancing.", c: C.coral },
  { t: "Completed a research internship on energy-aware task offloading for mobile edge computing.", c: C.yellow },
  { t: "IBM-certified full-stack developer, now learning agentic AI with Claude Code.", c: C.lilac },
];

export const findMe = [
  { name: "GitHub", sub: "Code and projects", g: "GH", c: "#F7F3F5", href: SITE.links.github },
  { name: "LinkedIn", sub: "Experience and updates", g: "in", c: C.blue, href: SITE.links.linkedin },
  { name: "Rulio", sub: "YouTube · animated stories", g: "YT", c: C.lilac, href: "https://www.youtube.com/@rulio.stories" },
  { name: "Kiko Knows", sub: "YouTube · fun-facts Shorts", g: "YT", c: C.yellow, href: "https://www.youtube.com/@kikoknowsfacts" },
  { name: "NailedItBro", sub: "The studio I co-founded", g: "↗", c: C.coral, href: "https://naileditbro.com" },
];

export const needOptions = ["Website", "App or CRM dashboard", "UI/UX design", "YouTube animation", "Something else"];
