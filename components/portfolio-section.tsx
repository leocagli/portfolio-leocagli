"use client"

import { ArrowRight, ArrowUpRight, Github } from "lucide-react"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { MediaCarousel, YouTubeEmbed, type MediaSlide } from "@/components/media-carousel"
import { TiltCard } from "@/components/three-ux/tilt-card"
import { useLang } from "@/components/lang"
import type { Text } from "@/lib/i18n"
import { moreProjects } from "@/components/more-projects"

type ProjectLink = {
  href: string
  label: Text
}

type Project = {
  id: string
  title: string
  category: Text
  paragraphs: Text[]
  tags: Text[]
  bgColor: string
  tagColor: string
  logo?: string
  href?: string
  links?: ProjectLink[]
  media?: MediaSlide[]
  youtubeId?: string
  youtubeTitle?: string
}

const projects: Project[] = [
  {
    id: "cosmos-pay",
    title: "Cosmos Pay",
    category: { en: "Wallet · P2P marketplace", es: "Wallet · Marketplace P2P" },
    paragraphs: [
      { en: "A simpler way to move your digital world.", es: "Una forma más simple de mover tu mundo digital." },
      {
        en: "Cosmos Pay is a crypto wallet and P2P marketplace for LatAm (USDT and USDC on Stellar). Started March 2025. Won US$10k at the Stellar Instawards, with no equity. Team of 2, with my co-founder, Emanuel Guzmán.",
        es: "Cosmos Pay es una wallet cripto y un marketplace P2P para América Latina (USDT y USDC en Stellar). Empezó en marzo de 2025. Ganó US$10.000 en los Stellar Instawards, sin ceder equity. Somos un equipo de dos, con mi cofundador, Emanuel Guzmán.",
      },
      {
        en: "At HackMeridian 2026 (Stellar) in Lisbon, 25–26 Oct 2026, I mentored Scale-track teams for Cosmos Pay and helped judge 165 projects from 350+ builders.",
        es: "En HackMeridian 2026 (Stellar), en Lisboa, el 25 y 26 de octubre de 2026, fui mentor de equipos del track Scale por Cosmos Pay y participé como jurado de 165 proyectos de más de 350 builders.",
      },
      {
        en: "On 17 Sep 2026, with Cosmos Pay, I gave the kick-off of the SDF + BAF Buildathon, explained NearX Stellar Apex, and mentored SaltaDev and jujuy.dev with Emanuel Guzmán.",
        es: "El 17 de septiembre de 2026, con Cosmos Pay, di el kick-off del Buildathon de SDF + BAF, expliqué NearX Stellar Apex y fui mentor de SaltaDev y jujuy.dev junto a Emanuel Guzmán.",
      },
    ],
    tags: ["Stellar", "USDT", "USDC", "Wallet", "LatAm"],
    bgColor: "bg-[#74ACDF]",
    tagColor: "bg-[#FF6B7A]",
    logo: "/logos/cosmos-icon.jpeg",
    href: "https://cosmospay.lat",
    links: [
      { href: "https://cosmospay.lat", label: "cosmospay.lat" },
      { href: "https://cosmosapp.lat", label: "cosmosapp.lat" },
      {
        href: "https://es.linkedin.com/posts/leocagli_fui-mentor-y-juez-en-hack-meridian-de-stellar-activity-7525497358118313985-FKo6",
        label: { en: "HackMeridian LinkedIn post", es: "Publicación en LinkedIn sobre HackMeridian" },
      },
      { href: "https://www.hackmeridian.com/2026", label: { en: "HackMeridian recap", es: "Resumen de HackMeridian (en inglés)" } },
      {
        href: "https://es.linkedin.com/posts/leocagli_con-cosmos-pay-wallet-payments-gateway-activity-7506175864540200960-PD7w",
        label: {
          en: "SDF + BAF Buildathon LinkedIn post",
          es: "Publicación en LinkedIn sobre el Buildathon de SDF + BAF",
        },
      },
    ],
    media: [
      {
        src: "/images/cosmos-pay-banner.webp",
        alt: {
          en: "Official Cosmos Pay banner: A simpler way to move your digital world.",
          es: "Banner oficial de Cosmos Pay: una forma más simple de mover tu mundo digital.",
        },
      },
      {
        src: "/images/hackmeridian-mentor-judge.webp",
        alt: {
          en: "Leonardo Cagliero mentoring at HackMeridian 2026 in Lisbon. A laptop sign reads Ask for feedback here, Cosmos Pay, Mentor.",
          es: "Leonardo Cagliero como mentor en HackMeridian 2026, en Lisboa. Un cartel en la notebook dice “Ask for feedback here”, Cosmos Pay, Mentor.",
        },
      },
      {
        src: "/images/hackmeridian-stellar-ceo.webp",
        alt: {
          en: "Leonardo Cagliero with the CEO of the Stellar Development Foundation at HackMeridian.",
          es: "Leonardo Cagliero con la máxima autoridad ejecutiva (CEO) de la Stellar Development Foundation en HackMeridian.",
        },
        caption: { en: "With the SDF CEO at HackMeridian", es: "Con la máxima autoridad de la SDF, en HackMeridian" },
      },
    ],
  },
  {
    id: "ba-protege-plus",
    title: "BA Protege Plus",
    category: { en: "Current work", es: "Trabajo actual" },
    paragraphs: [
      {
        en: "Building BA Protege Plus with Innova Labs, the innovation lab of the City of Buenos Aires, and working with LOTBA (Lotería de la Ciudad de Buenos Aires).",
        es: "Desarrollo BA Protege Plus con Innova Labs, el laboratorio de innovación de la Ciudad de Buenos Aires, y trabajo con LOTBA (Lotería de la Ciudad de Buenos Aires).",
      },
      {
        en: "This is the app to prevent gambling addiction in children and adolescents.",
        es: "Es la app para prevenir la ludopatía en niños y adolescentes.",
      },
    ],
    tags: ["Innova Labs", "LOTBA", "Buenos Aires"],
    bgColor: "bg-[#10B981]",
    tagColor: "bg-[#334155]",
    youtubeId: "roGEFiwATeI",
    youtubeTitle: "BA Protege plus",
    links: [{ href: "https://youtu.be/roGEFiwATeI", label: { en: "Watch on YouTube", es: "Ver en YouTube" } }],
  },
  {
    id: "katsociety",
    title: "Katsociety",
    category: { en: "Game", es: "Juego" },
    paragraphs: [
      {
        en: "A neighbourhood of paper kittens: a 2.5D virtual-pet game you play in the browser. Look after your kitten, decorate your house, grow a garden, go fishing and visit your neighbours.",
        es: "Un barrio de gatitos de papel: un juego de mascotas virtuales en 2.5D que se juega en el navegador. Cuidás a tu gatito, decorás la casa, armás una huerta, salís a pescar y visitás a tus vecinos.",
      },
      {
        en: "The figures are paper cut-outs on a 3D diorama built with three.js, and all the art is generated by code. The premium shop takes payments on Stellar or with Cosmos Pay. There is also a Windows version where your kitten walks across the desktop.",
        es: "Los personajes son recortes de papel sobre un diorama 3D hecho con three.js, y todo el arte se genera por código. La tienda premium cobra en Stellar o con Cosmos Pay. También hay una versión para Windows en la que tu gatito camina por el escritorio.",
      },
    ],
    tags: [{ en: "Game", es: "Juego" }, "three.js", "Stellar", "Cosmos Pay"],
    bgColor: "bg-[#334155]",
    tagColor: "bg-[#74ACDF]",
    href: "https://katsociety.vercel.app",
    links: [
      { href: "https://katsociety.vercel.app", label: { en: "Play Katsociety", es: "Jugar a Katsociety" } },
      { href: "https://github.com/Bitcoindefi/katsociety-desktop", label: { en: "Windows version", es: "Versión para Windows" } },
    ],
    media: [
      {
        src: "/images/katsociety-title.webp",
        alt: {
          en: "Katsociety title screen: paper kittens walking through their town.",
          es: "Pantalla de inicio de Katsociety: gatitos de papel paseando por su pueblo.",
        },
      },
      {
        src: "/images/katsociety-town.webp",
        alt: {
          en: "Katsociety town with four shops and neighbours to visit.",
          es: "El pueblo de Katsociety, con cuatro tiendas y vecinos para visitar.",
        },
      },
      {
        src: "/images/katsociety-house.webp",
        alt: {
          en: "A kitten at home in Katsociety, with furniture to move and decorate.",
          es: "Un gatito en su casa de Katsociety, con muebles para mover y decorar.",
        },
      },
    ],
  },
  {
    id: "space-tokens",
    title: "Space Tokens",
    category: { en: "Educational game", es: "Juego educativo" },
    paragraphs: [
      {
        en: "An educational 3D game to explore real exoplanets from Kepler and TESS, with data from the NASA Exoplanet Archive. Fly between 61 real signals around 34 stars and scan each one to find out whether it is a confirmed planet, a candidate or a false positive.",
        es: "Un juego educativo en 3D para explorar exoplanetas reales de Kepler y TESS, con datos del NASA Exoplanet Archive. Volás entre 61 señales reales alrededor de 34 estrellas y escaneás cada una para descubrir si es un planeta confirmado, un candidato o un falso positivo.",
      },
      {
        en: "It started at the NASA Space Apps Challenge 2025. I rebuilt it as the live demo for the pre-hackathon classes of NASA Space Apps at UCASAL and UNSa, where it shows how to go from an idea to an MVP with AI. In Spanish, Italian and English.",
        es: "Empezó en el NASA Space Apps Challenge 2025. Lo rehíce como demo en vivo para las clases previas al hackathon NASA Space Apps en UCASAL y UNSa, donde muestra cómo pasar de una idea a un MVP con IA. En español, italiano e inglés.",
      },
    ],
    tags: [{ en: "Education", es: "Educación" }, "NASA Space Apps", { en: "Exoplanets", es: "Exoplanetas" }, "three.js"],
    bgColor: "bg-[#334155]",
    tagColor: "bg-[#74ACDF]",
    href: "https://space-tokens.vercel.app",
    links: [
      { href: "https://space-tokens.vercel.app", label: { en: "Play Space Tokens", es: "Jugar a Space Tokens" } },
      { href: "https://space-tokens.vercel.app/presentacion", label: { en: "Class slides", es: "Diapositivas de la clase" } },
    ],
    media: [
      {
        src: "/images/space-tokens-title.webp",
        alt: {
          en: "Space Tokens title screen: real exoplanet explorer, 61 real signals, 34 stars, 47 confirmed.",
          es: "Pantalla de inicio de Space Tokens: explorador de exoplanetas reales, 61 señales reales, 34 estrellas, 47 confirmados.",
        },
      },
      {
        src: "/images/space-tokens-map.webp",
        alt: {
          en: "Space Tokens galaxy map: each star is a real system; the ring marks how far the ship can jump.",
          es: "Mapa galáctico de Space Tokens: cada estrella es un sistema real; el anillo marca hasta dónde puede saltar la nave.",
        },
      },
    ],
  },
  {
    id: "stellar-game-hub",
    title: "Stellar Game Hub",
    category: { en: "Game launcher", es: "Launcher de juegos" },
    paragraphs: [
      {
        en: "A game launcher that is itself a web app. It opens web games from the Stellar ecosystem inside the store, with nothing to install, and ties your profile, high scores and achievements to a Stellar account.",
        es: "Un launcher de juegos que es, a su vez, una app web. Abre juegos web del ecosistema Stellar dentro de la tienda, sin instalar nada, y vincula tu perfil, tus récords y tus logros a una cuenta de Stellar.",
      },
      {
        en: "Sign in with a passkey, the Cosmos Pay Wallet or any Stellar wallet. The catalogue includes my own games (Runa, Human vs Bots, Katsociety and Space Tokens) next to games by other Stellar builders. Installable as an app, in Spanish and English. It runs on testnet: nothing in it uses real money.",
        es: "Se entra con una passkey, con Cosmos Pay Wallet o con cualquier wallet de Stellar. El catálogo incluye mis propios juegos (Runa, Human vs Bots, Katsociety y Space Tokens) junto a los de otros builders de Stellar. Se puede instalar como app y está en español e inglés. Funciona en testnet: nada usa dinero real.",
      },
    ],
    tags: [{ en: "Games", es: "Juegos" }, "Stellar", "Passkeys", "PWA"],
    bgColor: "bg-[#334155]",
    tagColor: "bg-[#74ACDF]",
    href: "https://stellargame.vercel.app",
    links: [
      { href: "https://stellargame.vercel.app", label: { en: "Open Stellar Game Hub", es: "Abrir Stellar Game Hub" } },
      { href: "https://github.com/Bitcoindefi/stellar-game-hub", label: { en: "View on GitHub", es: "Ver en GitHub" } },
    ],
    media: [
      {
        src: "/images/stellar-game-hub-cover.webp",
        alt: {
          en: "Stellar Game Hub: web games from the Stellar ecosystem, played in the browser.",
          es: "Stellar Game Hub: juegos web del ecosistema Stellar para jugar en el navegador.",
        },
      },
      {
        src: "/images/stellar-game-hub-store.webp",
        alt: {
          en: "Stellar Game Hub store: a featured game with a list of other games beside it.",
          es: "Tienda de Stellar Game Hub: un juego destacado con una lista de otros juegos al lado.",
        },
      },
    ],
  },
  {
    id: "medflow",
    title: "MedFlow",
    category: { en: "Health", es: "Salud" },
    paragraphs: [
      {
        en: "In Buenos Aires, presented MedFlow at NAVES IAE Business School and an app to prevent gambling addiction in children and adolescents, together with the Government of the City of Buenos Aires and LOTBA. MedFlow is a health project that started at the HSIL hackathon. It continued in NAVES (IAE) with a scholarship. I was a NAVES finalist.",
        es: "En Buenos Aires presenté MedFlow en NAVES, de IAE Business School, y una app para prevenir la ludopatía en niños y adolescentes, junto con el Gobierno de la Ciudad de Buenos Aires y LOTBA. MedFlow es un proyecto de salud que nació en el hackathon HSIL y siguió en NAVES (IAE) con una beca. Fui finalista de NAVES.",
      },
    ],
    tags: [{ en: "Health", es: "Salud" }, "NAVES IAE", "HSIL"],
    bgColor: "bg-[#8B5CF6]",
    tagColor: "bg-[#F5C451]",
    logo: "/images/medflow-logo.webp",
    links: [
      {
        href: "https://www.linkedin.com/posts/leocagli_ayer-estuve-mentoreando-equipos-en-el-hackath%C3%B3n-activity-7512542004531204097-qVDo",
        label: { en: "LinkedIn post", es: "Publicación en LinkedIn" },
      },
    ],
    media: [
      {
        src: "/images/medflow-logo.webp",
        alt: { en: "MedFlow logo.", es: "Logo de MedFlow." },
      },
    ],
  },
  {
    id: "runa",
    title: "Runa",
    category: { en: "Game", es: "Juego" },
    paragraphs: [
      {
        en: "An ASCII RPG for the terminal, with a 3D city you can play in the browser. Every 3D model was generated with Tripo. Best Game at Tripothon S1 in São Paulo (Demo Day).",
        es: "Un RPG en ASCII para la terminal, con una ciudad 3D que se juega en el navegador. Todos los modelos 3D se generaron con Tripo. Ganó el premio Best Game en Tripothon S1, en São Paulo (Demo Day).",
      },
    ],
    tags: [{ en: "Game", es: "Juego" }, "Tripo", "Tripothon", "RPG"],
    bgColor: "bg-[#334155]",
    tagColor: "bg-[#74ACDF]",
    logo: "/images/runa-project.jpeg",
    href: "https://playruna.vercel.app",
    links: [
      { href: "https://playruna.vercel.app", label: { en: "Play Runa", es: "Jugar a Runa" } },
      { href: "https://github.com/Bitcoindefi/runa", label: { en: "View on GitHub", es: "Ver en GitHub" } },
    ],
    media: [
      {
        src: "/images/runa-3d-city-gameplay.webp",
        alt: { en: "Runa 3D city gameplay.", es: "Partida en la ciudad 3D de Runa." },
      },
      {
        src: "/images/tripothon-winner-runa.webp",
        alt: {
          en: "Runa winning Best Game at Tripothon S1 in São Paulo.",
          es: "Runa gana el premio Best Game en Tripothon S1, en São Paulo.",
        },
      },
      {
        src: "/images/runa-landing-tripothon.webp",
        alt: {
          en: "Runa landing page for Tripothon S1 Demo Day at playruna.vercel.app.",
          es: "Landing de Runa para el Demo Day de Tripothon S1, en playruna.vercel.app.",
        },
      },
    ],
  },
  {
    id: "agentic-city",
    title: "Agentic City",
    category: { en: "AI Agents", es: "Agentes de IA" },
    paragraphs: [
      {
        en: "A gamified orchestrator for AI agents. Submitted to Superteam Earn / Colosseum (Oct 2026).",
        es: "Un orquestador gamificado de agentes de IA. Presentado en Superteam Earn / Colosseum (octubre de 2026).",
      },
    ],
    tags: [{ en: "AI Agents", es: "Agentes de IA" }, "Superteam", "Colosseum"],
    bgColor: "bg-[#6366F1]",
    tagColor: "bg-[#F5C451]",
    href: "https://github.com/Bitcoindefi/agentic-city",
    links: [{ href: "https://github.com/Bitcoindefi/agentic-city", label: { en: "View on GitHub", es: "Ver en GitHub" } }],
    media: [
      {
        src: "/images/agentic-city-3d.webp",
        alt: {
          en: "Agentic City in 3D mode: a low-poly city with five districts, robots for each AI agent and a live activity panel.",
          es: "Agentic City en modo 3D: una ciudad low-poly con cinco distritos, un robot por cada agente de IA y un panel de actividad en vivo.",
        },
      },
    ],
  },
  {
    id: "argentina-dev",
    title: "Argentina.dev",
    category: { en: "Network of tech communities", es: "Red de comunidades tecnológicas" },
    paragraphs: [
      {
        en: "The network of tech communities I founded in Argentina. About 3,000 members in total, across Salta Dev and Jujuy Dev, which I co-founded, and Formosa Dev.",
        es: "La red de comunidades tecnológicas que fundé en Argentina. Reúne a unas 3.000 personas entre Salta Dev y Jujuy Dev, que cofundé, y Formosa Dev.",
      },
      {
        en: "In December 2026 the site became a map of the network: 12 .dev communities and 14 allied communities, present in 14 of the 24 provinces. Upcoming events are read automatically from each community’s own site.",
        es: "En diciembre de 2026 el sitio pasó a ser un mapa de la red: 12 comunidades .dev y 14 comunidades aliadas, con presencia en 14 de las 24 provincias. Los próximos eventos se leen automáticamente del sitio de cada comunidad.",
      },
      {
        en: "On 22 Nov 2026 I was mentor and judge at Cursor Hackathon Jujuy on the Tren Solar de la Quebrada, departing Estación Volcán, organized with jujuy.dev / Argentina.dev, Cursor, SpaceXSI Community, Nodo and Argentina Space. 70 attendees.",
        es: "El 22 de noviembre de 2026 fui mentor y jurado en Cursor Hackathon Jujuy, a bordo del Tren Solar de la Quebrada, con salida desde la Estación Volcán. Lo organizamos con jujuy.dev / Argentina.dev, Cursor, SpaceXSI Community, Nodo y Argentina Space. Participaron 70 personas.",
      },
      {
        en: "I organized Cabildo Tech in Jujuy, a tech event with 150 attendees. I also spoke there.",
        es: "Organicé Cabildo Tech en Jujuy, un evento de tecnología con 150 asistentes, donde también fui orador.",
      },
      {
        en: "At Puna Tech 2026 in Salta I organized the Arkiv Network hackathon track (Arkiv x Puna Tech). I also hosted the closing sunset event on 30 May 2026, with Cerveza Salta. The congress had more than 1,500 attendees, per press.",
        es: "En Puna Tech 2026, en Salta, organicé el track de Arkiv Network del hackathon (Arkiv x Puna Tech). También fui anfitrión del sunset de cierre, el 30 de mayo de 2026, con Cerveza Salta. Según la prensa, el congreso tuvo más de 1.500 asistentes.",
      },
    ],
    tags: [{ en: "Community", es: "Comunidad" }, "Hackathons", "Argentina", { en: "Developers", es: "Desarrolladores" }],
    bgColor: "bg-[#10B981]",
    tagColor: "bg-[#334155]",
    logo: "/images/argentina-dev-sol.webp",
    media: [
      {
        src: "/images/argentina-dev-logo.webp",
        alt: {
          en: "Argentina.dev logo on a blue sky with clouds.",
          es: "Logo de Argentina.dev sobre un cielo celeste con nubes.",
        },
      },
      {
        src: "/images/tren-solar-mentor-pass.webp",
        alt: {
          en: "Boarding-pass card for Cursor Hackathon Jujuy on the Tren Solar de la Quebrada. Passenger Leo Cagliero Shictong, role Mentor, 22 Nov 2026, Estación Volcán.",
          es: "Tarjeta de embarque de Cursor Hackathon Jujuy en el Tren Solar de la Quebrada. Pasajero: Leo Cagliero Shictong; rol: Mentor; 22 de noviembre de 2026, Estación Volcán.",
        },
      },
      {
        type: "video",
        src: "/video/tren-solar.mp4",
        poster: "/images/tren-solar-poster.webp",
        alt: {
          en: "Video from Cursor Hackathon Jujuy on the Tren Solar de la Quebrada.",
          es: "Video de Cursor Hackathon Jujuy en el Tren Solar de la Quebrada.",
        },
      },
      {
        type: "video",
        src: "/video/cabildo-tech-jujuy.mp4",
        poster: "/images/cabildo-tech-poster.webp",
        alt: {
          en: "Leonardo Cagliero speaking at Cabildo Tech in Jujuy.",
          es: "Leonardo Cagliero hablando en Cabildo Tech, en Jujuy.",
        },
      },
    ],
  },
]

/** How many extra projects show before "Show all". */
const MORE_PROJECTS_PREVIEW = 9

export function PortfolioSection() {
  const [showAllMore, setShowAllMore] = useState(false)
  const { t } = useLang()

  // A link from the carousel points at an entry that may still be folded away:
  // open the full list, then bring the entry into view.
  useEffect(() => {
    const reveal = () => {
      const id = window.location.hash.slice(1)
      if (!id.startsWith("more-")) return
      setShowAllMore(true)
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const entry = document.getElementById(id)
          entry?.scrollIntoView({ block: "start" })
          // Keyboard users continue from the entry, not from the carousel.
          entry?.focus({ preventScroll: true })
        }),
      )
    }
    reveal()
    window.addEventListener("hashchange", reveal)
    return () => window.removeEventListener("hashchange", reveal)
  }, [])

  return (
    <section id="projects" className="container mx-auto px-4 py-14 md:py-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-10 md:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-3 text-on-terrain">
            {t({ en: "Featured", es: "Proyectos" })} <br className="hidden md:block" />
            {t({ en: "projects", es: "destacados" })}
          </h2>
          <p className="text-slate-100 text-base md:text-lg font-medium max-w-2xl mx-auto text-on-terrain">
            {t({
              en: "Each project lives in one place, with its story, photos and links.",
              es: "Cada proyecto tiene su lugar, con su historia, fotos y enlaces.",
            })}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {projects.map((project, index) => (
            <TiltCard key={project.id} className="h-full card-frame rounded-[16px]">
            <motion.article
              id={project.id}
              className="group card-glass rounded-[16px] overflow-hidden scroll-mt-28 h-full"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.2) }}
            >
              <div className="bg-[#1A2740] border-b border-[#26324C] p-6 md:p-8 relative min-h-[88px]">
                <span className="bg-[#F5C451] text-[#0C1220] text-xs font-semibold px-3 py-1.5 rounded-[8px]">
                  {t(project.category)}
                </span>
                {project.logo && (
                  <div className="absolute top-4 right-4 w-16 h-16 md:w-20 md:h-20 rounded-[12px] border-[3px] border-white shadow-lg overflow-hidden bg-white">
                    <img src={project.logo} alt={t({ en: `${project.title} logo`, es: `Logo de ${project.title}` })} className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              <div className="p-6 md:p-8">
                <h3 className="text-xl md:text-[28px] font-bold mb-3 leading-tight text-white">{project.title}</h3>

                <div className="space-y-3 mb-6">
                  {project.paragraphs.map((p, i) => (
                    <p key={i} className="text-base text-slate-300 leading-relaxed font-medium">
                      {t(p)}
                    </p>
                  ))}
                </div>

                {project.youtubeId && project.youtubeTitle && (
                  <div className="mb-6">
                    <YouTubeEmbed videoId={project.youtubeId} title={project.youtubeTitle} />
                  </div>
                )}

                {project.media && project.media.length > 0 && (
                  <div className="mb-6">
                    <MediaCarousel items={project.media} />
                  </div>
                )}

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-white/10 text-slate-200 text-xs font-semibold px-3 py-1.5 rounded-full border border-white/15"
                    >
                      {t(tag)}
                    </span>
                  ))}
                </div>

                {project.links && project.links.length > 0 ? (
                  <div className="flex flex-col gap-2">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-semibold text-white hover:gap-3 transition-all text-sm md:text-base"
                      >
                        {t(link.label)}
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                ) : (
                  project.href && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 font-semibold text-white hover:gap-3 transition-all text-sm md:text-base"
                    >
                      {t({ en: "Visit project", es: "Visitar el proyecto" })}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  )
                )}
              </div>
            </motion.article>
            </TiltCard>
          ))}
        </div>

        <motion.div
          className="card-glass rounded-[16px] p-8 md:p-10 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-2xl font-bold text-white">{t({ en: "More projects", es: "Más proyectos" })}</h3>
              <p className="text-[#B3C1D5] text-sm mt-1">
                {t({
                  en: "Hackathon builds, prototypes and tools. Most are open source.",
                  es: "Proyectos de hackathon, prototipos y herramientas. La mayoría es de código abierto.",
                })}
              </p>
            </div>
            <a
              href="https://github.com/Bitcoindefi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#F5C451] text-[#0C1220] font-semibold px-6 py-3 rounded-[10px] hover:bg-[#FAD67E] transition-colors self-start"
            >
              <Github className="w-5 h-5" />
              {t({ en: "See more on GitHub", es: "Ver más en GitHub" })}
            </a>
          </div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-[#26324C]">
            {(showAllMore ? moreProjects : moreProjects.slice(0, MORE_PROJECTS_PREVIEW)).map((project) => (
              <li
                key={project.slug}
                id={`more-${project.slug}`}
                tabIndex={-1}
                className="border-b border-[#26324C] py-5 scroll-mt-28 focus:outline-none"
              >
                <img
                  src={project.cover}
                  alt={t(project.coverAlt)}
                  width={800}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[2/1] object-cover rounded-[10px] border border-[#26324C] mb-3"
                />
                <h4 className="text-white text-[17px] font-bold leading-snug">{t(project.title)}</h4>
                <p className="text-[#B3C1D5] text-sm leading-relaxed mt-1">{t(project.description)}</p>
                <p className="flex flex-wrap gap-x-5 gap-y-1 mt-2 text-sm font-semibold">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline text-white inline-flex items-center gap-1"
                      aria-label={t({ en: `Open ${t(project.title)}`, es: `Abrir ${t(project.title)}` })}
                    >
                      {t({ en: "Open", es: "Abrir" })}
                      <ArrowUpRight className="w-4 h-4 text-[#F5C451]" />
                    </a>
                  )}
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-white inline-flex items-center gap-1"
                    aria-label={t({ en: `${t(project.title)} on GitHub`, es: `${t(project.title)} en GitHub` })}
                  >
                    GitHub
                    <ArrowUpRight className="w-4 h-4 text-[#F5C451]" />
                  </a>
                </p>
              </li>
            ))}
          </ul>
          {moreProjects.length > MORE_PROJECTS_PREVIEW && (
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setShowAllMore((open) => !open)}
                aria-expanded={showAllMore}
                className="inline-flex items-center justify-center min-h-11 px-6 rounded-[10px] border border-[#26324C] text-white font-semibold hover:border-[#74ACDF] transition-colors"
              >
                {showAllMore
                  ? t({ en: "Show fewer projects", es: "Ver menos proyectos" })
                  : t({
                      en: `Show all ${moreProjects.length} projects`,
                      es: `Ver los ${moreProjects.length} proyectos`,
                    })}
              </button>
            </div>
          )}
        </motion.div>

      </div>
    </section>
  )
}
