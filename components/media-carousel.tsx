"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"
import { useLang } from "@/components/lang"
import type { Text } from "@/lib/i18n"

export type MediaSlide = {
  src: string
  alt: Text
  caption?: Text
  type?: "image" | "video"
  poster?: string
}

export function MediaCarousel({ items }: { items: MediaSlide[] }) {
  const [index, setIndex] = useState(0)
  const { t } = useLang()
  if (!items.length) return null

  const item = items[index]
  const hasMany = items.length > 1

  return (
    <div className="w-full">
      <div className="relative">
        {item.type === "video" ? (
          <video
            src={item.src}
            poster={item.poster}
            controls
            playsInline
            aria-label={t(item.alt)}
            preload="metadata"
            className="w-full max-h-80 object-cover border border-white/15 rounded-xl bg-black"
          >
            {t(item.alt)}
          </video>
        ) : (
          <img
            src={item.src}
            alt={t(item.alt)}
            className="w-full max-h-80 object-cover border border-white/15 rounded-xl bg-white"
          />
        )}
        {hasMany && (
          <>
            <button
              type="button"
              aria-label={t({ en: "Previous media", es: "Anterior" })}
              onClick={() => setIndex((index - 1 + items.length) % items.length)}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 border border-white/30 rounded-full p-1.5 hover:bg-[#F5C451]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label={t({ en: "Next media", es: "Siguiente" })}
              onClick={() => setIndex((index + 1) % items.length)}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 border border-white/30 rounded-full p-1.5 hover:bg-[#F5C451]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>
      {item.caption && <p className="text-xs text-slate-300 font-medium mt-2">{t(item.caption)}</p>}
      {hasMany && (
        <div className="flex justify-center gap-1.5 mt-2">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={t({ en: `Show media ${i + 1}`, es: `Ver imagen o video ${i + 1}` })}
              onClick={() => setIndex(i)}
              className={`h-2 w-2 rounded-full border border-white/30 ${i === index ? "bg-white" : "bg-white/30"}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export function YouTubeEmbed({ videoId, title }: { videoId: string; title: string }) {
  return (
    <div className="w-full">
      <div className="relative w-full aspect-video border border-white/15 rounded-xl overflow-hidden bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
      <p className="text-xs text-slate-300 font-medium mt-2">{title}</p>
    </div>
  )
}
