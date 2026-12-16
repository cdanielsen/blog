export type Project = {
  name: string
  blurb: string
  live: string
  links?: { label: string; href: string }[]
  stack: string[]
  /** Short "ships:" checklist */
  highlights: string[]
  /** Lighthouse category scores, 0–100 */
  lighthouse?: {
    performance: number
    accessibility: number
    bestPractices: number
    seo: number
  }
  /** Plain measurements, shown as text (not scores) */
  metrics?: string[]
  /** Basename of the recording and poster in public/portfolio/ */
  media: string
}

/** When and how the Lighthouse scores and metrics below were measured */
export const LIGHTHOUSE_NOTE = "Lighthouse 13, mobile, December 2026"

export const PROJECTS: Project[] = [
  {
    name: "celebrity-bowl",
    blurb:
      "The party game of names (a.k.a. Fishbowl), played on one phone passed around the room. Everyone adds their names from their own phone by QR code: no accounts, no server.",
    live: "https://celebrity-bowl.netlify.app",
    stack: ["svelte", "typescript", "vite"],
    highlights: [
      "Installable PWA, works offline",
      "Phone-to-phone by QR code, no backend",
      "Survives a refresh or a locked phone",
    ],
    lighthouse: {
      performance: 100,
      accessibility: 100,
      bestPractices: 100,
      seo: 100,
    },
    metrics: ["JS 40 kB", "LCP 0.9 s"],
    media: "celebrity-bowl",
  },
  {
    name: "next-passphrase",
    blurb:
      "Long, random passphrases that are easy to remember, rolled in your browser from the EFF wordlist, with how long they'd take to crack and an optional AI mnemonic.",
    live: "https://next-passphrase.netlify.app",
    links: [
      {
        label: "github",
        href: "https://github.com/cdanielsen/next-passphrase",
      },
    ],
    stack: ["react", "typescript", "vite", "netlify functions"],
    highlights: [
      "Installable PWA, works offline",
      "Crack-time estimate per word count",
      "Light / dark / auto, plus accent colors",
    ],
    lighthouse: {
      performance: 100,
      accessibility: 100,
      bestPractices: 100,
      seo: 91,
    },
    metrics: ["JS 116 kB", "LCP 0.9 s"],
    media: "next-passphrase",
  },
  {
    name: "conspirafy",
    blurb:
      "Type a claim and watch a split-flap board flip it into cOnSpIrAcY cAsE. A web front end for my conspirafy npm package.",
    live: "https://conspirafy.netlify.app",
    links: [
      { label: "github", href: "https://github.com/cdanielsen/conspirafy-web" },
      { label: "npm", href: "https://www.npmjs.com/package/conspirafy" },
    ],
    stack: ["react", "typescript", "vite"],
    highlights: [
      "Installable PWA, works offline",
      "Shareable links to a board",
      "Respects reduced motion",
    ],
    lighthouse: {
      performance: 100,
      accessibility: 100,
      bestPractices: 100,
      seo: 100,
    },
    metrics: ["JS 71 kB", "LCP 1.0 s"],
    media: "conspirafy",
  },
]
