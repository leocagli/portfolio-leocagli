"use client"

import { Download, Mail, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

// Shown next to the name: inline on wide screens, as a second row on narrower ones.
const roles = ["Project manager", "AI & Web3 solutions", "Community builder"]

function Roles({ className, lead = false }: { className: string; lead?: boolean }) {
  return (
    <span className={className}>
      {roles.map((role, i) => (
        <span key={role} className="inline-flex items-baseline whitespace-nowrap">
          {(lead || i > 0) && (
            <span aria-hidden="true" className="mx-1 sm:mx-2 text-[#4A5A7A]">
              |
            </span>
          )}
          {role}
        </span>
      ))}
    </span>
  )
}

const navLinks = [
  { href: "#latest", label: "Latest" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#awards", label: "Awards" },
  { href: "#talks", label: "Talks" },
  { href: "#education", label: "Education" },
]

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="sticky top-0 z-50 bg-[#0C1220] border-b border-[#26324C] px-4">
      <nav className="flex items-center justify-between gap-2 sm:gap-4 py-3 max-w-7xl mx-auto">
        <a href="/" className="flex items-baseline flex-shrink-0 text-white">
          <span className="font-display text-[16px] sm:text-[17px] lg:text-lg font-extrabold leading-none tracking-[-0.02em]">
            Leonardo Cagliero
          </span>
          <Roles lead className="hidden xl:inline-flex items-baseline text-[14px] font-medium text-[#B3C1D5]" />
        </a>

        <div className="hidden md:flex items-center gap-3 lg:gap-5 flex-1 justify-center xl:justify-end xl:pr-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] lg:text-[16px] font-normal leading-[20px] text-[#B3C1D5] hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Button
            className="md:hidden bg-transparent hover:bg-white/10 text-white p-1.5 h-auto"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
          <Button
            asChild
            className="bg-transparent border border-[#26324C] text-white hover:bg-transparent hover:border-[#74ACDF] hover:text-white rounded-[10px] px-3 h-11 flex-shrink-0 text-[15px] font-semibold max-[359px]:hidden"
          >
            <a href="/cv/Leonardo-Cagliero-CV.pdf" download="Leonardo-Cagliero-CV.pdf" aria-label="Download CV (PDF)">
              <Download className="w-4 h-4" strokeWidth={2.5} />
              CV
            </a>
          </Button>
          <Button
            asChild
            className="bg-[#F5C451] text-[#0C1220] hover:bg-[#FAD67E] rounded-[10px] px-3 sm:px-4 h-11 min-w-[44px] flex-shrink-0"
          >
            <a href="mailto:leocagli@gmail.com" aria-label="Email Leonardo">
              <Mail className="w-6 h-6" strokeWidth={2.5} />
            </a>
          </Button>
        </div>
      </nav>

      <p className="xl:hidden max-w-7xl mx-auto -mt-1 pb-2.5 text-[clamp(9.6px,3.05vw,13.5px)] font-medium leading-none text-[#B3C1D5]">
        <Roles className="inline-flex flex-wrap items-baseline gap-y-1" />
      </p>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-[#26324C] py-4 max-w-7xl mx-auto">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[18px] font-bold leading-[20px] hover:opacity-70 transition-opacity"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
