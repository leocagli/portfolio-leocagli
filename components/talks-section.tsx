"use client"

import { ArrowUpRight } from "lucide-react"
import { motion } from "framer-motion"
import { MediaCarousel, type MediaSlide } from "@/components/media-carousel"
import { TiltCard } from "@/components/three-ux/tilt-card"
import { useLang } from "@/components/lang"
import type { Text } from "@/lib/i18n"

type TalkLink = { href: string; label: Text }

type Talk = {
  title: Text
  detail: Text
  color: string
  media?: MediaSlide[]
  links?: TalkLink[]
}

const talks: Talk[] = [
  {
    title: "NASA Space Apps Salta",
    detail: {
      en: "Workshop “IA para llegar al MVP” (AI to reach your MVP). Friday 6 Nov 2026, 14:00–16:00, UCASAL, Aula 6, Edificio 9.",
      es: "Taller “IA para llegar al MVP”. Viernes 6 de noviembre de 2026, de 14:00 a 16:00, UCASAL, Aula 6, Edificio 9.",
    },
    color: "bg-[#6366F1]",
    media: [
      {
        src: "/images/nasa-space-apps-salta-taller.webp",
        alt: {
          en: "Flyer for the workshop IA para llegar al MVP at NASA Space Apps Salta, Friday 6 November, 14–16h, UCASAL.",
          es: "Flyer del taller IA para llegar al MVP en NASA Space Apps Salta, viernes 6 de noviembre, de 14 a 16 h, UCASAL.",
        },
      },
    ],
  },
  {
    title: "BNB Agent Studio Workshop",
    detail: {
      en: "Gave the BNB Agent Studio Workshop at BNB Builder Session: Salta, organized by BNB Chain LatAm. Saturday 26th, starting at 11:30.",
      es: "Di el BNB Agent Studio Workshop en BNB Builder Session: Salta, organizado por BNB Chain LatAm. Sábado 26, desde las 11:30.",
    },
    color: "bg-[#F5C451]",
    media: [
      {
        src: "/images/bnb-workshop-salta.webp",
        alt: {
          en: "Leonardo Cagliero giving the BNB Agent Studio Workshop at BNB Builder Session: Salta.",
          es: "Leonardo Cagliero dando el BNB Agent Studio Workshop en BNB Builder Session: Salta.",
        },
      },
    ],
  },
  {
    title: "Código Alerta — UCASAL",
    detail: {
      en: "Taller N°2, “Fake news theory and information verification.” Extension project of UCASAL Facultad de Ciencias Jurídicas. Virtual, 8 Oct 2026. I spoke as Product Manager, Salta Dev.",
      es: "Taller N.° 2, sobre teoría de las fake news y verificación de la información. Proyecto de extensión de la Facultad de Ciencias Jurídicas de UCASAL. Virtual, 8 de octubre de 2026. Participé como Product Manager de Salta Dev.",
    },
    color: "bg-[#74ACDF]",
    media: [
      {
        src: "/images/codigo-alerta-ucasal-speaker.webp",
        alt: {
          en: "Leonardo Cagliero speaking at the Código Alerta workshop.",
          es: "Leonardo Cagliero hablando en el taller Código Alerta.",
        },
      },
      {
        src: "/images/codigo-alerta-ucasal-taller.webp",
        alt: {
          en: "Código Alerta workshop on fake news theory and information verification.",
          es: "Taller Código Alerta sobre teoría de las fake news y verificación de la información.",
        },
      },
    ],
  },
  {
    title: {
      en: "Talk at UTN Córdoba — “Cómo descentralizamos”",
      es: "Charla en UTN Córdoba: “Cómo descentralizamos”",
    },
    detail: {
      en: "Panel on stage with the NGO Bitcoin Argentina. Title: “Cómo descentralizamos” (How do we decentralize?).",
      es: "Panel en el escenario junto a la ONG Bitcoin Argentina, con el título “Cómo descentralizamos”.",
    },
    color: "bg-[#334155]",
    media: [
      {
        src: "/images/utn-cordoba-bitcoin-argentina-talk.webp",
        alt: {
          en: "Leonardo Cagliero on a panel at UTN Córdoba with Bitcoin Argentina.",
          es: "Leonardo Cagliero en un panel en UTN Córdoba con Bitcoin Argentina.",
        },
      },
      {
        type: "video",
        src: "/video/utn-cordoba-talk.mp4",
        poster: "/images/utn-cordoba-poster.webp",
        alt: {
          en: "Short clip from the talk Cómo descentralizamos at UTN Córdoba.",
          es: "Fragmento de la charla Cómo descentralizamos en UTN Córdoba.",
        },
      },
    ],
  },
  {
    title: { en: "Solana IRL hackathon, Salta", es: "Hackathon Solana IRL, Salta" },
    detail: { en: "Mentored teams, 4 Oct 2026.", es: "Mentor de equipos, 4 de octubre de 2026." },
    color: "bg-[#10B981]",
    links: [
      {
        href: "https://www.linkedin.com/posts/leocagli_ayer-estuve-mentoreando-equipos-en-el-hackath%C3%B3n-activity-7512542004531204097-qVDo",
        label: { en: "LinkedIn post", es: "Publicación en LinkedIn" },
      },
    ],
  },
  {
    title: { en: "GMI Cloud Clouder ambassador", es: "Embajador Clouder de GMI Cloud" },
    detail: { en: "Ambassador program, Nov 2026.", es: "Programa de embajadores, noviembre de 2026." },
    color: "bg-[#10B981]",
  },
]

export function TalksSection() {
  const { t } = useLang()
  return (
    <section id="talks" className="bg-transparent py-14 md:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-10 md:mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-3 text-on-terrain">
              {t({ en: "Talks & workshops", es: "Charlas y talleres" })}
            </h2>
            <p className="text-slate-100 text-base md:text-lg font-medium text-on-terrain">
              {t({
                en: "Mentoring, talks and workshops that are not tied to a single project.",
                es: "Mentorías, charlas y talleres que no dependen de un solo proyecto.",
              })}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {talks.map((talk, index) => (
              <TiltCard key={index} className="h-full card-frame rounded-[16px]" max={5}>
              <motion.article
                className="card-glass rounded-[16px] overflow-hidden h-full"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.2) }}
              >
                <div className="bg-[#F5C451] h-[3px]" />
                <div className="p-6 md:p-8">
                  <h3 className="text-xl md:text-2xl font-bold mb-2 text-white">{t(talk.title)}</h3>
                  <p className="text-slate-300 font-medium leading-relaxed mb-4">{t(talk.detail)}</p>
                  {talk.media && talk.media.length > 0 && (
                    <div className="mb-4">
                      <MediaCarousel items={talk.media} />
                    </div>
                  )}
                  {talk.links?.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#74ACDF] text-sm"
                    >
                      {t(link.label)}
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </motion.article>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
