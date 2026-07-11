'use client'

import { useState } from 'react'
import useSWR from 'swr'
import {
  Disc3,
  Music,
  ChevronDown,
  ChevronUp,
  ExternalLink,
} from 'lucide-react'

type Track = {
  isPlaying: boolean
  title: string
  artist: string
  album: string
  albumArt: string | null
  url: string
}

type MusicResponse = {
  nowPlaying: Track | null
  recentTracks: Track[]
}

const fetcher = (url: string) =>
  fetch(url).then((r) => r.json() as Promise<MusicResponse>)

  


export function NowPlaying() {
  const [expanded, setExpanded] = useState(false)

  const { data, isLoading } = useSWR<MusicResponse>(
    '/api/music',
    fetcher,
    {
      refreshInterval: 30000,
    },
  )

  const current = data?.nowPlaying ?? data?.recentTracks?.[0] ?? null

  return (
    <div className="glass rounded-2xl p-4">
      <div className="mb-4 flex items-center gap-2">
        <Music className="size-3.5 text-primary" />

        <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          {data?.nowPlaying ? 'Now Playing' : 'Last Played'}
        </span>

        {data?.nowPlaying && (
          <span className="ml-auto flex items-end gap-0.5">
            <span className="h-2 w-0.5 animate-pulse rounded-full bg-primary [animation-delay:-0.3s]" />
            <span className="h-3.5 w-0.5 animate-pulse rounded-full bg-primary [animation-delay:-0.15s]" />
            <span className="h-2.5 w-0.5 animate-pulse rounded-full bg-primary" />
          </span>
        )}
      </div>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Loading…</p>
      ) : current ? (
        <>
          <a
            href={current.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3"
          >
            <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary">
              {current.albumArt ? (
                <img
                  src={current.albumArt}
                  alt={current.album}
                  className={`size-full object-cover ${
                    current.isPlaying
                      ? 'animate-spin [animation-duration:4s] [animation-timing-function:linear]'
                      : ''
                  }`}
                />
              ) : (
                <Disc3
                  className={`size-6 text-muted-foreground ${
                    current.isPlaying
                      ? 'animate-spin [animation-duration:4s]'
                      : ''
                  }`}
                />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">
                {current.title}
              </p>

              <p className="truncate text-xs text-muted-foreground">
                {current.artist}
              </p>

              <p className="truncate text-[11px] text-muted-foreground/80">
                {current.album}
              </p>
            </div>
          </a>

          <div className="mt-4 flex flex-col gap-2">
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-xs transition-colors hover:bg-secondary"
            >
              <span>
                {expanded
                  ? 'Hide recent tracks'
                  : 'View recent tracks'}
              </span>

              {expanded ? (
                <ChevronUp className="size-4" />
              ) : (
                <ChevronDown className="size-4" />
              )}
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                expanded
                  ? 'max-h-[500px] opacity-100'
                  : 'max-h-0 opacity-0'
              }`}
            >
              <div className="mt-3 space-y-3">
                {data?.recentTracks
                  .slice(current.isPlaying ? 0 : 1)
                  .map((track) => (
                    <a
                      key={track.url}
                      href={track.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-lg transition-colors hover:bg-secondary/50"
                    >
                      <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-secondary">
                        {track.albumArt ? (
                          <img
                            src={track.albumArt}
                            alt={track.album}
                            className="size-full object-cover"
                          />
                        ) : (
                          <Disc3 className="size-4 text-muted-foreground" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm">
                          {track.title}
                        </p>

                        <p className="truncate text-xs text-muted-foreground">
                          {track.artist}
                        </p>
                      </div>
                    </a>
                  ))}
              </div>
            </div>

            <a
              href="#playlists"
              className="mt-2 flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              
              My Playlists
              <ExternalLink className="size-3" />
            </a>
          </div>

  {/* {playlists.map((src) => (
      <iframe
        key={src}
        src={src}
        allow="autoplay *; encrypted-media *;"
        frameBorder="0"
        height="450"
        className="w-full rounded-2xl"
      />
    ))} */}


        </>
      ) : (
        <p className="text-sm text-muted-foreground">
          Nothing played recently.
        </p>
      )}
    </div>
  )
}