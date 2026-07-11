'use client'

import useSWR from 'swr'
import { Clapperboard, Star } from 'lucide-react'
import { PosterCarousel } from './ui/marqueeposters'
type Film = {
  title: string
  year: string
  rating: number
  rewatch: boolean
  poster: string | null
  url: string
  watchedDate: string | null
}

const fetcher = (url: string) =>
  fetch(url).then((r) => r.json() as Promise<{ films: Film[] }>)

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
              <span className={`absolute inset-0 overflow-hidden ${half ? 'w-1/2' : 'w-full'}`}>
                <Star className="size-3 fill-primary text-primary" />
              </span>
            )}
          </span>
        )
      })}
    </span>
  )
}

export function RecentlyWatched() {
  const { data, isLoading } = useSWR('/api/letterboxd', fetcher, {
    refreshInterval: 1_800_000,
  })

  const films = data?.films?? []

  return (
    <div className="glass rounded-2xl p-4">
      <div className="mb-3 flex items-center gap-2">
        <Clapperboard className="size-3.5 text-primary" />
        <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          Recently Watched
        </span>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-4 gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aspect-[2/3] animate-pulse rounded-lg bg-secondary" />
          ))}
        </div>
      ) : (
        <ul className="grid">
           <PosterCarousel films = {films}/>

          {/* {films.map((film, i) => { 
            console.log(film)
            return (
            <li key={`${film.title}-${i}`}>
              <a
                href={film.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
                title={`${film.title} (${film.year})`}
              >
                <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-secondary ring-1 ring-border transition-all group-hover:ring-primary/50">
                  {film.poster ? (
                    <img
                      src={film.poster}
                      alt={film.title}
                      className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center p-1 text-center text-[10px] leading-tight text-muted-foreground">
                      {film.title}
                      {JSON.stringify(film.poster)}
                    </div>
                  )}
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-1">
                  <Rating value={film.rating} />
                </div>
              </a>
            </li>
          )
                  }
          )} */}
        </ul>
      )}
    </div>
  )
}
