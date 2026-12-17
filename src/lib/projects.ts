import type { Measurement } from "./lighthouse"

export type Project = {
  name: string
  /** One or two sentences. HTML is allowed, e.g. a link with class="text-link". */
  blurb: string
  live: string
  source: string
  stack: string[]
  /** Short lines; HTML is allowed (e.g. <s> for strikethrough) */
  features: string[]
  /**
   * Saved Lighthouse scores (0–100) and JS size, measured on SAVED_DATE.
   * Production builds replace them with live PageSpeed Insights values: see
   * lighthouse.ts.
   */
  saved: Measurement
  /**
   * Basename of the files in public/portfolio/: `<media>.mp4` (phone
   * recording, 390×844), `<media>.webp` (its poster) and `<media>-wide.webp`
   * (a 1280×800 desktop screenshot shown behind it).
   */
  media: string
  /**
   * The app has a light theme, and `<media>-light.mp4`, `<media>-light.webp`
   * and `<media>-wide-light.webp` show it. In light mode the page uses them,
   * with a light browser frame and phone bezel; without them the app stays
   * dark, in dark frames, in both themes.
   */
  hasLightMedia?: boolean
}

/** When the saved measurements below were taken */
export const SAVED_DATE = "2026-12-16"

export const PROJECTS: Project[] = [
  {
    name: "next-passphrase",
    blurb: "Create a long random passphrase, rolled in your browser.",
    live: "https://next-passphrase.netlify.app",
    source: "https://github.com/cdanielsen/next-passphrase",
    stack: ["react", "typescript", "vite", "netlify functions"],
    features: [
      "Installable PWA, core feature works offline",
      "Crack time estimates",
      "Optional AI generated mnemonic",
    ],
    saved: {
      scores: {
        performance: 100,
        accessibility: 100,
        bestPractices: 100,
        seo: 91,
      },
      jsKB: 116,
    },
    media: "next-passphrase",
    hasLightMedia: true,
  },
  {
    name: "conspirafy",
    blurb:
      'Your outlandish claims would be taken more seriously in cOnSpIrACy cASe. A web frontend for the companion <a class="text-link" href="https://www.npmjs.com/package/conspirafy">npm package</a>.',
    live: "https://conspirafy.netlify.app",
    source: "https://github.com/cdanielsen/conspirafy-web",
    stack: ["react", "typescript", "vite"],
    features: [
      "Installable PWA, works offline",
      "Prefab <s>claims</s> truths for inSPirAtiON",
      "Shareable by link",
    ],
    saved: {
      scores: {
        performance: 100,
        accessibility: 100,
        bestPractices: 100,
        seo: 100,
      },
      jsKB: 71,
    },
    media: "conspirafy",
    hasLightMedia: true,
  },
  {
    name: "celebrity-bowl",
    blurb:
      "The party game of names, played on one phone passed around. No accounts, no server.",
    live: "https://celebrity-bowl.netlify.app",
    source: "https://github.com/cdanielsen/celebrity",
    stack: ["svelte", "typescript", "vite"],
    features: [
      "Installable PWA, works offline",
      "Add names quickly with multiple phones and QR codes",
      "2 or 3 teams, customizable turn lengths",
    ],
    saved: {
      scores: {
        performance: 100,
        accessibility: 100,
        bestPractices: 100,
        seo: 100,
      },
      jsKB: 40,
    },
    media: "celebrity-bowl",
    hasLightMedia: true,
  },
]
