// MOCKUP DATA — descriptions and highlights are placeholders to be filled in.
export type Project = {
  name: string
  blurb: string
  live: string
  source?: string
  year: string
  stack: string[]
  highlights: string[]
  lighthouse?: [perf: number, a11y: number, bp: number, seo: number]
  hue: number // only used by the stand-in animation
}

export const PROJECTS: Project[] = [
  {
    name: "celebrity-bowl",
    blurb:
      "The pass-the-bowl party game, on everyone's phone. Join with a code, add your names, play three rounds.",
    live: "https://celebrity-bowl.netlify.app",
    source: "https://github.com/cdanielsen/celebrity",
    year: "2026",
    stack: ["vite", "typescript"],
    highlights: ["PWA", "Works offline", "Multiplayer join codes", "Lighthouse 100"],
    lighthouse: [100, 100, 100, 100],
    hue: 330,
  },
  {
    name: "next-passphrase",
    blurb:
      "A memorable-passphrase generator that shows how long yours would take to crack, plus a mnemonic to remember it.",
    live: "https://next-passphrase.netlify.app",
    source: "https://github.com/cdanielsen/next-passphrase",
    year: "2026",
    stack: ["next.js", "typescript"],
    highlights: ["Crack-time estimates", "Swipe gestures", "Light / dark / auto", "Lighthouse 100"],
    lighthouse: [100, 100, 100, 100],
    hue: 265,
  },
  {
    name: "conspirafy",
    blurb: "Placeholder one-liner about what conspirafy does and why it's fun.",
    live: "https://conspirafy.netlify.app",
    source: "https://github.com/cdanielsen/conspirafy-web",
    year: "2026",
    stack: ["astro"],
    highlights: ["PWA", "Installable", "Zero JS frameworks"],
    lighthouse: [99, 100, 100, 100],
    hue: 190,
  },
  {
    name: "grandkidz",
    blurb: "Placeholder one-liner about what grandkidz does and who it's for.",
    live: "https://grandkidz.netlify.app",
    year: "2026",
    stack: ["html", "css"],
    highlights: ["Big-text friendly", "No sign-up"],
    hue: 30,
  },
]
