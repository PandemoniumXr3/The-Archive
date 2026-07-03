// ============================================================
// MIKE WORLD — Content
// Edit this file to update any text on the site.
// Image paths reference /public — add real images there.
// ============================================================

export type DoorId = "portfolio" | "about" | "services" | "lab" | "mayxz" | "contact";

export const doors: {
  id: DoorId;
  index: string;
  title: string;
  subtitle: string;
  href: string;
  accent: string;
  description: string;
}[] = [
  {
    id: "portfolio",
    index: "01",
    title: "Portfolio",
    subtitle: "Selected work",
    href: "/portfolio",
    accent: "#4080ff",
    description: "Brands, sites, systems, tools — built and shipped.",
  },
  {
    id: "about",
    index: "02",
    title: "About",
    subtitle: "The story",
    href: "/about",
    accent: "#f2efe8",
    description: "Who I am, how I think, and why everything connects.",
  },
  {
    id: "services",
    index: "03",
    title: "Services",
    subtitle: "What I build",
    href: "/services",
    accent: "#7c4dff",
    description: "From idea to shipped product — branding, web, AI, apparel.",
  },
  {
    id: "lab",
    index: "04",
    title: "Lab",
    subtitle: "Experiments",
    href: "/lab",
    accent: "#7c4dff",
    description: "Python tools, AI workflows, concept apps and future products.",
  },
  {
    id: "mayxz",
    index: "05",
    title: "MAYXZ",
    subtitle: "The brand",
    href: "/mayxz",
    accent: "#ff3040",
    description: "A clothing brand built like a product company.",
  },
  {
    id: "contact",
    index: "06",
    title: "Contact",
    subtitle: "Let's build",
    href: "/contact",
    accent: "#c8a96e",
    description: "Got something worth building? Let's talk.",
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  tags: string[];
  tagline: string;
  description: string;
  link?: string;
  github?: string;
  accent: string;
  // REPLACE: add real image path under /public/projects/
  image?: string;
};

export const projects: Project[] = [
  // ── Café & Hospitality Web ──────────────────────────────────
  {
    slug: "mojo-cafe",
    title: "Mojo Café",
    category: "Web",
    year: "2025",
    tags: ["Web Design", "Next.js", "Café Concept", "Mobile-first"],
    tagline: "A premium café web concept built to impress before the first visit.",
    description:
      "Full concept site for Mojo Café — cinematic layout, mobile-first, built to turn a search result into a walk-in. Pitched as a ready-to-launch deliverable.",
    link: "https://mojositebymike.netlify.app/",
    accent: "#c8a96e",
  },
  {
    slug: "people-of-coffee",
    title: "People of Coffee",
    category: "Web",
    year: "2025",
    tags: ["Next.js", "Bilingual", "QR Menus", "Framer Motion"],
    tagline: "Specialty coffee brand site — bilingual, animated, production-ready.",
    description:
      "Full bilingual (EN/NL) website with transcribed menu content, generated QR codes, and cinematic Framer Motion transitions. Built on Next.js, pitched as a spec concept in the €300–€1,500 range.",
    link: "https://peopleoffcoffee-demo-bymike.netlify.app/",
    accent: "#c8a96e",
  },
  {
    slug: "agora-cafe-i",
    title: "Agora Café — Concept I",
    category: "Web",
    year: "2025",
    tags: ["Web Design", "Oxblood Palette", "Editorial", "Concept"],
    tagline: "An editorial café identity with a world-map mural motif.",
    description:
      "First concept for Agora Café — oxblood, rust, and sage palette, real chalkboard menu transcribed, world-map mural as the visual anchor. Single-file HTML, built to pitch.",
    link: "https://agoracafe-demo-bymike.netlify.app/",
    accent: "#c8a96e",
  },
  {
    slug: "agora-cafe-ii",
    title: "Agora Café — Concept II",
    category: "Web",
    year: "2025",
    tags: ["Web Design", "Redesign", "Café Concept", "Dark Mode"],
    tagline: "The refined second direction — darker, more editorial.",
    description:
      "Second direction for Agora Café — darker tone, refined typography, different visual hierarchy. Same content, different creative approach, presented as an alternative pitch.",
    link: "https://agoracafebymikeramirez.netlify.app/",
    accent: "#c8a96e",
  },
  {
    slug: "g-corner-cafe",
    title: "G Corner Café",
    category: "Web",
    year: "2025",
    tags: ["Web Design", "Next.js", "Café Concept", "Tailwind"],
    tagline: "Corner café energy, cinematic web presence.",
    description:
      "Concept site for G Corner Café — neighbourhood feel, strong mobile layout, clean menu structure. Built as a spec pitch at the €300–€1,500 range.",
    link: "https://gcornercafedemobymike.netlify.app/",
    accent: "#c8a96e",
  },
  {
    slug: "milto-cafe",
    title: "Milto Café Málaga",
    category: "Web",
    year: "2025",
    tags: ["Web Design", "Málaga", "Bilingual", "Hospitality"],
    tagline: "Local Málaga café with a site that matches the quality inside.",
    description:
      "Concept site for Milto Café in Málaga — bilingual layout, local discovery-optimised, mobile-first. Built to make independent cafés look as good online as they feel in person.",
    link: "https://miltocafemalaga.netlify.app/",
    accent: "#c8a96e",
  },
  {
    slug: "dikke-boterham",
    title: "Dikke Boterham",
    category: "Web",
    year: "2025",
    tags: ["Web Design", "Dutch", "Café Concept", "Redesign"],
    tagline: "A beloved local sandwich spot — given the web presence it deserved.",
    description:
      "Full redesign for Dikke Boterham preserving all original content — animated SVG elements, live open/closed status, mobile sticky nav, diet labels across the menu. Built to feel like the place itself.",
    link: "https://dikkeboterhambymikeramirez.netlify.app/",
    accent: "#c8a96e",
  },
  {
    slug: "revista-coffee",
    title: "Revista Coffee",
    category: "Web",
    year: "2025",
    tags: ["Web Design", "Next.js", "Café Concept", "Mobile-first"],
    tagline: "Specialty coffee, cinematic web presence.",
    description:
      "A modern website concept for a specialty coffee café — focused on atmosphere, mobile experience and local discovery. Built to convert walk-ins from a search result.",
    link: "https://revistacoffee.netlify.app/",
    accent: "#c8a96e",
  },
  {
    slug: "sentir-cafe",
    title: "Sentir Café Málaga",
    category: "Web",
    year: "2025",
    tags: ["Web Design", "Bilingual", "Brand", "Hospitality"],
    tagline: "Soho Málaga's local café, redesigned.",
    description:
      "Concept redesign for Sentir Café in Soho Málaga — stronger online presence, clearer first impression, premium visual identity. Built bilingual (ES/EN) and optimized for mobile ordering.",
    link: "https://sentircafesoho.netlify.app/",
    accent: "#c8a96e",
  },

  // ── Apps & Tools ────────────────────────────────────────────
  {
    slug: "ubite",
    title: "uBite",
    category: "App",
    year: "2025",
    tags: ["Flutter", "Dart", "ARFID", "Local-first", "Mobile"],
    tagline: "What can I safely eat right now? — answered in one tap.",
    description:
      "Native mobile food-decision app built for ARFID and restrictive eating. Personal safe-foods database, context-aware suggestion engine, fully local — no account, no cloud, no data leaving the device.",
    link: "https://ubite.netlify.app/",
    accent: "#4080ff",
  },
  {
    slug: "ubite-arfid-os",
    title: "uBite ARFID OS",
    category: "App",
    year: "2025",
    tags: ["ARFID", "System Design", "OS Concept", "UX"],
    tagline: "A full operating system for living with ARFID.",
    description:
      "An expanded system concept built around uBite — food tracking, safe-food library, daily check-ins, energy logging. Designed as a complete lifestyle OS, not just a meal-picker.",
    link: "https://ubite-arfid-os.netlify.app/",
    accent: "#4080ff",
  },
  {
    slug: "ustack",
    title: "uStack",
    category: "App",
    year: "2025",
    tags: ["Productivity", "System Design", "Dashboard", "Tools"],
    tagline: "A personal productivity stack built for how I actually work.",
    description:
      "A modular personal operating system — task management, focus tools, project tracking — designed around ADHD-friendly workflows and the way a builder who runs multiple systems actually thinks.",
    link: "https://ustack.netlify.app/",
    accent: "#7c4dff",
  },
  {
    slug: "uflow",
    title: "uFlow",
    category: "App",
    year: "2023",
    tags: ["Vanilla JS", "Product Design", "ARFID", "Prototype"],
    tagline: "A food-decision system for people with real restrictions.",
    description:
      "A modular meal-decision engine built lean to validate the idea fast. The prototype that proved the concept before uBite became a native app.",
    link: "https://id-preview--1f569e5f-8a05-474d-a201-dba103eb8d7d.lovable.app/",
    accent: "#4080ff",
  },
  {
    slug: "lead-finder",
    title: "Lead Finder",
    category: "AI Tool",
    year: "2025",
    tags: ["Python", "Streamlit", "SQLite", "Google Places API"],
    tagline: "Turn \"who should I pitch\" into a ranked list in minutes.",
    description:
      "A self-contained Python tool that pulls real business data from Google Places, stores it in SQLite, and surfaces a workable ranked lead list. No SaaS, no cloud — runs local, fully yours. Coming soon.",
    github: "https://github.com/PandemoniumXr3",
    accent: "#7c4dff",
  },

  // ── Brand ───────────────────────────────────────────────────
  {
    slug: "mayxz",
    title: "MAYXZ",
    category: "Brand",
    year: "2024 — now",
    tags: ["Brand Identity", "Shopify", "Creative Direction", "Tech Pack"],
    tagline: "A streetwear brand built like a product company.",
    description:
      "Full brand system — palette, type, voice, garment specs (520 GSM French Terry, Pantone Black C), Shopify storefront and Drop 001 production. Built to run as repeatable infrastructure, not a one-off hype drop.",
    link: "https://mayxz.com/",
    accent: "#ff3040",
  },

  // ── Experiments & Archive ───────────────────────────────────
  {
    slug: "live-system",
    title: "Live System Portfolio",
    category: "Experiment",
    year: "2024",
    tags: ["Terminal", "Cybersecurity", "Interactive", "Linux"],
    tagline: "A terminal-inspired portfolio that thinks differently.",
    description:
      "An interactive terminal-inspired portfolio exploring cybersecurity, system thinking and experimentation. Built to show the technical, analytical side of how I approach problem solving and digital environments.",
    link: "https://portfoliolivesystemxmike.netlify.app/",
    accent: "#4080ff",
  },
  {
    slug: "previous-portfolio",
    title: "Previous Portfolio",
    category: "Archive",
    year: "2024",
    tags: ["Next.js", "Design", "Portfolio", "Earlier Work"],
    tagline: "Where it started — an earlier snapshot of the work.",
    description:
      "The previous generation of this portfolio. Kept visible as an honest record of where the work was before this version — the craft of building, not just the outcomes.",
    link: "https://portfoliomikeramirez.netlify.app/",
    accent: "#f2efe8",
  },
  {
    slug: "ubaze",
    title: "UBAZE",
    category: "Archive",
    year: "2023–24",
    tags: ["E-commerce", "Shopify", "Brand", "Learning"],
    tagline: "An e-commerce experiment that taught more than it earned.",
    description:
      "A desk-accessories brand built to learn e-commerce from the inside — bundle architecture, Shopify structure, content strategy and conversion thinking. Not a live business anymore, but every lesson from it lives in the work that followed.",
    link: "https://ubaze.com",
    accent: "#f2efe8",
  },
];

export const labItems = [
  {
    title: "uBite",
    subtitle: "Flutter · Dart · Local-first",
    description: "Native mobile food-decision app. ARFID-first. No cloud, no data leaving the device.",
    status: "In development",
    accent: "#7c4dff",
  },
  {
    title: "Lead Finder",
    subtitle: "Python · Streamlit · SQLite",
    description: "Outreach automation: Google Places → ranked lead list → SQLite CRM. Hours → minutes.",
    status: "Shipped",
    accent: "#4080ff",
  },
  {
    title: "MAYXZ Creative OS",
    subtitle: "Brand system · Drop pipeline · Content",
    description: "The internal system running MAYXZ — naming, drop sequencing, content direction, and production workflows all in one machine.",
    status: "Live",
    accent: "#ff3040",
  },
  {
    title: "Founder OS",
    subtitle: "Notion · HTML · Systems",
    description: "Personal operating system for running multiple brands simultaneously. 31-section dashboard.",
    status: "Live",
    accent: "#c8a96e",
  },
  {
    title: "This Site",
    subtitle: "Next.js · R3F · GSAP · Framer",
    description: "Built as its own experiment — every animation purposeful, every interaction intentional.",
    status: "V2025",
    accent: "#ff3040",
  },
];

// ── Philosophy ──────────────────────────────────────────────
export const philosophy = [
  {
    principle: "Build things worth remembering.",
    detail: "If it doesn't stay with someone after they close the tab, it wasn't worth building.",
  },
  {
    principle: "Design should solve before it decorates.",
    detail: "Aesthetics without function is performance. Real design removes friction first.",
  },
  {
    principle: "Curiosity beats talent.",
    detail: "Everything I know came from asking why — not from being naturally gifted at it.",
  },
  {
    principle: "Systems create freedom.",
    detail: "The more I automate and systematize, the more space I have to think and create.",
  },
  {
    principle: "Technology should feel human.",
    detail: "The best interface is the one people don't have to think about.",
  },
  {
    principle: "Think deeper than the interface.",
    detail: "The product is never the thing you see. It's the decision behind it.",
  },
  {
    principle: "Every interaction communicates something.",
    detail: "Every micro-moment — a hover, a transition, a word — is a signal about what kind of creator you are.",
  },
  {
    principle: "Good products remove friction.",
    detail: "The goal is to make the next step so obvious it doesn't feel like a step.",
  },
];

// ── Toolbox ─────────────────────────────────────────────────
export const toolbox: { group: string; tools: string[]; accent: string }[] = [
  {
    group: "Development",
    accent: "#4080ff",
    tools: ["Next.js", "React", "TypeScript", "JavaScript", "HTML/CSS", "Tailwind CSS", "Python", "Flutter", "Dart", "Node.js", "SQLite", "Streamlit"],
  },
  {
    group: "Animation & Motion",
    accent: "#7c4dff",
    tools: ["Framer Motion", "GSAP", "ScrollTrigger", "Lenis", "React Three Fiber", "Three.js", "CSS Animations"],
  },
  {
    group: "AI & Automation",
    accent: "#7c4dff",
    tools: ["ChatGPT / GPT-4", "Claude", "Prompt Engineering", "Workflow Automation", "Python Scripting", "Google Places API", "Custom AI Tooling"],
  },
  {
    group: "Design & Creative",
    accent: "#c8a96e",
    tools: ["Figma", "Adobe Illustrator", "Photoshop", "Canva Pro", "Spline", "Brand Identity", "Typography", "Color Systems"],
  },
  {
    group: "Brand & Strategy",
    accent: "#ff3040",
    tools: ["Brand Architecture", "Naming & Positioning", "Visual Identity", "Creative Direction", "Copy & Voice", "Campaign Concepts", "Drop Strategy"],
  },
  {
    group: "E-commerce & Product",
    accent: "#c8a96e",
    tools: ["Shopify", "GemPages", "Product Pages", "Conversion Audits", "Tech Packs", "Manufacturer Sourcing", "Bundle Architecture"],
  },
  {
    group: "Content & Media",
    accent: "#f2efe8",
    tools: ["Video Editing", "Photography Direction", "Social Content", "Reels & TikTok", "Poster Design", "Campaign Graphics", "Content Systems"],
  },
  {
    group: "Business & Systems",
    accent: "#4080ff",
    tools: ["Notion", "Systems Design", "Process Automation", "Lead Generation", "Business Modeling", "Product Thinking", "UX Research"],
  },
];

// ── Stats ───────────────────────────────────────────────────
export const stats = [
  { value: "20+", label: "Projects Built" },
  { value: "9", label: "Café Sites" },
  { value: "3", label: "Brands Founded" },
  { value: "4", label: "Internal Tools" },
  { value: "2", label: "Languages (NL · EN)" },
  { value: "∞", label: "Still Building" },
];

// ── What I Notice ───────────────────────────────────────────
export const notices = [
  "Businesses without a web presence worth remembering",
  "Interfaces that create confusion instead of clarity",
  "Manual work that a simple script could eliminate",
  "Brands with no consistent voice or visual logic",
  "Products with beautiful design and broken UX",
  "Automation opportunities hiding in plain sight",
  "Cafés and shops that deserve better than a template site",
  "Customer journeys with unnecessary friction",
  "Missed opportunities where storytelling could do the selling",
  "Tools that do 90% of a job and force humans to do the rest",
];

// ── Current Focus ───────────────────────────────────────────
export const currentFocus = [
  { title: "MAYXZ", detail: "Drop 002 · THE DOCUMENTARY · Brand expansion", accent: "#ff3040" },
  { title: "uBite", detail: "Native app · Store submission · ARFID OS", accent: "#4080ff" },
  { title: "Lead Finder", detail: "Python · Outreach automation · CRM", accent: "#7c4dff" },
  { title: "MAYXZ Studio", detail: "Client sites · Café pitches · Web systems", accent: "#c8a96e" },
  { title: "Python", detail: "Tooling · Automation · Data pipelines", accent: "#7c4dff" },
  { title: "Creative Direction", detail: "Visual systems · Content · Campaigns", accent: "#f2efe8" },
];

export const services = [
  {
    index: "01",
    title: "Web & E-commerce",
    items: ["Landing pages & marketing sites", "Shopify / GemPages stores", "Café & hospitality sites", "E-commerce conversion audits"],
    accent: "#4080ff",
    range: "€300 — €1,500",
  },
  {
    index: "02",
    title: "Brand & Identity",
    items: ["Brand systems & visual identity", "Naming & positioning", "Posters & campaign graphics", "Social content direction"],
    accent: "#ff3040",
    range: "€500 — €2,500",
  },
  {
    index: "03",
    title: "AI Tools & Automation",
    items: ["Custom Python tooling", "Workflow automations", "Lead generation systems", "Decision-support software"],
    accent: "#7c4dff",
    range: "POA",
  },
  {
    index: "04",
    title: "Product & Apparel",
    items: ["Tech packs to manufacturer spec", "Clothing concepts & direction", "Product page design", "Packaging direction"],
    accent: "#c8a96e",
    range: "POA",
  },
];

export const contactInfo = {
  email: "mxramirez@pm.me",           // REPLACE with preferred email
  instagram: "@mayxz.nl",              // REPLACE
  github: "github.com/PandemoniumXr3",
  location: "Groningen, NL",
  availability: "Available for select projects",
};
