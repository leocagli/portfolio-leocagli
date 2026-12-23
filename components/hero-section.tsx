"use client"

import { ArrowRight, Briefcase, ChevronLeft, ChevronRight, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect, useCallback } from "react"
import dynamic from "next/dynamic"
import { ProjectNavLinks } from "@/components/project-nav-links"
import { useLang } from "@/components/lang"
import { CV, type Text } from "@/lib/i18n"

// Same heading as the carousel, shown while it loads.
function ProjectNavLoading() {
  const { t } = useLang()
  return (
    <div className="mt-2 md:mt-4">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">
        {t({ en: "Explore projects", es: "Explorá los proyectos" })}
      </h2>
      <p className="text-slate-100 text-sm md:text-base font-medium text-center mb-5 text-on-terrain">
        {t({
          en: "Open a project to read the full story in one place.",
          es: "Abrí un proyecto para leer toda su historia en un solo lugar.",
        })}
      </p>
      <ProjectNavLinks />
    </div>
  )
}

const HeroProjectNav = dynamic(
  () => import("@/components/hero-project-nav").then((m) => m.HeroProjectNav),
  {
    ssr: false,
    loading: () => <ProjectNavLoading />,
  },
)

const profilePhotos: { src: string; alt: Text }[] = [
  {
    src: "/images/profile.jpeg",
    alt: {
      en: "Leonardo Cagliero speaking at a blockchain conference",
      es: "Leonardo Cagliero hablando en una conferencia sobre blockchain",
    },
  },
  {
    src: "/images/profile-blue-wall.webp",
    alt: {
      en: "Leonardo Cagliero in a white shirt and black tie, standing with two other people in front of a blue wall",
      es: "Leonardo Cagliero de camisa blanca y corbata negra, parado con otras dos personas frente a una pared azul",
    },
  },
  {
    src: "/images/profile-on-camera.webp",
    alt: {
      en: "Leonardo Cagliero being filmed for an interview",
      es: "Leonardo Cagliero frente a cámara durante una entrevista",
    },
  },
  {
    src: "/images/profile-laptop-outdoors.webp",
    alt: {
      en: "Leonardo Cagliero going over a laptop with another person outdoors, with mountains behind",
      es: "Leonardo Cagliero revisando una notebook con otra persona al aire libre, con montañas de fondo",
    },
  },
  {
    src: "/images/profile-blockchain-faces.webp",
    alt: {
      en: "Leonardo Cagliero in a white lab coat at HackMeridian, in a Blockchain Faces portrait",
      es: "Leonardo Cagliero con guardapolvo blanco en HackMeridian, en un retrato de Blockchain Faces",
    },
  },
  {
    src: "/images/profile-talking-outdoors.webp",
    alt: {
      en: "Leonardo Cagliero talking with another person outdoors, a laptop under his arm",
      es: "Leonardo Cagliero charlando con otra persona al aire libre, con una notebook bajo el brazo",
    },
  },
  {
    src: "/images/profile-puna-tech.jpeg",
    alt: {
      en: "Leonardo Cagliero speaking as staff at PunaTech 2026 in Salta, Argentina",
      es: "Leonardo Cagliero hablando como parte del staff en PunaTech 2026, en Salta, Argentina",
    },
  },
  {
    src: "/images/profile-cabildo-tech.webp",
    alt: {
      en: "Leonardo Cagliero speaking at Cabildo Tech in Jujuy",
      es: "Leonardo Cagliero hablando en Cabildo Tech, en Jujuy",
    },
  },
]

const statusItems: Text[] = [
  { en: "Open to work", es: "Disponible para trabajar" },
  { en: "Open to relocation", es: "Disponible para mudarme" },
  "UTC-3",
  { en: "Spanish native", es: "Español nativo" },
  { en: "English professional", es: "Inglés profesional" },
  { en: "Portuguese conversational", es: "Portugués conversacional" },
]

export function HeroSection() {
  const [current, setCurrent] = useState(0)
  const { lang, t } = useLang()

  const goTo = useCallback((index: number) => {
    setCurrent((index + profilePhotos.length) % profilePhotos.length)
  }, [])

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % profilePhotos.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <>
    <section id="top" className="hero-sky">
      <div className="container mx-auto px-4 pt-10 pb-24 md:pt-16 md:pb-32">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <motion.div
          className="relative space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-[40px] leading-[43px] md:text-[68px] font-extrabold md:leading-[70px] text-white tracking-[-0.035em] text-on-sky">
            {t({ en: "Product & Developer Relations", es: "Producto y Developer Relations" })}
          </h1>

          <p className="text-[#0C1220] text-[16px] md:text-[18px] font-medium leading-[28px] md:leading-[30px] max-w-xl">
            {t({
              en: "I'm Leonardo Cagliero, based in Salta, Argentina. I build products across payments and games and grow developer communities. I co-founded Cosmos Pay and founded Argentina.dev, a network of tech communities. I have developed more than 35 apps, won awards at 8 international hackathons, and been a mentor and judge at more than 5. I also have about five years of experience in finance, payments, and logistics.",
              es: "Soy Leonardo Cagliero, de Salta, Argentina. Desarrollo productos de pagos y juegos y hago crecer comunidades de desarrolladores. Cofundé Cosmos Pay y fundé Argentina.dev, una red de comunidades tecnológicas. Desarrollé más de 35 apps, recibí premios en 8 hackathons internacionales y fui mentor y jurado en más de 5. Tengo unos cinco años de experiencia en finanzas, pagos y logística.",
            })}
          </p>

          <div className="flex flex-wrap gap-2">
            {statusItems.map((item, index) => (
              <span
                key={index}
                className={`text-sm px-3 py-1.5 rounded-[8px] border ${
                  index === 0
                    ? "bg-[#F5C451] border-[#F5C451] text-[#0C1220] font-semibold"
                    : "bg-[#0C1220] border-[#0C1220] text-[#E8F0F9]"
                }`}
              >
                {t(item)}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6 pt-4">
            <Button
              asChild
              className="bg-[#F5C451] text-[#0C1220] hover:bg-[#FAD67E] rounded-[10px] py-5 px-8 md:py-[22px] md:px-8 text-base md:text-lg font-semibold h-auto w-full sm:w-auto"
            >
              <a href="#latest">
                <ArrowRight className="w-5 h-5" />
                {t({ en: "See latest work", es: "Ver novedades" })}
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="bg-[#0C1220] border border-[#0C1220] text-white hover:bg-[#1A2740] hover:border-[#1A2740] hover:text-white rounded-[10px] py-5 px-8 md:py-[22px] md:px-8 text-base md:text-lg font-semibold h-auto w-full sm:w-auto"
            >
              <a href="#experience">
                <Briefcase className="w-5 h-5" />
                {t({ en: "View experience", es: "Ver experiencia" })}
              </a>
            </Button>
            <Button
              asChild
              className="bg-white border border-white text-[#0C1220] hover:bg-[#E8F0F9] hover:border-[#E8F0F9] rounded-[10px] py-5 px-8 md:py-[22px] md:px-8 text-base md:text-lg font-semibold h-auto w-full sm:w-auto"
            >
              <a href={CV[lang].href} download={CV[lang].file}>
                <Download className="w-5 h-5" />
                {t({ en: "Download CV", es: "Descargar CV" })}
              </a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="flex justify-center md:justify-end"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="relative w-full max-w-md">
            <div className="relative aspect-square bg-[#121A2C] border border-white/60 rounded-[14px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current}
                  src={profilePhotos[current].src}
                  alt={t(profilePhotos[current].alt)}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                />
              </AnimatePresence>

              <button
                type="button"
                onClick={() => goTo(current - 1)}
                aria-label={t({ en: "Previous photo", es: "Foto anterior" })}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-white/90 border border-white/30 rounded-full shadow-lg hover:translate-y-[calc(-50%-2px)] transition-transform"
              >
                <ChevronLeft className="w-5 h-5 text-[#0C1220]" />
              </button>
              <button
                type="button"
                onClick={() => goTo(current + 1)}
                aria-label={t({ en: "Next photo", es: "Foto siguiente" })}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-white/90 border border-white/30 rounded-full shadow-lg hover:translate-y-[calc(-50%-2px)] transition-transform"
              >
                <ChevronRight className="w-5 h-5 text-[#0C1220]" />
              </button>
            </div>

            <div className="flex justify-center gap-2 mt-4">
              {profilePhotos.map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={t({ en: `Go to photo ${index + 1}`, es: `Ir a la foto ${index + 1}` })}
                  aria-current={index === current}
                  className={`h-3 rounded-full border border-white/30 transition-all ${
                    index === current ? "w-8 bg-[#F5C451]" : "w-3 bg-white/80"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
      </div>
    </section>

    <div className="flow-root bg-[#0C1220]">
      <div className="container mx-auto px-4 pb-10 md:pb-16">
        <div className="max-w-7xl mx-auto">
          <HeroProjectNav />
        </div>
      </div>
    </div>
    </>
  )
}
