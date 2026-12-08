"use client"

import { ArrowUpRight } from "lucide-react"
import { motion } from "framer-motion"
import { TiltCard } from "@/components/three-ux/tilt-card"

type LatestItem = {
  date: string
  text: string
  color: string
  href: string
  linkLabel: string
  external?: boolean
}

const latest: LatestItem[] = [
  {
    date: "Present",
    text: "Building BA Protege Plus with Innova Labs and LOTBA.",
    color: "bg-[#10B981]",
    href: "#ba-protege-plus",
    linkLabel: "See project",
  },
  {
    date: "Dec 2026",
    text: "Launched Katsociety, a browser game about a neighbourhood of paper kittens.",
    color: "bg-[#74ACDF]",
    href: "#katsociety",
    linkLabel: "See Katsociety",
  },
  {
    date: "Dec 2026",
    text: "Argentina.dev site relaunched: network map, community directory and automatic events.",
    color: "bg-[#74ACDF]",
    href: "https://argentinadev.vercel.app",
    linkLabel: "Open the site",
    external: true,
  },
  {
    date: "22 Nov 2026",
    text: "Mentor and judge at Cursor Hackathon Jujuy on the Tren Solar.",
    color: "bg-[#FF6B7A]",
    href: "#argentina-dev",
    linkLabel: "See Argentina.dev",
  },
  {
    date: "Nov 2026",
    text: "Launched Stellar Game Hub, a web launcher for games from the Stellar ecosystem.",
    color: "bg-[#74ACDF]",
    href: "#stellar-game-hub",
    linkLabel: "See Stellar Game Hub",
  },
  {
    date: "Nov 2026",
    text: "Built Space Tokens, an educational exoplanet game, for the NASA Space Apps pre-hackathon classes at UCASAL and UNSa.",
    color: "bg-[#74ACDF]",
    href: "#space-tokens",
    linkLabel: "See Space Tokens",
  },
  {
    date: "6 Nov 2026",
    text: "Workshop “IA para llegar al MVP” at NASA Space Apps Salta.",
    color: "bg-[#6366F1]",
    href: "#talks",
    linkLabel: "See talks",
  },
  {
    date: "Nov 2026",
    text: "GMI Cloud Clouder ambassador.",
    color: "bg-[#10B981]",
    href: "#talks",
    linkLabel: "See talks",
  },
  {
    date: "25–26 Oct 2026",
    text: "Mentor and judge at HackMeridian 2026 in Lisbon, for Cosmos Pay.",
    color: "bg-[#EC4899]",
    href: "#cosmos-pay",
    linkLabel: "See Cosmos Pay",
  },
  {
    date: "Oct 2026",
    text: "Submitted Agentic City to Superteam Earn / Colosseum.",
    color: "bg-[#F59E0B]",
    href: "#agentic-city",
    linkLabel: "See project",
  },
  {
    date: "11 Oct 2026",
    text: "Runa won Best Game at Tripothon S1 in São Paulo (Demo Day).",
    color: "bg-[#74ACDF]",
    href: "#runa",
    linkLabel: "See Runa",
  },
  {
    date: "8 Oct 2026",
    text: "Código Alerta workshop at UCASAL.",
    color: "bg-[#74ACDF]",
    href: "#talks",
    linkLabel: "See talks",
  },
  {
    date: "4 Oct 2026",
    text: "Presented MedFlow at NAVES IAE Business School.",
    color: "bg-[#8B5CF6]",
    href: "#medflow",
    linkLabel: "See MedFlow",
  },
  {
    date: "4 Oct 2026",
    text: "Mentored teams at the Solana IRL hackathon in Salta.",
    color: "bg-[#10B981]",
    href: "#talks",
    linkLabel: "See talks",
  },
  {
    date: "17 Sep 2026",
    text: "SDF + BAF Buildathon kick-off with Cosmos Pay.",
    color: "bg-[#74ACDF]",
    href: "#cosmos-pay",
    linkLabel: "See Cosmos Pay",
  },
  {
    date: "28–30 May 2026",
    text: "Organized the Arkiv x Puna Tech hackathon track and hosted the closing sunset event, with Cerveza Salta.",
    color: "bg-[#F59E0B]",
    href: "#argentina-dev",
    linkLabel: "See Argentina.dev",
  },
]

export function LatestSection() {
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
              Latest
            </h2>
            <p className="text-slate-100 text-base md:text-lg font-medium text-on-terrain">
              A short timeline. Open a project or talk to read the full story.
            </p>
          </motion.div>

          <ol className="space-y-3">
            {latest.map((item, index) => (
              <TiltCard as="li" key={`${item.date}-${item.href}-${item.text}`} max={4} className="card-frame rounded-[12px]">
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
                  {item.date}
                </span>
                <p className="text-white text-sm md:text-base font-semibold flex-1">{item.text}</p>
                <a
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex items-center gap-1 font-semibold text-[#74ACDF] text-sm whitespace-nowrap self-start sm:self-center"
                >
                  {item.linkLabel}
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
