import { NextResponse } from "next/server";
import ogs from "open-graph-scraper";

const playlistUrls = [
"https://embed.music.apple.com/oembed?url=https://music.apple.com/in/playlist/hit-the-bottom-and-escape/pl.u-4Jomaj2Ca5YoXJ5",
"https://embed.music.apple.com/oembed?url=https://music.apple.com/in/playlist/hit-the-bottom-and-escape/pl.u-4Jomaj2Ca5YoXJ5"
]


export const revalidate = 60 * 60; // 1 hour

type Playlist = {
  title: string;
  description: string;
  artwork: string | null;
  url: string;
};

export async function GET() {
  try {
    const playlists = await Promise.all(
      playlistUrls.map(async (url): Promise<Playlist> => {
        try {
          const { result } = await ogs({
            url,
            fetchOptions: {
                headers: {
                  "User-Agent":
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/137.0.0.0 Safari/537.36",
                  Accept:
                    "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
                  "Accept-Language": "en-US,en;q=0.9",
                },
              },
          });
          console.log(result)
          return {
            title: result.ogTitle ?? "Apple Music Playlist",
            description:
              result.ogDescription ??
              result.twitterDescription ??
              "",
            artwork:
              result.ogImage?.[0]?.url ??
              result.twitterImage?.[0]?.url ??
              null,
            url,
          };
        } catch (err) {
          console.error(`Failed to scrape ${url}`, err);

          return {
            title: "Apple Music Playlist",
            description: "",
            artwork: null,
            url,
          };
        }
      }),
    );

    return NextResponse.json(playlists);
  } catch (err) {
    console.error(err);

    return NextResponse.json([], {
      status: 500,
    });
  }
}