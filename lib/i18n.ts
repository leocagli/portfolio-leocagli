// The site in two languages. Copy lives next to what it describes, as { en, es } pairs.
export const LANGS = ["en", "es"] as const
export type Lang = (typeof LANGS)[number]

/** Copy: a plain string when it reads the same in both languages (names, brands), or one version per language. */
export type Text = string | Record<Lang, string>

/** Remembers the language picked with the ENG / ESP switch. next.config.mjs reads it on "/". */
export const LANG_COOKIE = "lang"

export const isLang = (value: string): value is Lang => (LANGS as readonly string[]).includes(value)

export const CV: Record<Lang, { href: string; file: string }> = {
  en: { href: "/cv/Leonardo-Cagliero-CV-EN.pdf", file: "Leonardo-Cagliero-CV-EN.pdf" },
  es: { href: "/cv/Leonardo-Cagliero-CV-ES.pdf", file: "Leonardo-Cagliero-CV-ES.pdf" },
}

export const META: Record<Lang, { title: string; description: string; share: string; locale: string; path: string }> = {
  en: {
    title: "Leonardo Cagliero | Product & Developer Relations",
    description:
      "Leonardo Cagliero. Product and Developer Relations across payments, games, and developer communities. Based in Argentina. Open to relocation.",
    share:
      "Product and Developer Relations across payments, games, and developer communities. Based in Argentina. Open to relocation.",
    locale: "en_US",
    path: "/",
  },
  es: {
    title: "Leonardo Cagliero | Producto y Developer Relations",
    description:
      "Leonardo Cagliero. Producto y Developer Relations en pagos, juegos y comunidades de desarrolladores. Desde Argentina, con disponibilidad para mudarme.",
    share:
      "Producto y Developer Relations en pagos, juegos y comunidades de desarrolladores. Desde Argentina, con disponibilidad para mudarme.",
    locale: "es_AR",
    path: "/es",
  },
}
