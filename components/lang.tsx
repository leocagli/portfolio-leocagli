"use client"

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react"
import { LANG_COOKIE, META, type Lang, type Text } from "@/lib/i18n"

const LangContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({ lang: "en", setLang: () => {} })

/** The last section or project whose top has gone under the header: what the visitor is reading. */
function readingAnchor() {
  let found: { el: Element; top: number } | null = null
  for (const el of document.querySelectorAll("section[id], article[id], li[id]")) {
    const top = el.getBoundingClientRect().top
    if (top <= 160 && (!found || top >= found.top)) found = { el, top }
  }
  return found
}

/**
 * Holds the language in use. The page arrives already rendered in `initial`;
 * the switch swaps every text in place, so nothing reloads and carousels and
 * open lists stay as they were.
 */
export function LangProvider({ initial, children }: { initial: Lang; children: ReactNode }) {
  const [lang, setState] = useState(initial)
  const anchor = useRef<ReturnType<typeof readingAnchor>>(null)

  const setLang = useCallback((next: Lang) => {
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`
    if (next === document.documentElement.lang) return
    anchor.current = readingAnchor()
    // The effect below puts the page back in place; without this, browsers with
    // scroll anchoring would correct it a second time.
    document.documentElement.style.setProperty("overflow-anchor", "none")
    document.body.style.setProperty("overflow-anchor", "none")
    setState(next)
    document.documentElement.lang = next
    document.title = META[next].title
    // Same history entry, new address: a reload or a copied link keeps the language.
    window.history.replaceState(window.history.state, "", `/${next}${window.location.hash}`)
  }, [])

  // Spanish runs longer than English: keep the section being read where it was.
  useLayoutEffect(() => {
    if (!anchor.current) return
    const { el, top } = anchor.current
    anchor.current = null
    window.scrollBy({ top: el.getBoundingClientRect().top - top, behavior: "instant" })
    const frame = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        document.documentElement.style.removeProperty("overflow-anchor")
        document.body.style.removeProperty("overflow-anchor")
      }),
    )
    return () => cancelAnimationFrame(frame)
  }, [lang])

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

/** `t` picks the version of a text in the language in use. */
export function useLang() {
  const { lang, setLang } = useContext(LangContext)
  const t = useCallback((text: Text) => (typeof text === "string" ? text : text[lang]), [lang])
  return { lang, setLang, t }
}

const OPTIONS: { lang: Lang; label: string; name: string }[] = [
  { lang: "en", label: "ENG", name: "English" },
  { lang: "es", label: "ESP", name: "Español" },
]

/** ENG / ESP. Real links to /en and /es, so they also work before the script loads. */
export function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLang()

  const pick = (e: MouseEvent<HTMLAnchorElement>, next: Lang) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    setLang(next)
  }

  return (
    <div
      role="group"
      aria-label={t({ en: "Language", es: "Idioma" })}
      className={`flex-shrink-0 items-center rounded-[10px] border border-[#26324C] p-[3px] ${className}`}
    >
      {OPTIONS.map((option) => {
        const active = option.lang === lang
        return (
          <a
            key={option.lang}
            href={`/${option.lang}`}
            hrefLang={option.lang}
            lang={option.lang}
            aria-label={`${option.label}, ${option.name}`}
            aria-current={active ? "true" : undefined}
            onClick={(e) => pick(e, option.lang)}
            className={`relative inline-flex h-full min-w-[40px] items-center justify-center rounded-[7px] px-1.5 text-[13px] font-semibold leading-none transition-colors after:absolute after:inset-x-0 after:-inset-y-[6px] after:content-[''] ${
              active ? "bg-[#E8F0F9] text-[#0C1220]" : "text-[#B3C1D5] hover:text-white"
            }`}
          >
            {option.label}
          </a>
        )
      })}
    </div>
  )
}
