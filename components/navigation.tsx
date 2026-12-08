"use client"

import { Mail, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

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
      <nav className="flex items-center justify-between py-3 max-w-6xl mx-auto">
        <a href="/" className="text-lg md:text-xl font-bold leading-none flex-shrink-0 font-extrabold tracking-tight text-white">
          Leonardo Cagliero
        </a>

        <div className="hidden md:flex items-center gap-4 lg:gap-5 flex-1 justify-center">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[16px] font-normal leading-[20px] text-[#B3C1D5] hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            className="md:hidden bg-transparent hover:bg-white/10 text-white p-2 h-auto"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
          <Button
            asChild
            className="bg-[#F5C451] text-[#0C1220] hover:bg-[#FAD67E] rounded-[10px] px-4 h-11 min-w-[44px] flex-shrink-0"
          >
            <a href="mailto:leocagli@gmail.com" aria-label="Email Leonardo">
              <Mail className="w-6 h-6" strokeWidth={2.5} />
            </a>
          </Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-[#26324C] py-4 max-w-6xl mx-auto">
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
