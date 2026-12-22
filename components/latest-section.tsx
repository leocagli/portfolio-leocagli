"use client"

import { ArrowUpRight } from "lucide-react"
import { motion } from "framer-motion"
import { TiltCard } from "@/components/three-ux/tilt-card"
import { useLang } from "@/components/lang"
import type { Text } from "@/lib/i18n"

type LatestItem = {
  date: Text
  text: Text
  color: string
  href: string
  linkLabel: Text
  external?: boolean
}

const latest: LatestItem[] = [
  {
    date: { en: "Present", es: "Actualidad" },
    text: {
      en: "Building BA Protege Plus with Innova Labs and LOTBA.",
      es: "Desarrollo BA Protege Plus con Innova Labs y LOTBA.",
    },
    color: "bg-[#10B981]",
    href: "#ba-protege-plus",
    linkLabel: { en: "See project", es: "Ver proyecto" },
  },
  {
    date: { en: "Dec 2026", es: "Dic. 2026" },
    text: {
      en: "Launched Katsociety, a browser game about a neighbourhood of paper kittens.",
      es: "Lancé Katsociety, un juego para el navegador sobre un barrio de gatitos de papel.",
    },
    color: "bg-[#74ACDF]",
    href: "#katsociety",
    linkLabel: { en: "See Katsociety", es: "Ver Katsociety" },
  },
  {
    date: { en: "Dec 2026", es: "Dic. 2026" },
    text: {
      en: "Argentina.dev site relaunched: network map, community directory and automatic events.",
      es: "Nuevo sitio de Argentina.dev: mapa de la red, directorio de comunidades y eventos automáticos.",
    },
    color: "bg-[#74ACDF]",
    href: "https://argentinadev.com",
    linkLabel: { en: "Open the site", es: "Abrir el sitio" },
    external: true,
  },
  {
    date: { en: "22 Nov 2026", es: "22 nov. 2026" },
    text: {
      en: "Mentor and judge at Cursor Hackathon Jujuy on the Tren Solar.",
      es: "Mentor y jurado en Cursor Hackathon Jujuy, a bordo del Tren Solar.",
    },
    color: "bg-[#FF6B7A]",
    href: "#argentina-dev",
    linkLabel: { en: "See Argentina.dev", es: "Ver Argentina.dev" },
  },
  {
    date: { en: "Nov 2026", es: "Nov. 2026" },
    text: {
      en: "Launched Stellar Game Hub, a web launcher for games from the Stellar ecosystem.",
      es: "Lancé Stellar Game Hub, un launcher web para juegos del ecosistema Stellar.",
    },
    color: "bg-[#74ACDF]",
    href: "#stellar-game-hub",
    linkLabel: { en: "See Stellar Game Hub", es: "Ver Stellar Game Hub" },
  },
  {
    date: { en: "Nov 2026", es: "Nov. 2026" },
    text: {
      en: "Built Space Tokens, an educational exoplanet game, for the NASA Space Apps pre-hackathon classes at UCASAL and UNSa.",
      es: "Desarrollé Space Tokens, un juego educativo sobre exoplanetas, para las clases previas al hackathon NASA Space Apps en UCASAL y UNSa.",
    },
    color: "bg-[#74ACDF]",
    href: "#space-tokens",
    linkLabel: { en: "See Space Tokens", es: "Ver Space Tokens" },
  },
  {
    date: { en: "6 Nov 2026", es: "6 nov. 2026" },
    text: {
      en: "Workshop “IA para llegar al MVP” at NASA Space Apps Salta.",
      es: "Taller “IA para llegar al MVP” en NASA Space Apps Salta.",
    },
    color: "bg-[#6366F1]",
    href: "#talks",
    linkLabel: { en: "See talks", es: "Ver charlas" },
  },
  {
    date: { en: "Nov 2026", es: "Nov. 2026" },
    text: { en: "GMI Cloud Clouder ambassador.", es: "Embajador Clouder de GMI Cloud." },
    color: "bg-[#10B981]",
    href: "#talks",
    linkLabel: { en: "See talks", es: "Ver charlas" },
  },
  {
    date: { en: "25–26 Oct 2026", es: "25–26 oct. 2026" },
    text: {
      en: "Mentor and judge at HackMeridian 2026 in Lisbon, for Cosmos Pay.",
      es: "Mentor y jurado en HackMeridian 2026, en Lisboa, por Cosmos Pay.",
    },
    color: "bg-[#EC4899]",
    href: "#cosmos-pay",
    linkLabel: { en: "See Cosmos Pay", es: "Ver Cosmos Pay" },
  },
  {
    date: { en: "Oct 2026", es: "Oct. 2026" },
    text: {
      en: "Submitted Agentic City to Superteam Earn / Colosseum.",
      es: "Presenté Agentic City en Superteam Earn / Colosseum.",
    },
    color: "bg-[#F59E0B]",
    href: "#agentic-city",
    linkLabel: { en: "See project", es: "Ver proyecto" },
  },
  {
    date: { en: "11 Oct 2026", es: "11 oct. 2026" },
    text: {
      en: "Runa won Best Game at Tripothon S1 in São Paulo (Demo Day).",
      es: "Runa ganó el premio Best Game en Tripothon S1, en São Paulo (Demo Day).",
    },
    color: "bg-[#74ACDF]",
    href: "#runa",
    linkLabel: { en: "See Runa", es: "Ver Runa" },
  },
  {
    date: { en: "8 Oct 2026", es: "8 oct. 2026" },
    text: { en: "Código Alerta workshop at UCASAL.", es: "Taller Código Alerta en UCASAL." },
    color: "bg-[#74ACDF]",
    href: "#talks",
    linkLabel: { en: "See talks", es: "Ver charlas" },
  },
  {
    date: { en: "4 Oct 2026", es: "4 oct. 2026" },
    text: {
      en: "Presented MedFlow at NAVES IAE Business School.",
      es: "Presenté MedFlow en NAVES, de IAE Business School.",
    },
    color: "bg-[#8B5CF6]",
    href: "#medflow",
    linkLabel: { en: "See MedFlow", es: "Ver MedFlow" },
  },
  {
    date: { en: "4 Oct 2026", es: "4 oct. 2026" },
    text: {
      en: "Mentored teams at the Solana IRL hackathon in Salta.",
      es: "Fui mentor de equipos en el hackathon Solana IRL, en Salta.",
    },
    color: "bg-[#10B981]",
    href: "#talks",
    linkLabel: { en: "See talks", es: "Ver charlas" },
  },
  {
    date: { en: "17 Sep 2026", es: "17 sept. 2026" },
    text: {
      en: "SDF + BAF Buildathon kick-off with Cosmos Pay.",
      es: "Kick-off del Buildathon de SDF + BAF con Cosmos Pay.",
    },
    color: "bg-[#74ACDF]",
    href: "#cosmos-pay",
    linkLabel: { en: "See Cosmos Pay", es: "Ver Cosmos Pay" },
  },
  {
    date: { en: "28–30 May 2026", es: "28–30 may. 2026" },
    text: {
      en: "Organized the Arkiv x Puna Tech hackathon track and hosted the closing sunset event, with Cerveza Salta.",
      es: "Organicé el track Arkiv x Puna Tech del hackathon y fui anfitrión del sunset de cierre, con Cerveza Salta.",
    },
    color: "bg-[#F59E0B]",
    href: "#argentina-dev",
    linkLabel: { en: "See Argentina.dev", es: "Ver Argentina.dev" },
  },
]

export function LatestSection() {
  const { t } = useLang()
  return (
    <section id="latest" className="bg-transparent py-14 md:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-3 text-on-terrain">
              {t({ en: "Latest", es: "Novedades" })}
            </h2>
            <p className="text-slate-100 text-base md:text-lg font-medium text-on-terrain">
              {t({
                en: "A short timeline. Open a project or talk to read the full story.",
                es: "Una línea de tiempo corta. Abrí un proyecto o una charla para leer la historia completa.",
              })}
            </p>
          </motion.div>

          <ol className="space-y-3">
            {latest.map((item, index) => (
              <TiltCard as="li" key={index} max={4} className="card-frame rounded-[12px]">
              <motion.div
                className="card-glass rounded-[12px] p-4 md:px-5 md:py-4 flex flex-col sm:flex-row sm:items-center gap-3"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.25) }}
              >
                <span
                  className="text-[#74ACDF] text-sm md:text-[15px] font-semibold self-start whitespace-nowrap tabular-nums sm:w-[7.5rem] flex-shrink-0"
                >
                  {t(item.date)}
                </span>
                <p className="text-white text-sm md:text-base font-semibold flex-1">{t(item.text)}</p>
                <a
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex items-center gap-1 font-semibold text-[#74ACDF] text-sm whitespace-nowrap self-start sm:self-center"
                >
                  {t(item.linkLabel)}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </motion.div>
              </TiltCard>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
