'use client'

import { FolderGit, GitCommitHorizontal, ExternalLink } from 'lucide-react'

type ProjectLink = {
  label: string
  href: string
  type: 'live' | 'code'
}

type Project = {
  name: string
  tagline: string
  description: string
  tags: string[]
  links: ProjectLink[]
}

const projects: Project[] = [
  {
    name: 'Fork8',
    tagline: 'Track your meals by just typing what you ate',
    description:
      'Type something like “2 rotis and dal” and Fork8 works out the calories, protein, carbs and vitamins for you. You can review and tweak everything before it’s saved, and if it doesn’t recognise a food, it searches for it.',
    tags: ['Next.js', 'Supabase', 'AI'],
    links: [
      { label: 'Live site', href: 'https://fork8.nikhilpark.com', type: 'live' },
      { label: 'Code', href: 'https://github.com/nikhilpark/fork8', type: 'code' },
    ],
  },
  {
    name: 'BrewEdge',
    tagline: 'A recipe-sharing community for coffee lovers',
    description:
      'Log how you brew your coffee, from grind size to water temperature, and share it with others. You can “fork” someone else’s recipe to make your own tweak, with a visible trail back to the original. Follow other brewers and watch ratings update live.',
    tags: ['Next.js', 'Express', 'MongoDB'],
    links: [
      { label: 'Live site', href: 'https://brewedge.coffee', type: 'live' },
      {
        label: 'Frontend',
        href: 'https://github.com/nikhilpark/brewedge-webapp',
        type: 'code',
      },
      {
        label: 'Backend',
        href: 'https://github.com/nikhilpark/brew-edge-backend',
        type: 'code',
      },
    ],
  },
]

export function Projects() {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="mb-4 flex items-center gap-2">
        <FolderGit className="size-3.5 text-primary" />

        <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          Live Projects
        </span>

        <span className="ml-auto font-mono text-[11px] text-muted-foreground/70">
          {String(projects.length).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {projects.map((project) => (
          <article
            key={project.name}
            className="group rounded-xl border border-border p-3.5 transition-colors hover:bg-secondary/50"
          >
            <h3 className="text-sm font-medium transition-colors group-hover:text-primary">
              {project.name}
            </h3>

            <p className="mt-0.5 text-xs text-foreground/80">
              {project.tagline}
            </p>

            <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-secondary px-2 py-0.5 font-mono text-[10px] tracking-wide text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.type === 'live' ? (
                    <ExternalLink className="size-3" />
                  ) : (
                    <GitCommitHorizontal className="size-3" />
                  )}
                  {link.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}