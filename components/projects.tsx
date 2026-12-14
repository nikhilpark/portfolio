import { ArrowUpRight, Code2 } from 'lucide-react'
import { cms } from '@/lib/cms'

export async function Projects() {
  const projects = (await cms.getEntries('projects'))
    .filter((project) => project.data.status === 'published')
    .sort((a, b) => Number(b.data.year) - Number(a.data.year))

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {projects.map((project, index) => (
        <article key={project.slug} className={`project-panel group flex min-h-[420px] flex-col justify-between overflow-hidden border border-border p-6 sm:min-h-[510px] sm:p-9 ${index % 2 === 1 ? 'lg:translate-y-14' : ''}`}>
          <div className="flex items-start justify-between gap-4">
            <span className="eyebrow">{project.data.category} / {project.data.year}</span>
            <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
          </div>
          <div className="project-title-stage relative flex flex-1 flex-col justify-center py-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">{project.data.description}</p>
            <h3 className="mt-5 text-[clamp(3.5rem,9vw,7rem)] font-medium leading-[0.82] tracking-[-0.08em] transition-transform duration-500 group-hover:translate-x-2">{project.title}<span className="text-primary">.</span></h3>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">{project.data.tagline}</p>
          </div>
          <div className="flex flex-col gap-5 border-t border-border pt-5 sm:flex-row sm:items-end sm:justify-between">
            <ul className="flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
              {project.data.stack.map((technology) => <li key={technology} className="rounded-full border border-border px-3 py-1 font-mono text-[10px] text-muted-foreground">{technology}</li>)}
            </ul>
            <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.12em]">
              {project.data.liveUrl && <a href={project.data.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 transition-colors hover:text-primary">Visit <ArrowUpRight className="size-3.5" /></a>}
              {project.data.sourceUrl && <a href={project.data.sourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`} className="transition-colors hover:text-primary"><Code2 className="size-4" /></a>}
            </div>
          </div>
        </article>
      ))}
      {projects.length === 0 && <p className="text-muted-foreground">New work is on the way.</p>}
    </div>
  )
}
