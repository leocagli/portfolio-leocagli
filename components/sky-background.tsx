// The Argentina.dev sky: a daylight gradient with clouds drifting across it.
// Fixed behind the page; it shows through the hero and the night sections slide over it.
const CLOUDS = [
  { src: "/brand/nube4.webp", w: 1000, h: 400 },
  { src: "/brand/nube1.webp", w: 600, h: 397 },
  { src: "/brand/nube3.webp", w: 370, h: 167 },
  { src: "/brand/nube5.webp", w: 600, h: 330 },
  { src: "/brand/nube2.webp", w: 310, h: 392 },
  { src: "/brand/nube3.webp", w: 370, h: 167 },
] as const

export function SkyBackground() {
  return (
    <div className="sky" aria-hidden="true">
      {CLOUDS.map((cloud, i) => (
        <img
          key={i}
          src={cloud.src}
          alt=""
          width={cloud.w}
          height={cloud.h}
          className={`sky-cloud sky-cloud-${i + 1}`}
          decoding="async"
        />
      ))}
    </div>
  )
}
