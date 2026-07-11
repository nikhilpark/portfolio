"use client"

import { useEffect, useRef,useState } from "react"
import { ChevronLeft, ChevronRight,Music2 } from "lucide-react"

type Playlist = {
  id: string
  title: string
  curator: string
  artwork: string
  url: string
  tracks: {
    id: string
    title: string
    artist: string
    album: string
    artwork: string
    preview: string | null
  }[]
}

const SPEED = 40 // px per second, right-to-left
const NUDGE = 220 // px moved per button press


export function PlaylistsComponent({
  playlists,
}: {
  playlists: Playlist[]
}) {
    // Duplicate the list so the reel wraps seamlessly.
    const track = [...playlists, ...playlists]
    const [showButtons,setShowButtons] = useState(false)
  const trackRef = useRef<HTMLUListElement>(null)
  const offsetRef = useRef(0)
  const halfRef = useRef(0)
  const pausedRef = useRef(false)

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
        if (!pausedRef.current) {
          offsetRef.current -= SPEED * dt
        }
        // Wrap seamlessly once we've scrolled one full set.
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

      <div className="mb-6 flex items-center justify-between px-1">
 

 
</div>


      <div className="w-full overflow-hidden">
        <ul ref={trackRef} className="flex w-max items-start gap-3 will-change-transform">
        {track.map((playlist, i) => (
  <li
    key={`${playlist.id}-${i}`}
    className="w-56 shrink-0"
  >
    <a
      href={playlist.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <div className="overflow-hidden rounded-2xl bg-secondary ring-1 ring-border transition-all duration-300 group-hover:scale-[1.03] group-hover:ring-primary/50">
        <img
          src={playlist.artwork}
          alt={playlist.title}
          className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
          draggable={false}
        />
      </div>

      <div className="mt-3">
        <h3 className="line-clamp-2 text-sm font-semibold group-hover:text-primary transition-colors">
          {playlist.title}
        </h3>

        <p className="mt-1 text-xs text-muted-foreground">
          {playlist.curator}
        </p>

        <div className="mt-3 flex -space-x-2">
          {playlist.tracks.slice(0, 4).map((track) => (
            <img
              key={track.id}
              src={track.artwork}
              alt={track.album}
              className="size-8 rounded-full border-2 border-background object-cover"
            />
          ))}
        </div>

        <p className="mt-3 text-xs text-muted-foreground">
          {playlist.tracks.length} songs
        </p>
      </div>
    </a>
  </li>
))}
        </ul>
      </div>

      {/* Nav buttons */}
      {showButtons && <><button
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
      </button> </>}
    
    </section>
  )
}
