import { MapPin } from 'lucide-react'
import { AmbientBackground } from '@/components/ambient-background'
import { SocialLinks } from '@/components/social-links'
import { NowPlaying } from '@/components/now-playing'
import { Playlists } from '@/components/playlists'
import { RecentlyWatched } from '@/components/recently-watched'
import { ContactEmail } from '@/components/contact-email'
import { Projects } from '@/components/projects'
import { profile } from '@/lib/profile'

export default function Page() {
  return (
    <main className="relative min-h-screen text-foreground">
      <AmbientBackground />

      <div className="relative mx-auto flex min-h-screen w-full max-w-md flex-col gap-6 px-5 py-14 sm:py-20">
        {/* Header */}
        <header className="flex flex-col items-center text-center">
          <div className="relative mb-5">
          <div className="flex size-24 items-center justify-center rounded-full bg-secondary ring-1 ring-glass-border overflow-hidden">
  <img
    src="/dp.jpg"
    alt="Profile"
    className="h-full w-full object-cover"
  />
</div>
          
          </div>

          <h1 className="text-balance text-2xl font-semibold tracking-tight">{profile.name}</h1>
          <p className="mt-0.5 font-mono text-sm text-primary">{profile.handle}</p>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
            {profile.tagline}
          </p>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="size-3.5" />
            {profile.location}
          </p>
        </header>

 
        {/* Contact */}
   

        {/* Links */}
        <section aria-label="Links" className="flex-1">
          <SocialLinks />
        </section>

        <section aria-label="Contact" className="pt-2">
          <ContactEmail />
        </section>

        <section aria-label="Projects" className="pt-2">
          <Projects />
        </section>


       {/* Live activity */}
       <section aria-label="Live activity" className="grid gap-3">
       <NowPlaying />

       <RecentlyWatched />
        </section>
       <section aria-label="Playlists" id="playlists" className="flex-1 scroll-mt-24">
       <Playlists />

        </section>

        <footer className="pt-2 text-center">
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground/70">
            {profile.name} · {new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </main>
  )
}
