/**
 * Lighthouse scores and JS size for the portfolio page.
 *
 * Production builds on Netlify (CONTEXT=production) ask the PageSpeed Insights
 * API for each app's current mobile scores and how much JavaScript its live
 * site transfers. Every other build (deploy previews, branch deploys, local
 * dev) uses the values saved in projects.ts, so only merges to the production
 * branch call the API. Set PSI_FETCH=1 to fetch in any build, or PSI_FETCH=0
 * to never fetch.
 *
 * Any failure (network, timeout, quota, odd response) falls back to the saved
 * values for that app, with a warning in the build log: the build never fails
 * because of PageSpeed Insights.
 *
 * PSI_API_KEY (a Netlify environment variable) is needed in practice: keyless
 * requests share one quota across everyone and often get HTTP 429.
 */

export type LighthouseScores = {
  performance: number
  accessibility: number
  bestPractices: number
  seo: number
}

export type Measurement = {
  scores: LighthouseScores
  /** JavaScript transferred when the page loads, in kB (compressed) */
  jsKB: number
}

export type MeasurementResult = Measurement & {
  /** "live": fetched from PageSpeed Insights in this build */
  source: "live" | "saved"
  /** When it was measured, as YYYY-MM-DD */
  date: string
}

const API = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed"
// A PageSpeed Insights run usually takes 10–30s
const TIMEOUT_MS = 90_000

const CATEGORIES = {
  performance: "performance",
  accessibility: "accessibility",
  bestPractices: "best-practices",
  seo: "seo",
} as const satisfies Record<keyof LighthouseScores, string>

/** The full, live Lighthouse report for a URL on PageSpeed Insights */
export const reportUrl = (url: string) =>
  `https://pagespeed.web.dev/analysis?${new URLSearchParams({
    url,
    form_factor: "mobile",
  })}`

const shouldFetch = () => {
  const flag = process.env.PSI_FETCH
  if (flag === "1") return true
  if (flag === "0") return false
  return process.env.CONTEXT === "production"
}

async function fetchMeasurement(url: string): Promise<Measurement> {
  const params = new URLSearchParams({ url, strategy: "mobile" })
  for (const c of Object.values(CATEGORIES)) params.append("category", c)
  const key = process.env.PSI_API_KEY
  if (key) params.set("key", key)

  const res = await fetch(`${API}?${params}`, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!res.ok) {
    // Google's message names the problem (quota, bad key, unreachable URL)
    // without echoing the key
    const body = await res.json().catch(() => null)
    throw new Error(
      `HTTP ${res.status}: ${body?.error?.message ?? "no details"}`
    )
  }
  const json = await res.json()
  const result = json?.lighthouseResult
  const categories = result?.categories ?? {}

  const scores = {} as LighthouseScores
  for (const [name, id] of Object.entries(CATEGORIES)) {
    const score = categories[id]?.score
    if (typeof score !== "number" || score < 0 || score > 1) {
      throw new Error(`no ${id} score in the response`)
    }
    scores[name as keyof LighthouseScores] = Math.round(score * 100)
  }

  // The "resource-summary" audit totals transfer sizes by resource type
  const items = result?.audits?.["resource-summary"]?.details?.items ?? []
  const bytes = items.find(
    (i: { resourceType?: string }) => i.resourceType === "script"
  )?.transferSize
  if (typeof bytes !== "number" || bytes <= 0) {
    throw new Error("no script transfer size in the response")
  }
  return { scores, jsKB: Math.round(bytes / 1024) }
}

/**
 * A measurement for each URL, fetched in parallel where this build fetches,
 * otherwise (or on failure) the saved one.
 */
export async function getMeasurements(
  apps: { url: string; saved: Measurement; savedDate: string }[]
): Promise<MeasurementResult[]> {
  const saved = (a: (typeof apps)[number]): MeasurementResult => ({
    ...a.saved,
    source: "saved",
    date: a.savedDate,
  })
  if (!shouldFetch()) return apps.map(saved)

  const today = new Date().toISOString().slice(0, 10)
  return Promise.all(
    apps.map(async (a): Promise<MeasurementResult> => {
      try {
        const m = await fetchMeasurement(a.url)
        console.log(
          `[lighthouse] ${a.url}: ${Object.values(m.scores).join(" / ")}, JS ${m.jsKB} kB`
        )
        return { ...m, source: "live", date: today }
      } catch (err) {
        console.warn(
          `[lighthouse] ${a.url}: using saved values (${(err as Error).message})`
        )
        return saved(a)
      }
    })
  )
}
