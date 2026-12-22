"use client"

import { Linkedin, Github, Twitter, Mail } from "lucide-react"
import { motion } from "framer-motion"
import { useLang } from "@/components/lang"
import type { Text } from "@/lib/i18n"

const navLinks: { href: string; label: Text }[] = [
  { href: "#top", label: { en: "Home", es: "Inicio" } },
  { href: "#latest", label: { en: "Latest", es: "Novedades" } },
  { href: "#experience", label: { en: "Experience", es: "Experiencia" } },
  { href: "#projects", label: { en: "Projects", es: "Proyectos" } },
  { href: "#awards", label: { en: "Awards", es: "Premios" } },
  { href: "#talks", label: { en: "Talks", es: "Charlas" } },
  { href: "#education", label: { en: "Education", es: "Formación" } },
]

const projectLinks: { href: string; label: Text }[] = [
  { href: "https://cosmospay.lat", label: "cosmospay.lat" },
  { href: "https://cosmosapp.lat", label: "cosmosapp.lat" },
  { href: "#projects", label: "Argentina.dev" },
  { href: "https://stellargame.vercel.app", label: "Stellar Game Hub" },
  { href: "https://katsociety.vercel.app", label: "Katsociety" },
  { href: "https://space-tokens.vercel.app", label: "Space Tokens" },
  { href: "https://github.com/Bitcoindefi/runa", label: "Runa" },
  { href: "https://github.com/Bitcoindefi/agentic-city", label: "Agentic City" },
  { href: "https://github.com/Bitcoindefi", label: { en: "More on GitHub", es: "Más en GitHub" } },
]

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="bg-black/50 backdrop-blur-md text-white py-12 md:py-16 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
            <div>
              <span className="text-xl font-bold block mb-4">Leonardo Cagliero</span>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                {t({
                  en: "Product & Developer Relations. Based in Argentina. Open to relocation.",
                  es: "Producto y Developer Relations. Desde Argentina, con disponibilidad para mudarme.",
                })}
              </p>
              <div className="flex gap-3">
                <a
                  href="https://linkedin.com/in/leocagli"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-[#1A2740] border border-[#26324C] rounded-full flex items-center justify-center hover:border-[#74ACDF] transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://github.com/leocagli"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 transition-opacity"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://x.com/leocagli"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 transition-opacity"
                  aria-label="X/Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="mailto:leocagli@gmail.com"
                  className="w-10 h-10 bg-[#1A2740] border border-[#26324C] rounded-full flex items-center justify-center hover:border-[#74ACDF] transition-colors"
                  aria-label={t({ en: "Email", es: "Correo" })}
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-4">{t({ en: "Navigation", es: "Navegación" })}</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                {navLinks.map((link) => (
                  <li key={link.href + t(link.label)}>
                    <a href={link.href} className="hover:text-white transition-colors">
                      {t(link.label)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">{t({ en: "Projects", es: "Proyectos" })}</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                {projectLinks.map((link) => (
                  <li key={link.href + t(link.label)}>
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="hover:text-white transition-colors"
                    >
                      {t(link.label)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">{t({ en: "Contact", es: "Contacto" })}</h3>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:leocagli@gmail.com" className="hover:text-white transition-colors">
                    leocagli@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4" />
                  <a
                    href="https://linkedin.com/in/leocagli"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    /in/leocagli
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Github className="w-4 h-4" />
                  <a
                    href="https://github.com/leocagli"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    @leocagli
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Twitter className="w-4 h-4" />
                  <a
                    href="https://x.com/leocagli"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    @leocagli
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <motion.div
            className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p>{t({ en: "Built from Salta, Argentina.", es: "Hecho desde Salta, Argentina." })}</p>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
