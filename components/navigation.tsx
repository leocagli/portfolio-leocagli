"use client"

import { Download, Mail, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { LangSwitch, useLang } from "@/components/lang"
import { CV, type Text } from "@/lib/i18n"

// Shown next to the name: inline on wide screens, as a second row on narrower ones.
const roles: Text[] = [
  "Project manager",
  { en: "AI & Web3 solutions", es: "Soluciones de IA y Web3" },
  { en: "Community builder", es: "Creador de comunidades" },
]

function Roles({ className, lead = false }: { className: string; lead?: boolean }) {
  const { t } = useLang()
  return (
    <span className={className}>
      {roles.map((role, i) => (
        <span
          key={i}
          // Phones: the last role takes the second line, without a stray divider.
          className={`inline-flex items-baseline whitespace-nowrap ${i === roles.length - 1 ? "max-[479px]:basis-full" : ""}`}
        >
          {(lead || i > 0) && (
            <span
              aria-hidden="true"
              className={`mx-1 sm:mx-2 text-[#4A5A7A] ${i === roles.length - 1 ? "max-[479px]:hidden" : ""}`}
            >
              |
            </span>
          )}
          {t(role)}
        </span>
      ))}
    </span>
  )
}

const navLinks: { href: string; label: Text }[] = [
  { href: "#latest", label: { en: "Latest", es: "Novedades" } },
  { href: "#experience", label: { en: "Experience", es: "Experiencia" } },
  { href: "#projects", label: { en: "Projects", es: "Proyectos" } },
  { href: "#awards", label: { en: "Awards", es: "Premios" } },
  { href: "#talks", label: { en: "Talks", es: "Charlas" } },
  { href: "#education", label: { en: "Education", es: "Formación" } },
]

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { lang, t } = useLang()

  return (
    <div className="sticky top-0 z-50 bg-[#0C1220] border-b border-[#26324C] px-4">
      <nav className="flex items-center justify-between gap-2 sm:gap-4 py-3 max-w-7xl min-[1600px]:max-w-[1500px] mx-auto">
        <a href={`/${lang}`} className="flex items-baseline flex-shrink-0 text-white">
          <span className="font-display text-[16px] sm:text-[17px] lg:text-lg font-extrabold leading-none tracking-[-0.02em]">
            Leonardo Cagliero
          </span>
          <Roles lead className="hidden min-[1600px]:inline-flex items-baseline text-[14px] font-medium text-[#B3C1D5]" />
        </a>

        <div className="hidden lg:flex items-center gap-4 xl:gap-5 flex-1 justify-center xl:justify-end xl:pr-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] xl:text-[16px] font-normal leading-[20px] text-[#B3C1D5] hover:text-white transition-colors"
            >
              {t(link.label)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <LangSwitch className="hidden min-[480px]:inline-flex h-11" />
          <Button
            className="lg:hidden bg-transparent hover:bg-white/10 text-white p-1.5 h-auto"
            aria-label={isMenuOpen ? t({ en: "Close menu", es: "Cerrar menú" }) : t({ en: "Open menu", es: "Abrir menú" })}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
          <Button
            asChild
            className="bg-transparent border border-[#26324C] text-white hover:bg-transparent hover:border-[#74ACDF] hover:text-white rounded-[10px] px-3 h-11 flex-shrink-0 text-[15px] font-semibold max-[359px]:hidden"
          >
            <a
              href={CV[lang].href}
              download={CV[lang].file}
              aria-label={t({ en: "Download CV in English (PDF)", es: "Descargar CV en español (PDF)" })}
            >
              <Download className="w-4 h-4" strokeWidth={2.5} />
              CV
            </a>
          </Button>
          <Button
            asChild
            className="bg-[#F5C451] text-[#0C1220] hover:bg-[#FAD67E] rounded-[10px] px-3 sm:px-4 h-11 min-w-[44px] flex-shrink-0"
          >
            <a href="mailto:leocagli@gmail.com" aria-label={t({ en: "Email Leonardo", es: "Escribirle a Leonardo por correo" })}>
              <Mail className="w-6 h-6" strokeWidth={2.5} />
            </a>
          </Button>
        </div>
      </nav>

      <div className="min-[1600px]:hidden flex items-center justify-between gap-3 max-w-7xl mx-auto -mt-1 pb-2.5">
        <p className="text-[clamp(10px,2.95vw,13.5px)] min-[480px]:text-[13.5px] font-medium leading-none text-[#B3C1D5]">
          <Roles className="inline-flex flex-wrap items-baseline gap-y-1.5" />
        </p>
        {/* Phones: the first row is full, so the switch sits here, always in view. */}
        <LangSwitch className="inline-flex min-[480px]:hidden h-9" />
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-[#26324C] py-4 max-w-7xl mx-auto">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[18px] font-bold leading-[20px] hover:opacity-70 transition-opacity"
                onClick={() => setIsMenuOpen(false)}
              >
                {t(link.label)}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
