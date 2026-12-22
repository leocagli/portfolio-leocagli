"use client"

import { Award, Trophy, ArrowUpRight } from "lucide-react"
import { motion } from "framer-motion"
import { TiltCard } from "@/components/three-ux/tilt-card"
import { useLang } from "@/components/lang"
import type { Text } from "@/lib/i18n"

type AwardItem = {
  title: Text
  description: Text
  icon: typeof Trophy
  color: string
  image?: string
  href?: string
  linkLabel?: Text
}

const awards: AwardItem[] = [
  {
    title: { en: "Tripothon S1, São Paulo", es: "Tripothon S1, São Paulo" },
    description: {
      en: "Best Game — Runa. Live game at playruna.vercel.app.",
      es: "Best Game (mejor juego), con Runa. Se juega en playruna.vercel.app.",
    },
    icon: Trophy,
    color: "bg-[#FF6B7A]",
    image: "/images/tripothon-winner-runa.webp",
    href: "https://playruna.vercel.app",
    linkLabel: { en: "Play Runa", es: "Jugar a Runa" },
  },
  {
    title: "ETHGlobal Buenos Aires",
    description: {
      en: "3rd place — Yellow Track with Previate · US$3k",
      es: "3.er puesto en el track Yellow, con Previate · US$3.000",
    },
    icon: Trophy,
    color: "bg-[#F5C451]",
  },
  {
    title: "Stellar Give Hackathon",
    description: { en: "1st place · US$2k", es: "1.er puesto · US$2.000" },
    icon: Trophy,
    color: "bg-[#74ACDF]",
  },
  {
    title: "Meridian Rio",
    description: { en: "Top 5 with Tralala Contracts", es: "Top 5 con Tralala Contracts" },
    icon: Award,
    color: "bg-[#6366F1]",
  },
  {
    title: "Instawards",
    description: { en: "US$10k, no equity — with Cosmos Pay", es: "US$10.000 sin ceder equity, con Cosmos Pay" },
    icon: Trophy,
    color: "bg-[#10B981]",
  },
  {
    title: "Y-Hat Hackathon UBA Exactas",
    description: { en: "3rd place — AI Track with Provi.ia", es: "3.er puesto en el track de IA, con Provi.ia" },
    icon: Award,
    color: "bg-[#EC4899]",
    image: "/images/y-hat-provi-certificate.jpeg",
  },
  {
    title: "Pulso Hackathon by Stellar",
    description: { en: "Winner with Cosmos Pay", es: "Ganador con Cosmos Pay" },
    icon: Trophy,
    color: "bg-[#F59E0B]",
  },
  {
    title: "Aleph Hackathon 2026",
    description: { en: "2nd place — General Track with Runa", es: "2.º puesto en el track General, con Runa" },
    icon: Trophy,
    color: "bg-[#8B5CF6]",
  },
  {
    title: "Aleph Hackathon 2025",
    description: {
      en: "2nd place — Citrea Track with TrueBlock, a news-verification project",
      es: "2.º puesto en el track Citrea, con TrueBlock, un proyecto de verificación de noticias",
    },
    icon: Trophy,
    color: "bg-[#8B5CF6]",
  },
]

export function AwardsSection() {
  const { t } = useLang()
  return (
    <section id="awards" className="container mx-auto px-4 py-14 md:py-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-10 md:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-3 text-on-terrain">
            {t({ en: "Hackathons, grants & awards", es: "Hackathons, grants y premios" })}
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {awards.map((award, index) => {
            const IconComponent = award.icon
            return (
              <TiltCard key={index} className="h-full card-frame rounded-[14px]" max={7}>
              <motion.article
                className="card-glass rounded-[14px] p-6 text-center h-full"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
              >
                <div
                  className="w-16 h-16 bg-[#1A2740] border border-[#26324C] rounded-[12px] flex items-center justify-center mx-auto mb-4"
                >
                  <IconComponent className="w-8 h-8 text-black" />
                </div>
                {award.image && (
                  <img
                    src={award.image}
                    alt={t(award.title)}
                    className="w-full h-28 object-cover object-center border border-white/20 rounded-xl mb-4"
                  />
                )}
                <h3 className="text-lg font-bold text-white mb-1">{t(award.title)}</h3>
                <p className="text-slate-300 text-sm font-medium">{t(award.description)}</p>
                {award.href && (
                  <a
                    href={award.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 mt-3 font-semibold text-[#74ACDF] text-sm"
                  >
                    {t(award.linkLabel ?? { en: "View", es: "Ver" })}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </motion.article>
              </TiltCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
