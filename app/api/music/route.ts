import { NextResponse } from 'next/server'

export const revalidate = 30

type Track = {
  isPlaying: boolean
  title: string
  artist: string
  album: string
  albumArt: string | null
  url: string
  sample?: boolean
}

type MusicResponse = {
  nowPlaying: Track | null
  recentTracks: Track[]
}

type LastFmTrack = {
  name: string
  url: string
  image: {
    size: string
    '#text': string
  }[]
  artist: {
    '#text': string
  }
  album: {
    '#text': string
  }
  '@attr'?: {
    nowplaying?: 'true'
  }
}

const sampleTrack: Track = {
  isPlaying: false,
  title: 'Blinding Lights',
  artist: 'The Weeknd',
  album: 'After Hours',
  albumArt: null,
  url: 'https://music.apple.com',
  sample: true,
}

export async function GET() {
  const apiKey = process.env.LASTFM_API_KEY
  const user = process.env.LASTFM_USERNAME

  if (!apiKey || !user) {
    return NextResponse.json({
      nowPlaying: null,
      recentTracks: [sampleTrack],
    } satisfies MusicResponse)
  }

  try {
    const res = await fetch(
      `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${encodeURIComponent(
        user,
      )}&api_key=${apiKey}&format=json&limit=6`,
      {
        next: {
          revalidate: 30,
        },
      },
    )

    if (!res.ok) {
      throw new Error('Failed to fetch Last.fm')
    }

    const json = await res.json()

    const tracks = json?.recenttracks?.track as LastFmTrack[] | undefined

    if (!tracks?.length) {
      return NextResponse.json({
        nowPlaying: null,
        recentTracks: [],
      } satisfies MusicResponse)
    }

    const mappedTracks: Track[] = tracks.map((track) => {
      const albumArt =
        track.image?.find((i) => i.size === 'extralarge')?.['#text'] ||
        track.image?.find((i) => i.size === 'large')?.['#text'] ||
        track.image?.[track.image.length - 1]?.['#text'] ||
        null

      return {
        isPlaying: track['@attr']?.nowplaying === 'true',
        title: track.name,
        artist: track.artist?.['#text'] ?? '',
        album: track.album?.['#text'] ?? '',
        albumArt: albumArt || null,
        url: track.url,
      }
    })

    const nowPlaying =
      mappedTracks.find((track) => track.isPlaying) ?? null

    const recentTracks = mappedTracks.filter(
      (track) => !track.isPlaying,
    )

    return NextResponse.json({
      nowPlaying,
      recentTracks,
    } satisfies MusicResponse)
  } catch (err) {
    console.error(err)

    return NextResponse.json({
      nowPlaying: null,
      recentTracks: [sampleTrack],
    } satisfies MusicResponse)
  }
}