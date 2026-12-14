import type { Metadata } from 'next'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { SocialLinks } from '@/components/social-links'
import { profile } from '@/lib/profile'

export const metadata: Metadata = {
  title: 'Find Nikhil Park — Social links',
  description: 'Follow Nikhil Park across Instagram, Apple Music, LinkedIn, X, Letterboxd, and GitHub.',
}

export default function SocialsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-5 sm:px-10">
        <header className="flex items-center justify-between border-b border-border py-5">
          <a href="/" className="font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-colors hover:text-primary" aria-label="Back to Nikhil Park's portfolio">
            NP<span className="text-primary">/</span>
          </a>
          <a href="/" className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground sm:text-xs">
            <ArrowLeft className="size-3.5" aria-hidden="true" /> Back to portfolio
          </a>
        </header>

        <section id="socials" className="flex flex-1 flex-col justify-center py-12 sm:py-16">
          <p className="eyebrow">Nikhil Park / Personal links</p>
          <h1 className="mt-4 max-w-2xl text-balance text-5xl font-medium leading-[0.94] tracking-[-0.07em] sm:text-7xl">
            Find me elsewhere<span className="text-primary">.</span>
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            Music, movies, work, and whatever I&apos;m exploring lately. Pick a place to follow along.
          </p>
          <div className="mt-7 sm:mt-9">
            <SocialLinks />
          </div>
        </section>

        <footer className="flex items-center justify-between border-t border-border py-5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="/" className="group flex items-center gap-2 transition-colors hover:text-primary">
            Portfolio <ArrowUpRight className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </footer>
      </div>
    </main>
  )
}
