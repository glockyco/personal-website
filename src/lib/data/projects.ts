import { z } from 'zod';

// ── Schemas ──────────────────────────────────────────────────────────────────

export const TechnicalDecisionSchema = z.object({
  decision: z.string(),
  rationale: z.string()
});

export const ProjectMetricsSchema = z.object({
  users: z.string().optional(),
  dataScale: z.string().optional()
});

export const ProjectSchema = z.object({
  slug: z.string(),
  title: z.string(),
  tagline: z.string(),
  status: z.enum(['active', 'maintained', 'completed', 'inactive', 'archived']),
  featured: z.boolean(),
  inPdfCv: z.boolean(),

  challenge: z.string().optional(),
  solution: z.string().optional(),

  heroImage: z.string().optional(),
  screenshots: z.array(z.string()).optional(),

  liveUrl: z.string().url().optional(),
  githubUrl: z.string().url().optional(),
  steamUrl: z.string().url().optional(),
  thunderstoreUrl: z.string().url().optional(),
  wikiUrl: z.string().url().optional(),

  techStack: z.array(z.string()),

  architecture: z.string().optional(),
  technicalDecisions: z.array(TechnicalDecisionSchema).optional(),
  whatIdDoDifferently: z.string().optional(),

  metrics: ProjectMetricsSchema.optional(),

  relatedPapers: z.array(z.string()).optional()
});

// ── Types ─────────────────────────────────────────────────────────────────────

export type TechnicalDecision = z.infer<typeof TechnicalDecisionSchema>;
export type ProjectMetrics = z.infer<typeof ProjectMetricsSchema>;
export type Project = z.infer<typeof ProjectSchema>;

// ── Data ──────────────────────────────────────────────────────────────────────

const rawProjects = [
  {
    slug: 'afallon',
    title: 'Afallon Compendium',
    tagline:
      'Interactive world map and searchable game reference for the single-player RPG Afallon',
    status: 'active' as const,
    featured: true,
    inPdfCv: true,
    liveUrl: 'https://afallon.compendiums.org/',
    githubUrl: 'https://github.com/glockyco/afallon-compendium',
    steamUrl: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3800843227',
    techStack: [
      'SvelteKit',
      'TypeScript',
      'deck.gl',
      'C#',
      'Unity',
      'MelonLoader',
      'HotRepl',
      'Ghidra',
      'Cloudflare Workers'
    ]
  },
  {
    slug: 'ancient-kingdoms',
    title: 'Ancient Kingdoms Compendium',
    tagline: 'Data-mined compendium and interactive world map for Ancient Kingdoms',
    status: 'active' as const,
    featured: true,
    inPdfCv: true,
    liveUrl: 'https://ancient-kingdoms.compendiums.org',
    githubUrl: 'https://github.com/glockyco/ancient-kingdoms-mods',
    steamUrl: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3616580411',
    techStack: [
      'SvelteKit',
      'TypeScript',
      'deck.gl',
      'SQLite',
      'Tailwind CSS',
      'Python',
      'C#',
      'Unity',
      'AssetRipper',
      'Cloudflare Workers'
    ]
  },
  {
    slug: 'erenshor',
    title: 'Erenshor Community Tools',
    tagline: 'Interactive maps, mods, and wiki bot for the Erenshor community',
    status: 'active' as const,
    featured: true,
    inPdfCv: true,
    liveUrl: 'https://erenshor.compendiums.org/',
    githubUrl: 'https://github.com/glockyco/erenshor-data-mining',
    steamUrl: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3500398991',
    thunderstoreUrl: 'https://thunderstore.io/c/erenshor/p/WoW_Much/',
    wikiUrl: 'https://erenshor.wiki.gg/wiki/User:WoWMuch',
    techStack: [
      'SvelteKit',
      'TypeScript',
      'deck.gl',
      'Leaflet',
      'SQLite',
      'Tailwind CSS',
      'Python',
      'C#',
      'Unity',
      'AssetRipper',
      'Google Sheets API',
      'MediaWiki',
      'Cloudflare Workers'
    ]
  },
  {
    slug: 'idle-raiders',
    title: 'Idle Raiders Compendium',
    tagline:
      'Searchable raid maps, loot tables and equipment comparisons for Idle Raiders: Second Run',
    status: 'active' as const,
    featured: false,
    inPdfCv: false,
    liveUrl: 'https://idle-raiders.compendiums.org/',
    techStack: ['Astro', 'React', 'TypeScript', 'IndexedDB', 'Cloudflare Workers'],
    challenge:
      'A player looking for a piece of gear needs to know where it drops and how its bonuses change as their party progresses.',
    solution:
      'I linked equipment to the enemies that drop it and marked their locations on raid maps. Players can compare up to three items at their chosen upgrade rank or import a save to use their own party. Save data stays in the browser.'
  },
  {
    slug: 'the-bloodline',
    title: 'The Bloodline Compendium',
    tagline:
      'Searchable wiki for the sandbox adventure RPG The\u00A0Bloodline, generated from the game files',
    status: 'active' as const,
    featured: false,
    inPdfCv: true,
    liveUrl: 'https://the-bloodline.compendiums.org/',
    githubUrl: 'https://github.com/glockyco/bloodline-compendium',
    techStack: [
      'SvelteKit',
      'TypeScript',
      'Pagefind',
      'C#',
      'Unreal Engine',
      'CUE4Parse',
      'UE4SS',
      'Lua',
      'Cloudflare Workers'
    ]
  },
  {
    slug: 'hotrepl',
    title: 'HotRepl',
    tagline: 'Runtime C# REPL and typed command bridge for Unity games',
    status: 'active' as const,
    featured: true,
    inPdfCv: false,
    liveUrl: 'https://hotrepl.glockyco.com/',
    githubUrl: 'https://github.com/glockyco/HotRepl',
    techStack: [
      'C#',
      'TypeScript',
      'Unity',
      'BepInEx',
      'MelonLoader',
      'WebSockets',
      'MCP',
      'SvelteKit',
      'Cloudflare Workers'
    ]
  },
  {
    slug: 'u27-gazette',
    title: 'The U27 Gazette',
    tagline:
      'Newspaper-style archive of webpages built by visitors at the Long Night of Research 2026',
    status: 'completed' as const,
    featured: false,
    inPdfCv: true,
    liveUrl: 'https://lnf26.glockyco.com/en',
    githubUrl: 'https://github.com/glockyco/aau-long-night-of-research-26',
    techStack: ['SvelteKit', 'TypeScript', 'Zod', 'Cloudflare Workers']
  },
  {
    slug: 'compendiums',
    title: 'Compendiums Landing Page',
    tagline: 'Minimal landing page for my public game compendium projects',
    status: 'active' as const,
    featured: false,
    inPdfCv: false,
    liveUrl: 'https://compendiums.org/',
    githubUrl: 'https://github.com/glockyco/compendiums.org',
    techStack: ['HTML', 'CSS', 'Cloudflare Workers']
  },
  {
    slug: 'personal-website',
    title: 'Personal Website',
    tagline: 'Portfolio and CV presenting my research and engineering work',
    status: 'active' as const,
    featured: false,
    inPdfCv: false,
    liveUrl: 'https://glockyco.com/',
    githubUrl: 'https://github.com/glockyco/personal-website',
    techStack: ['SvelteKit', 'TypeScript', 'Typst', 'Zod', 'Playwright', 'Cloudflare Workers']
  },
  {
    slug: 'fractured-realms-companion',
    title: 'Fractured Realms Companion',
    tagline: 'In-game item wiki and action planner for Fractured Realms',
    status: 'inactive' as const,
    featured: false,
    inPdfCv: false,
    githubUrl: 'https://github.com/glockyco/fractured-realms-companion#readme',
    techStack: ['TypeScript', 'Node.js', 'Electron', 'Steam', 'ASAR']
  },
  {
    slug: '10-man-idle',
    title: '10-Man Codex',
    tagline: 'Data-mined game codex for the 10-Man Idle community',
    status: 'inactive' as const,
    featured: false,
    inPdfCv: false,
    liveUrl: 'https://10-man-codex.wowmuch1.workers.dev/',
    githubUrl: 'https://github.com/glockyco/10-man-idle-mods',
    techStack: [
      'Astro',
      'TypeScript',
      'Tailwind CSS',
      'SQLite',
      'Pagefind',
      'C#',
      'Harmony',
      'Cloudflare Workers'
    ]
  }
];

// Validate at build time
export const projects: Project[] = rawProjects.map((p) => ProjectSchema.parse(p));
