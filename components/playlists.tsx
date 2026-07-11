'use client'

import { useEffect, useRef } from 'react'
import playlists from '@/data/playlists.json'
import { ExternalLink, Music2 } from 'lucide-react'
import { PlaylistsComponent } from './ui/marqueeplaylists'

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

export function Playlists() {
  const data = playlists as Playlist[]

  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault()

        el.scrollBy({
          left: e.deltaY,
          behavior: 'smooth',
        })
      }
    }

    el.addEventListener('wheel', wheel, {
      passive: false,
    })

    return () => el.removeEventListener('wheel', wheel)
  }, [])


  
  return (



<div className="glass rounded-2xl p-4">
      <div className="mb-3 flex items-center gap-2">


      <Music2 className="size-4 text-primary" />

      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
        Featured Playlists
      </span>
    </div>

<PlaylistsComponent playlists={data} />

</div>


  )
}


