// Central place to edit your identity + links.
// Swap these placeholder URLs for your real profiles.

export const profile = {
  name: 'Nikhil',
  handle: '@nikhilpark',
  tagline: 'Building things, listening to too much music, watching even more films.',
  location: 'Earth',
  available: true,
}

export type SocialLink = {
  id: string
  label: string
  handle: string
  href: string
}

export const socialLinks: SocialLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@nikhilpark',
    href: 'https://instagram.com/nikhilpark',
  },
  {
    id: 'applemusic',
    label: 'Apple Music',
    handle: 'Listen along',
    href: 'https://music.apple.com/profile/nikhilpark',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Nikhil Park',
    href: 'https://linkedin.com/in/nikhilpark',
  },
  {
    id: 'x',
    label: 'X',
    handle: '@nikhilpark',
    href: 'https://x.com/nikhilpark',
  },
  {
    id: 'letterboxd',
    label: 'Letterboxd',
    handle: '@nikhilpark',
    href: 'https://letterboxd.com/nikhilpark',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: '@nikhilpark',
    href: 'https://github.com/nikhilpark',
  },
]

export const contactEmail = 'nikhil.nklp@gmail.com'

