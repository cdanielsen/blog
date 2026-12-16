import type { LighthouseScores } from "./lighthouse"

export type Project = {
  name: string
  blurb: string
  live: string
  source: string
  stack: string[]
  features: string[]
  /**
   * Saved Lighthouse scores (0–100), measured on SAVED_DATE. Production builds
   * replace them with live PageSpeed Insights scores: see lighthouse.ts.
   */
  lighthouse: LighthouseScores
  /** Plain measurements, shown as text (not scores) */
  metrics?: string[]
  /**
   * Basename of the recording and poster in public/portfolio/. Apps with a
   * light theme also have a `<media>-light` pair, shown in light mode.
   */
  media: string
  hasLightMedia?: boolean
}

/** When the saved Lighthouse scores and the metrics below were measured */
export const SAVED_DATE = "2026-12-16"

export const PROJECTS: Project[] = [
  {
    name: "next-passphrase",
    blurb:
      "Long, random passphrases that are easy to remember, rolled in your browser from the EFF wordlist, with how long they'd take to crack and an optional AI mnemonic.",
    live: "https://next-passphrase.netlify.app",
    source: "https://github.com/cdanielsen/next-passphrase",
    stack: ["react", "typescript", "vite", "netlify functions"],
    features: [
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
    metrics: ["JS 116 kB gzipped"],
    media: "next-passphrase",
    hasLightMedia: true,
  },
  {
    name: "conspirafy",
    blurb:
      "Type a claim and watch a split-flap board flip it into cOnSpIrAcY cAsE. A web front end for my conspirafy npm package.",
    live: "https://conspirafy.netlify.app",
    source: "https://github.com/cdanielsen/conspirafy-web",
    stack: ["react", "typescript", "vite"],
    features: [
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
    metrics: ["JS 71 kB gzipped"],
    media: "conspirafy",
  },
  {
    name: "celebrity-bowl",
    blurb:
      "The party game of names (a.k.a. Fishbowl), played on one phone passed around the room. Everyone adds their names from their own phone by QR code: no accounts, no server.",
    live: "https://celebrity-bowl.netlify.app",
    source: "https://github.com/cdanielsen/celebrity",
    stack: ["svelte", "typescript", "vite"],
    features: [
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
    metrics: ["JS 40 kB gzipped"],
    media: "celebrity-bowl",
  },
]
