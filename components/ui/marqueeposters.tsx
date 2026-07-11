"use client"

import { useEffect, useRef, useState } from "react"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"

type Film = {
  title: string
  year: string
  rating: number
  rewatch: boolean
  poster: string | null
  url: string
  watchedDate: string | null
}

const SPEED = 40 // px per second, right-to-left
const NUDGE = 220 // px moved per button press
const MOMENTUM_STOP_THRESHOLD = 4 // px/sec below which momentum is considered "done"
const MOMENTUM_DECAY = 0.94 // per ~16ms frame

function Rating({ value }: { value: number | null }) {
  if (value === null) return null
  return (
    <span className="flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = value >= i + 1
        const half = !filled && value >= i + 0.5
        return (
          <span key={i} className="relative">
            <Star className="size-3 text-muted-foreground/40" />
            {(filled || half) && (
              <span className={`absolute inset-0 overflow-hidden ${half ? "w-1/2" : "w-full"}`}>
                <Star className="size-3 fill-primary text-primary" />
              </span>
            )}
          </span>
        )
      })}
    </span>
  )
}

export function PosterCarousel({ films }: { films: Film[] }) {
  // Duplicate the list so the reel wraps seamlessly.
  const track = [...films, ...films]
  const [showButtons, setShowButtons] = useState(false)

  const trackRef = useRef<HTMLUListElement>(null)
  const offsetRef = useRef(0)
  const halfRef = useRef(0)
  const pausedRef = useRef(false)

  const isDraggingRef = useRef(false)
  const velocityRef = useRef(0)
  const lastTouchXRef = useRef(0)
  const lastTouchTRef = useRef(0)

  useEffect(() => {
    const el = trackRef.current
    if (!el) return

    const measure = () => {
      halfRef.current = el.scrollWidth / 2
    }
    measure()
    window.addEventListener("resize", measure)

    let raf = 0
    let last = performance.now()

    const step = (now: number) => {
      const dt = (now - last) / 1000
      last = now

      if (halfRef.current > 0) {
        if (isDraggingRef.current) {
          // Position is driven directly by touchmove — nothing to do here.
        } else if (!pausedRef.current) {
          if (Math.abs(velocityRef.current) > MOMENTUM_STOP_THRESHOLD) {
            offsetRef.current += velocityRef.current * dt
            velocityRef.current *= Math.pow(MOMENTUM_DECAY, dt * 60)
          } else {
            velocityRef.current = 0
            offsetRef.current -= SPEED * dt
          }
        }

        if (offsetRef.current <= -halfRef.current) {
          offsetRef.current += halfRef.current
        } else if (offsetRef.current > 0) {
          offsetRef.current -= halfRef.current
        }

        el.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`
      }

      raf = requestAnimationFrame(step)
    }

    raf = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", measure)
    }
  }, [])

  const nudge = (dir: number) => {
    offsetRef.current -= dir * NUDGE
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    isDraggingRef.current = true
    pausedRef.current = true
    velocityRef.current = 0
    const t = e.touches[0]
    lastTouchXRef.current = t.clientX
    lastTouchTRef.current = performance.now()
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingRef.current) return
    const t = e.touches[0]
    const now = performance.now()
    const dt = Math.max(now - lastTouchTRef.current, 1) / 1000
    const dx = t.clientX - lastTouchXRef.current

    offsetRef.current += dx
    velocityRef.current = dx / dt

    lastTouchXRef.current = t.clientX
    lastTouchTRef.current = now
  }

  const handleTouchEnd = () => {
    isDraggingRef.current = false
    pausedRef.current = false
  }

  return (
    <section
      aria-label="Featured films"
      className="relative w-full overflow-hidden py-10"
      onMouseEnter={() => {
        pausedRef.current = true
        setShowButtons(true)
      }}
      onMouseLeave={() => {
        pausedRef.current = false
        setShowButtons(false)
      }}
    >
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background to-transparent" />

      <div className="w-full overflow-hidden">
        <ul
          ref={trackRef}
          className="flex w-max items-start gap-3 will-change-transform"
          style={{ touchAction: "pan-y" }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
        >
          {track.map((film, i) => (
            <li key={`${film.title}-${i}`} className="w-28 shrink-0">
              <a
                href={film.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
                title={`${film.title} (${film.year})`}
                draggable={false}
              >
                <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-secondary ring-1 ring-border transition-transform duration-300 group-hover:scale-[1.03]">
                  <img
                    src={film.poster || "/placeholder.svg"}
                    alt={`${film.title} poster`}
                    className="size-full object-cover"
                    draggable={false}
                  />
                </div>
                <div className="mt-2 text-center">
                  <p className="truncate text-xs font-semibold text-foreground">{film.title}</p>
                  <p className="mb-1 text-[11px] text-muted-foreground">{film.year}</p>
                  <Rating value={film.rating} />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Nav buttons */}
      {showButtons && (
        <>
          <button
            type="button"
            aria-label="Scroll left"
            onClick={() => nudge(-1)}
            className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-background/10 p-2.5 text-foreground ring-1 ring-border backdrop-blur transition-colors hover:bg-background/60 hover:text-primary"
          >
            <ChevronLeft className="size-5" strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Scroll right"
            onClick={() => nudge(1)}
            className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-background/10 p-2.5 text-foreground ring-1 ring-border backdrop-blur transition-colors hover:bg-background/60 hover:text-primary"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </>
      )}
    </section>
  )
}