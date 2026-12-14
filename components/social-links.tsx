import { ArrowUpRight } from 'lucide-react'
import { socialLinks } from '@/lib/profile'
import { brandIcons } from '@/components/brand-icons'

export function SocialLinks() {
  return (
    <nav aria-label="Social links" className="grid grid-cols-1 sm:grid-cols-2">
      {socialLinks.map((link) => {
        const Icon = brandIcons[link.id]
        return (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link group flex min-w-0 items-center gap-4 py-4 pl-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-4"
          >
            <span className="flex size-9 shrink-0 items-center justify-center text-muted-foreground transition-colors group-hover:text-primary">
              {Icon ? <Icon className="size-5" aria-hidden="true" /> : null}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium leading-tight">{link.label}</span>
              <span className="block truncate text-xs text-muted-foreground">{link.handle}</span>
            </span>
            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" aria-hidden="true" />
          </a>
        )
      })}
    </nav>
  )
}
