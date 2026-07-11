import { NextResponse } from 'next/server'
import { XMLParser } from 'fast-xml-parser'

export const revalidate = 1800

type Film = {
  title: string
  year: string
  rating: number | null
  rewatch: boolean
  poster: string | null
  url: string
  watchedDate: string | null
  sample?: boolean
}

const sampleFilms: Film[] = [
  { title: 'In the Mood for Love', year: '2000', rating: 5, rewatch: false, poster: null, url: 'https://letterboxd.com', watchedDate: null, sample: true },
  { title: 'Past Lives', year: '2023', rating: 4.5, rewatch: false, poster: null, url: 'https://letterboxd.com', watchedDate: null, sample: true },
  { title: 'Whiplash', year: '2014', rating: 5, rewatch: true, poster: null, url: 'https://letterboxd.com', watchedDate: null, sample: true },
  { title: 'Perfect Days', year: '2023', rating: 4, rewatch: false, poster: null, url: 'https://letterboxd.com', watchedDate: null, sample: true },
]

// Letterboxd exposes a public RSS feed at letterboxd.com/<user>/rss/
// Set LETTERBOXD_USERNAME in your project env vars to go live.
export async function GET() {
  const user = process.env.LETTERBOXD_USERNAME

  if (!user) {
    return NextResponse.json({ films: sampleFilms }, { status: 200 })
  }

  try {
    const res = await fetch(`https://letterboxd.com/${encodeURIComponent(user)}/rss/`, {
      next: { revalidate: 1800 },
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; Portfolio/1.0)' },
    })

    if (!res.ok) {
      return NextResponse.json({ films: sampleFilms }, { status: 200 })
    }

    const xml = await res.text()
    const parser = new XMLParser({ ignoreAttributes: false })
    const parsed = parser.parse(xml)
    const items = parsed?.rss?.channel?.item
    const list = Array.isArray(items) ? items : items ? [items] : []
    const films: Film[] = list
      .filter((item: Record<string, unknown>) => item['letterboxd:filmTitle'])
      .slice(0, 8)
      .map((item: Record<string, string>) => {
        const description = item.description ?? ''
        const posterMatch = description.match(/<img[^>]+src="([^"]+)"/)
        const ratingRaw = item['letterboxd:memberRating']
        return {
          title: String(item['letterboxd:filmTitle']),
          year: String(item['letterboxd:filmYear'] ?? ''),
          rating: ratingRaw !== undefined && ratingRaw !== '' ? Number(ratingRaw) : null,
          rewatch: item['letterboxd:rewatch'] === 'Yes',
          poster: posterMatch ? posterMatch[1] : null,
          url: String(item.link ?? 'https://letterboxd.com'),
          watchedDate: item['letterboxd:watchedDate'] ? String(item['letterboxd:watchedDate']) : null,
        }
      })

    if (films.length === 0) {
      return NextResponse.json({ films: sampleFilms }, { status: 200 })
    }

    return NextResponse.json({ films }, { status: 200 })
  } catch {
    return NextResponse.json({ films: sampleFilms }, { status: 200 })
  }
}
