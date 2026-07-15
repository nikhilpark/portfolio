'use client'

import { Mail, ArrowUpRight } from 'lucide-react'
import { contactEmail } from '@/lib/profile'

export function ContactEmail() {
  return (
    <a
      href={`mailto:${contactEmail}`}
      className="group glass relative flex items-center justify-between gap-4 rounded-2xl border border-glass-border px-5 py-4 transition-all duration-300 hover:border-primary/50 hover:bg-primary/5"
    >
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
          <Mail className="size-5 text-primary" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-medium">Get in touch</span>
          <span className="text-xs text-muted-foreground">{contactEmail}</span>
        </div>
      </div>
      <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
    </a>
  )
}