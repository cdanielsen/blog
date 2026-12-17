export const SITE = {
  title: "hotmess.codes",
  masthead: "{} - [] === -0",
  author: "Christian Danielsen",
  description: "Evangelism from the JavaScript pulpit",
  lang: "en",
}

export const NAV_LINKS: { label: string; href: string }[] = [
  { label: "posts", href: "/" },
  { label: "about", href: "/about/" },
  { label: "portfolio", href: "/portfolio/" },
  { label: "faq", href: "/faq/" },
  { label: "admirees", href: "/admirees/" },
  { label: "rss", href: "/rss.xml" },
]

// Shown as icons in the footer; label is the link's accessible name.
// Icons live in src/components/SocialIcon.astro.
export const SOCIAL_LINKS: {
  label: string
  href: string
  icon: "github" | "linkedin" | "devto" | "email"
}[] = [
  { label: "GitHub", href: "https://github.com/cdanielsen", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/christiandanielsen",
    icon: "linkedin",
  },
  { label: "dev.to", href: "https://dev.to/cdanielsen", icon: "devto" },
  { label: "Email", href: "mailto:ckdanielsen@gmail.com", icon: "email" },
]

export const ADMIREES: [name: string, href: string][] = [
  ["Jake Archibald", "https://www.jakearchibald.com"],
  ["Flavio Copes", "https://flaviocopes.com/"],
  ["Tania Rascia", "https://www.taniarascia.com/"],
  ["Jim Fisher", "https://jameshfisher.com/"],
  ["Dave Ceddia", "https://daveceddia.com/"],
  ["Julia Evans", "https://jvns.ca/"],
  ["Sarah Drasner", "https://sarah.dev/"],
  ["Juliette Pretot", "https://juliette.sh/"],
  ["Vicki Boykis", "https://vicki.substack.com/"],
  ["Sindre Sorhus", "https://sindresorhus.com/"],
]
