import Link from 'next/link'
import { ArrowUpRight, Github } from 'lucide-react'
import clsx from 'clsx'
import { ProjectItemType } from '@/config/infoConfig'

function initials(name: string) {
  return name
    .replace(/[^A-Za-z0-9 ]/g, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('')
}

export function ProjectCard({
  project,
  titleAs,
  featured = false,
}: {
  project: ProjectItemType
  titleAs?: keyof JSX.IntrinsicElements
  featured?: boolean
}) {
  const Component = titleAs ?? 'h2'
  const stack = project.techStack ?? project.tags ?? []

  return (
    <li className={clsx('group relative flex h-full', featured && 'sm:col-span-2 lg:col-span-2')}>
      <div className="card-surface card-hover relative flex h-full w-full flex-col overflow-hidden p-5 sm:p-6">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-brand opacity-0 transition-opacity group-hover:opacity-100"
        />
        <div className="flex items-start justify-between gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-brand font-display text-sm font-bold text-white shadow-md shadow-primary/20">
            {initials(project.name)}
          </span>
          <ArrowUpRight className="h-5 w-5 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
        </div>

        {project.category && project.category.length > 0 && (
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-primary">
            {project.category.join(' · ')}
          </p>
        )}
        <Component className={clsx('mt-1 font-display font-semibold tracking-tight', featured ? 'text-xl sm:text-2xl' : 'text-lg')}>
          {project.name}
        </Component>
        <p className={clsx('mt-2 text-sm leading-relaxed text-muted-foreground', featured && 'sm:text-base')}>
          {project.description}
        </p>

        <div className="mt-auto pt-5">
          {stack.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {stack.map((tech) => (
                <span key={tech} className="chip">{tech}</span>
              ))}
            </div>
          )}
          <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground group-hover:text-foreground">
            <Github className="h-3.5 w-3.5" />
            {project.link.label}
          </p>
        </div>

        <Link
          href={project.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 z-10 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          aria-label={`${project.name}: ${project.link.label}`}
        />
      </div>
    </li>
  )
}
