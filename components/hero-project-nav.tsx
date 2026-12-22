"use client"

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { ProjectNavLinks } from "@/components/project-nav-links"
import { shouldUseMotion } from "@/components/three-ux/env"
import { moreProjects } from "@/components/more-projects"
import { useLang } from "@/components/lang"
import type { Text } from "@/lib/i18n"

type CarouselProject = { href: string; label: Text; src: string; alt: Text }

// The featured projects, each with its own card further down the page.
const FEATURED: CarouselProject[] = [
  {
    href: "#cosmos-pay",
    label: "Cosmos Pay",
    src: "/images/cosmos-pay-banner.webp",
    alt: {
      en: "Official Cosmos Pay banner: A simpler way to move your digital world.",
      es: "Banner oficial de Cosmos Pay: una forma más simple de mover tu mundo digital.",
    },
  },
  {
    href: "#ba-protege-plus",
    label: "BA Protege Plus",
    src: "/images/ba-protege-plus-thumb.webp",
    alt: {
      en: "BA Protege Plus app: blocking a site and sending a suggestion, from the project video.",
      es: "App BA Protege Plus: bloqueo de un sitio y envío de una sugerencia, en el video del proyecto.",
    },
  },
  {
    href: "#katsociety",
    label: "Katsociety",
    src: "/images/katsociety-cover.webp",
    alt: {
      en: "Katsociety title screen: paper kittens walking through their town.",
      es: "Pantalla de inicio de Katsociety: gatitos de papel paseando por su pueblo.",
    },
  },
  {
    href: "#space-tokens",
    label: "Space Tokens",
    src: "/images/space-tokens-cover.webp",
    alt: {
      en: "Space Tokens title screen: real exoplanet explorer.",
      es: "Pantalla de inicio de Space Tokens: explorador de exoplanetas reales.",
    },
  },
  {
    href: "#stellar-game-hub",
    label: "Stellar Game Hub",
    src: "/images/stellar-game-hub-cover.webp",
    alt: {
      en: "Stellar Game Hub: web games from the Stellar ecosystem, played in the browser.",
      es: "Stellar Game Hub: juegos web del ecosistema Stellar para jugar en el navegador.",
    },
  },
  {
    href: "#medflow",
    label: "MedFlow",
    src: "/images/medflow-logo.webp",
    alt: { en: "MedFlow logo.", es: "Logo de MedFlow." },
  },
  {
    href: "#runa",
    label: "Runa",
    src: "/images/runa-game-cover.webp",
    alt: {
      en: "Runa gameplay: the hero walking through the 3D city.",
      es: "Partida de Runa: el héroe camina por la ciudad 3D.",
    },
  },
  {
    href: "#agentic-city",
    label: "Agentic City",
    src: "/images/agentic-city-3d-cover.webp",
    alt: {
      en: "Agentic City in 3D mode: a low-poly city where each robot is an AI agent.",
      es: "Agentic City en modo 3D: una ciudad low-poly donde cada robot es un agente de IA.",
    },
  },
  {
    href: "#argentina-dev",
    label: "Argentina.dev",
    src: "/images/argentina-dev-logo.webp",
    alt: {
      en: "Argentina.dev logo on a blue sky with clouds.",
      es: "Logo de Argentina.dev sobre un cielo celeste con nubes.",
    },
  },
]

// The carousel shows every project: the featured ones first, then the rest,
// which link to their entry in the "More projects" list.
const PROJECTS: CarouselProject[] = [
  ...FEATURED,
  ...moreProjects.map((project) => ({
    href: `#more-${project.slug}`,
    label: project.title,
    src: project.cover,
    alt: project.coverAlt,
  })),
]

const N = PROJECTS.length

function wrapIndex(i: number) {
  return ((i % N) + N) % N
}

function shortestOffset(i: number, active: number) {
  let d = i - active
  while (d > N / 2) d -= N
  while (d < -N / 2) d += N
  return d
}

function ProjectGrid() {
  const { t } = useLang()
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
      {FEATURED.map((project) => (
        <a
          key={project.href}
          href={project.href}
          className="group card-glass rounded-[12px] overflow-hidden"
        >
          <img src={project.src} alt={t(project.alt)} className="w-full h-28 md:h-44 object-cover object-center" />
          <p className="text-sm font-bold text-center py-2 px-2">{t(project.label)}</p>
        </a>
      ))}
    </div>
  )
}

const DOT_ON = "w-7 bg-[#F5C451]"
const DOT_OFF = "w-2.5 bg-white/70"

function Dots({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  const { t } = useLang()
  // With this many projects a row of dots is unreadable: show the position instead.
  if (N > 12) {
    return (
      <p className="mt-3 text-center text-sm text-[#B3C1D5] tabular-nums" aria-live="polite">
        <span className="font-semibold text-white">{t(PROJECTS[active].label)}</span>
        <span className="mx-2 text-[#4A5A7A]" aria-hidden="true">
          |
        </span>
        {t({ en: `${active + 1} of ${N}`, es: `${active + 1} de ${N}` })}
      </p>
    )
  }
  return (
    <div className="flex justify-center gap-2 mt-3">
      {PROJECTS.map((project, i) => (
        <button
          key={project.href}
          type="button"
          aria-label={t({ en: `Show ${t(project.label)}`, es: `Ver ${t(project.label)}` })}
          aria-current={active === i}
          onClick={() => onPick(i)}
          className={`h-2.5 rounded-full border border-white/30 transition-[width,background-color] ${
            active === i ? DOT_ON : DOT_OFF
          }`}
        />
      ))}
    </div>
  )
}

/**
 * Touch screens: a native scroll-snap row. The browser scrolls it on the
 * compositor, so it follows the finger and keeps its own momentum; script only
 * reads the position to light the matching dot. Spacers at both ends (half the
 * row minus half a card) let the first and last card reach the centre at any width.
 */
function ProjectSnap() {
  const { t } = useLang()
  const rowRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const row = rowRef.current
    if (!row) return
    let raf = 0
    const read = () => {
      raf = 0
      const center = row.scrollLeft + row.clientWidth / 2
      let best = 0
      let bestDist = Number.POSITIVE_INFINITY
      for (let i = 0; i < row.children.length; i++) {
        const card = row.children[i] as HTMLElement
        const dist = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center)
        if (dist < bestDist) {
          bestDist = dist
          best = i
        }
      }
      setActive(best)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read)
    }
    row.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      row.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const go = useCallback((i: number) => {
    const row = rowRef.current
    const card = row?.children[i] as HTMLElement | undefined
    if (!row || !card) return
    row.scrollTo({ left: card.offsetLeft - (row.clientWidth - card.offsetWidth) / 2, behavior: "smooth" })
  }, [])

  return (
    <div className="mb-5 -mx-4">
      <div
        ref={rowRef}
        role="group"
        aria-label={t({ en: "Project carousel", es: "Carrusel de proyectos" })}
        className="relative flex gap-3 overflow-x-auto overscroll-x-contain snap-x snap-mandatory pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [-webkit-overflow-scrolling:touch] before:content-[''] before:shrink-0 before:basis-[calc(50%_-_min(39%,170px)_-_0.75rem)] after:content-[''] after:shrink-0 after:basis-[calc(50%_-_min(39%,170px)_-_0.75rem)]"
      >
        {PROJECTS.map((project, i) => (
          <a
            key={project.href}
            href={project.href}
            className="snap-center shrink-0 w-[78%] max-w-[340px] card-glass rounded-[12px] overflow-hidden"
          >
            <img
              src={project.src}
              alt={t(project.alt)}
              loading={i < 2 ? "eager" : "lazy"}
              decoding="async"
              draggable={false}
              className="w-full aspect-[2/1] object-cover object-center"
            />
            <p className="text-sm font-bold text-center py-2 px-2 text-white">{t(project.label)}</p>
          </a>
        ))}
      </div>
      <Dots active={active} onPick={go} />
    </div>
  )
}

const SPACING = 236

/**
 * Mouse and trackpad: the 3D cover flow. Positions are written straight to the
 * elements each frame (no React render per frame), a drag moves the cards with
 * the pointer, and the loop stops as soon as everything has settled.
 */
function ProjectCoverflow() {
  const { t } = useLang()
  const tiltRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const [active, setActive] = useState(0)
  // Covers load only near the card in view; once loaded they stay.
  const loaded = useRef(new Set<number>())
  const st = useRef({
    angle: 0,
    target: 0,
    tiltX: 0,
    tiltY: 0,
    tiltToX: 0,
    tiltToY: 0,
    raf: 0,
    last: 0,
    drag: null as { startX: number; startAngle: number; moved: boolean } | null,
    dragged: false,
    over: 0,
  })

  const paint = useCallback(() => {
    const s = st.current
    cardRefs.current.forEach((el, i) => {
      if (!el) return
      const offset = shortestOffset(i, s.angle)
      const dist = Math.abs(offset)
      const opacity = dist > 2.2 ? 0 : 1 - dist * 0.18
      el.style.transform = `translate3d(${offset * SPACING}px, 0, ${-dist * 90}px) rotateY(${offset * -28}deg) scale(${
        1 - Math.min(dist, 2) * 0.12
      })`
      el.style.opacity = String(opacity)
      el.style.zIndex = String(Math.round(20 - dist * 4))
      el.style.visibility = opacity === 0 ? "hidden" : "visible"
    })
    if (tiltRef.current) tiltRef.current.style.transform = `rotateX(${s.tiltX}deg) rotateY(${s.tiltY}deg)`
  }, [])

  const run = useCallback(() => {
    const s = st.current
    if (s.raf) return
    s.last = 0
    const tick = (now: number) => {
      const dt = s.last ? Math.min(64, now - s.last) : 16
      s.last = now
      const k = 1 - Math.exp(-dt / 110)
      let moving = false
      if (!s.drag) {
        let diff = s.target - s.angle
        while (diff > N / 2) diff -= N
        while (diff < -N / 2) diff += N
        if (Math.abs(diff) < 0.001) s.angle = s.target
        else {
          s.angle += diff * k
          moving = true
        }
      }
      const dx = s.tiltToX - s.tiltX
      const dy = s.tiltToY - s.tiltY
      if (Math.abs(dx) + Math.abs(dy) > 0.01) {
        s.tiltX += dx * k
        s.tiltY += dy * k
        moving = true
      } else {
        s.tiltX = s.tiltToX
        s.tiltY = s.tiltToY
      }
      paint()
      s.raf = moving || s.drag ? requestAnimationFrame(tick) : 0
    }
    s.raf = requestAnimationFrame(tick)
  }, [paint])

  useLayoutEffect(() => {
    paint()
    const s = st.current
    return () => cancelAnimationFrame(s.raf)
  }, [paint])

  const go = useCallback(
    (i: number) => {
      const next = wrapIndex(i)
      st.current.target = next
      st.current.over = next
      setActive(next)
      run()
    },
    [run],
  )

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    st.current.drag = { startX: e.clientX, startAngle: st.current.angle, moved: false }
    st.current.dragged = false
  }

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = st.current
    if (s.drag) {
      const dx = e.clientX - s.drag.startX
      if (!s.drag.moved && Math.abs(dx) > 8) {
        s.drag.moved = true
        s.dragged = true
        e.currentTarget.setPointerCapture(e.pointerId)
      }
      if (s.drag.moved) {
        s.angle = s.drag.startAngle - dx / SPACING
        const over = wrapIndex(Math.round(s.angle))
        if (over !== s.over) {
          s.over = over
          setActive(over)
        }
        run()
      }
      return
    }
    if (e.pointerType !== "mouse") return
    const rect = e.currentTarget.getBoundingClientRect()
    s.tiltToX = ((e.clientY - rect.top) / rect.height - 0.5) * -6
    s.tiltToY = ((e.clientX - rect.left) / rect.width - 0.5) * 8
    run()
  }

  const onPointerUp = () => {
    const s = st.current
    if (!s.drag) return
    const moved = s.drag.moved
    s.drag = null
    if (moved) go(Math.round(s.angle))
    // Let the click that follows a drag see the flag, then clear it.
    setTimeout(() => {
      s.dragged = false
    }, 0)
  }

  return (
    <div className="relative mb-5">
      <div
        className="relative h-[320px] rounded-[14px] border border-[#26324C] bg-[#121A2C]/60 overflow-hidden select-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={() => {
          st.current.tiltToX = 0
          st.current.tiltToY = 0
          run()
        }}
      >
        <div className="absolute inset-0" style={{ perspective: "900px", perspectiveOrigin: "50% 48%" }}>
          <div ref={tiltRef} className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
            {PROJECTS.map((project, i) => (
              <a
                key={project.href}
                ref={(el) => {
                  cardRefs.current[i] = el
                }}
                href={project.href}
                draggable={false}
                onClick={(e) => {
                  if (st.current.dragged) {
                    e.preventDefault()
                    return
                  }
                  if (Math.abs(shortestOffset(i, st.current.angle)) >= 0.45) {
                    e.preventDefault()
                    go(i)
                  }
                }}
                className="absolute left-1/2 top-[46%] w-[300px] -ml-[150px] -mt-[104px] card-glass rounded-[12px] overflow-hidden shadow-[0_12px_28px_rgba(0,0,0,0.35)] will-change-transform"
                aria-current={active === i ? "true" : undefined}
              >
                {Math.abs(shortestOffset(i, active)) <= 4 || loaded.current.has(i) ? (
                  <img
                    src={project.src}
                    alt={t(project.alt)}
                    decoding="async"
                    draggable={false}
                    onLoad={() => loaded.current.add(i)}
                    className="w-full h-[168px] object-cover object-center pointer-events-none"
                  />
                ) : (
                  <div className="w-full h-[168px] bg-[#1A2740]" aria-hidden="true" />
                )}
                <p className="text-base font-bold text-center py-2 px-2 text-white">{t(project.label)}</p>
              </a>
            ))}
          </div>
        </div>
        <button
          type="button"
          aria-label={t({ en: "Previous project", es: "Proyecto anterior" })}
          onClick={() => go(st.current.target - 1)}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 flex items-center justify-center bg-white/90 border border-white/30 rounded-full shadow-lg"
        >
          <ChevronLeft className="w-5 h-5 text-[#0C1220]" />
        </button>
        <button
          type="button"
          aria-label={t({ en: "Next project", es: "Proyecto siguiente" })}
          onClick={() => go(st.current.target + 1)}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 flex items-center justify-center bg-white/90 border border-white/30 rounded-full shadow-lg"
        >
          <ChevronRight className="w-5 h-5 text-[#0C1220]" />
        </button>
      </div>
      <Dots active={active} onPick={go} />
    </div>
  )
}

type Mode = "grid" | "snap" | "coverflow"

const HINTS: Record<Mode, Text> = {
  grid: {
    en: "Open a project to read the full story in one place.",
    es: "Abrí un proyecto para leer toda su historia en un solo lugar.",
  },
  snap: {
    en: "Swipe through the projects, then open one to read the full story.",
    es: "Deslizá para ver los proyectos y abrí uno para leer la historia completa.",
  },
  coverflow: {
    en: "Browse the cards, then open a project to read the full story.",
    es: "Recorré las tarjetas y abrí un proyecto para leer la historia completa.",
  },
}

export function HeroProjectNav() {
  // Starts as the plain grid (also what reduced-motion and low-end devices keep),
  // then picks the carousel that suits the input: native swipe on touch screens,
  // the 3D cover flow with a mouse.
  const [mode, setMode] = useState<Mode>("grid")
  const { t } = useLang()

  useEffect(() => {
    if (!shouldUseMotion()) return
    const touch = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768
    setMode(touch ? "snap" : "coverflow")
  }, [])

  return (
    <div className="mt-2 md:mt-4">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-2 text-white text-on-terrain">
        {t({ en: "Explore projects", es: "Explorá los proyectos" })}
      </h2>
      <p className="text-slate-100 text-sm md:text-base font-medium text-center mb-5 max-w-xl mx-auto text-on-terrain">
        {t(HINTS[mode])}
      </p>

      {mode === "snap" ? (
        <ProjectSnap />
      ) : mode === "coverflow" ? (
        <ProjectCoverflow />
      ) : (
        <div className="mb-5">
          <ProjectGrid />
        </div>
      )}

      <ProjectNavLinks />
    </div>
  )
}
