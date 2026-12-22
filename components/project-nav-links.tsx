"use client"

import { useLang } from "@/components/lang"

export const PROJECT_LINKS = [
  { href: "#cosmos-pay", label: "Cosmos Pay" },
  { href: "#ba-protege-plus", label: "BA Protege Plus" },
  { href: "#katsociety", label: "Katsociety" },
  { href: "#space-tokens", label: "Space Tokens" },
  { href: "#stellar-game-hub", label: "Stellar Game Hub" },
  { href: "#medflow", label: "MedFlow" },
  { href: "#runa", label: "Runa" },
  { href: "#agentic-city", label: "Agentic City" },
  { href: "#argentina-dev", label: "Argentina.dev" },
] as const

export function ProjectNavLinks({ className = "" }: { className?: string }) {
  const { t } = useLang()
  return (
    <nav aria-label={t({ en: "Projects", es: "Proyectos" })} className={`flex flex-wrap justify-center gap-2 ${className}`}>
      {PROJECT_LINKS.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="text-sm font-semibold px-3 py-2 rounded-[8px] border border-[#26324C] bg-[#0C1220]/60 text-white hover:border-[#F5C451] hover:text-[#F5C451] transition-colors"
        >
          {link.label}
        </a>
      ))}
    </nav>
  )
}
