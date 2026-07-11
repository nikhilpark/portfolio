 // import { chromium } from 'playwright'
// import fs from 'fs/promises'
// import path from 'path'
// import { playlistUrls } from '../lib/playlists'

// async function scrapePlaylist(url: string) {
//   const browser = await chromium.launch({
//     headless: false, // <-- show browser while debugging
//   })

//   const page = await browser.newPage()

//   let playlistData: any = null

//   const embedUrl = url.replace(
//     'https://music.apple.com',
//     'https://embed.music.apple.com',
//   )

//   console.log('\n')
//   console.log('Opening:', embedUrl)

//   page.on('request', (req) => {
//     console.log('➡️', req.method(), req.url())
//   })

//   page.on('response', async (res) => {
//     console.log('⬅️', res.status(), res.url())

//     if (res.url().includes('amp-api.music.apple.com')) {
//       console.log('\n🎉 FOUND APPLE API\n')

//       try {
//         playlistData = await res.json()

//         console.log(
//           'Playlist:',
//           playlistData?.data?.[0]?.attributes?.name,
//         )
//       } catch (e) {
//         console.error('e',e)
//       }
//     }
//   })

//   await page.goto(embedUrl, {
//     waitUntil: 'domcontentloaded',
//   })

//   console.log('\nFrames:\n')

//   page.frames().forEach((frame) => {
//     console.log(frame.url())
//   })

//   await page.waitForTimeout(10000)

//   await browser.close()

//   if (!playlistData) {
//     throw new Error('Apple API was never captured.')
//   }

//   const playlist = playlistData.data[0]

//   return {
//     id: playlist.id,

//     title: playlist.attributes.name,

//     curator: playlist.attributes.curatorName,

//     artwork: playlist.attributes.artwork.url
//       .replace('{w}', '1200')
//       .replace('{h}', '1200'),

//     url: playlist.attributes.url,

//     tracks: playlist.relationships.tracks.data.map((track: any) => ({
//       id: track.id,

//       title: track.attributes.name,

//       artist: track.attributes.artistName,

//       album: track.attributes.albumName,

//       artwork: track.attributes.artwork.url
//         .replace('{w}', '300')
//         .replace('{h}', '300'),

//       preview: track.attributes.previews?.[0]?.url ?? null,
//     })),
//   }
// }

// async function main() {
//   const playlists = []

//   for (const url of playlistUrls) {
//     const playlist = await scrapePlaylist(url)

//     playlists.push(playlist)
//   }

//   const output = path.join(
//     process.cwd(),
//     'data',
//     'playlists.json',
//   )

//   await fs.mkdir(path.dirname(output), {
//     recursive: true,
//   })

//   await fs.writeFile(
//     output,
//     JSON.stringify(playlists, null, 2),
//   )

//   console.log('\nSaved', playlists.length, 'playlist(s)')
// }

// main().catch(console.error)