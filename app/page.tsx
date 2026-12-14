import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { ContactEmail } from '@/components/contact-email'
import { NowPlaying } from '@/components/now-playing'
import { Playlists } from '@/components/playlists'
import { Projects } from '@/components/projects'
import { RecentlyWatched } from '@/components/recently-watched'
import { SocialLinks } from '@/components/social-links'
import { profile } from '@/lib/profile'

export default function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="site-nav mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-5 sm:px-10 lg:px-16">
        <a href="#top" className="font-mono text-sm font-semibold tracking-tight" aria-label="Nikhil Park home">
          NP<span className="text-primary">/</span>
        </a>
        <nav aria-label="Main navigation" className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground sm:gap-7 sm:text-xs sm:tracking-[0.14em]">
          <a className="transition-colors hover:text-foreground" href="#work">Work</a>
          <a className="transition-colors hover:text-foreground" href="#about">About</a>
          <a className="transition-colors hover:text-foreground" href="/socials">Links</a>
          <a className="transition-colors hover:text-foreground" href="#contact">Contact</a>
        </nav>
        <a href="#contact" className="hidden items-center gap-2 font-mono text-xs text-primary sm:flex">
          Available for select work <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section id="top" className="hero mx-auto flex min-h-[660px] max-w-[1440px] items-center px-5 py-24 sm:min-h-[720px] sm:px-10 sm:py-28 lg:min-h-[780px] lg:px-16">
        <div className="hero-content grid w-full items-end gap-12 lg:grid-cols-[1.5fr_0.5fr] lg:gap-20">
          <div>
            <div className="mb-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:text-xs">
              <span className="size-2 rounded-full bg-primary" />
              <span>Independent developer &amp; product thinker</span>
              <span className="hidden text-foreground/35 sm:inline">/</span>
              <span className="hidden sm:inline">{profile.location}</span>
            </div>
            <h1 className="max-w-5xl text-balance font-serif text-[clamp(4rem,12.5vw,10rem)] font-medium leading-[0.83] tracking-[-0.085em]">
              A little<br />more <span className="hero-italic text-primary">feeling</span><br />in the interface.
            </h1>
            <div className="mt-10 flex flex-col gap-7 sm:mt-12 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-sm text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                I&apos;m Nikhil — I make thoughtful digital things, and save plenty of room for music and film.
              </p>
              <a href="#work" className="group flex w-fit items-center gap-3 border border-border px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors hover:border-primary hover:text-primary sm:text-xs">
                Explore selected work
                <ArrowDown className="size-4 transition-transform group-hover:translate-y-1" />
              </a>
            </div>
          </div>
          <aside className="hero-note flex flex-col gap-6 border-t border-border pt-5 lg:mb-2 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">Personal liner notes</p>
            <p className="max-w-xs text-pretty text-lg leading-relaxed tracking-[-0.02em] text-foreground/80 sm:text-xl">
              {profile.tagline}
            </p>
            <a href="/socials" className="group flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-primary">
              Elsewhere on the internet <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </aside>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <section id="work" className="scroll-mt-8 py-24 sm:py-32">
          <div className="mb-12 flex flex-col gap-5 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">A few things I&apos;ve made</p>
              <h2 className="mt-4 text-5xl font-medium tracking-[-0.065em] sm:text-7xl">Selected work<span className="text-primary">.</span></h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground sm:text-right">Small teams, interesting problems, and the joy of getting the details right.</p>
          </div>
          <Projects />
        </section>

        <section id="about" className="scroll-mt-8 border-t border-border py-20 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="eyebrow">Outside the browser</p>
              <h2 className="mt-4 max-w-md text-5xl font-medium leading-[0.95] tracking-[-0.065em] sm:text-6xl">A life in the margins.</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <NowPlaying />
              <RecentlyWatched />
            </div>
          </div>
          <div id="playlists" className="mt-10 scroll-mt-24">
            <Playlists />
          </div>
        </section>

        <section id="socials" className="scroll-mt-8 border-t border-border py-20 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="eyebrow">The rest of the liner notes</p>
              <h2 className="mt-4 max-w-md text-5xl font-medium leading-[0.95] tracking-[-0.065em] sm:text-6xl">Find me elsewhere<span className="text-primary">.</span></h2>
              <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="size-4 text-primary" /> {profile.location}
              </div>
              <p className="mt-7 max-w-xs text-sm leading-relaxed text-muted-foreground">One stop for the things I make, watch, listen to, and share.</p>
            </div>
            <div className="socials-list">
              <SocialLinks />
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-8 border-t border-border py-20 sm:py-28">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">Have something in mind?</p>
              <h2 className="mt-5 max-w-3xl text-5xl font-medium leading-[0.92] tracking-[-0.07em] sm:text-7xl">Let&apos;s make<br />something <span className="text-primary">matter.</span></h2>
            </div>
            <div className="w-full max-w-sm">
              <ContactEmail />
            </div>
          </div>
        </section>

        <footer className="flex flex-col gap-4 border-t border-border py-7 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Made with curiosity, wherever the internet is.</span>
          <a href="#top" className="flex items-center gap-2 transition-colors hover:text-primary">Back to top <ArrowUpRight className="size-3" /></a>
        </footer>
      </div>
    </main>
  )
}
