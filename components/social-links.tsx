import { ArrowUpRight } from 'lucide-react'
import { socialLinks } from '@/lib/profile'
import { brandIcons } from '@/components/brand-icons'

export function SocialLinks() {
  return (
    <nav aria-label="Social links" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {socialLinks.map((link) => {
        const Icon = brandIcons[link.id]
        return (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="glass group flex items-center gap-4 rounded-2xl px-4 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              {Icon ? <Icon className="size-5" /> : null}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium leading-tight">{link.label}</span>
              <span className="block truncate text-xs text-muted-foreground">{link.handle}</span>
            </span>
            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
          </a>
        )
      })}
    </nav>
  )
}
