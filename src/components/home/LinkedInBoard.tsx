'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Linkedin } from 'lucide-react'
import clsx from 'clsx'

import avatarImage from '@/images/avatar.jpg'
import { linkedinArticles, linkedinProfile } from '@/config/infoConfig'

// One pastel "paper" colour, sticker and tape colour per post category.
const THEMES: Record<string, { sticker: string; paper: string; tape: string; chip: string }> = {
  'AI/ML': {
    sticker: '🤖',
    paper: 'bg-teal-50 dark:bg-teal-950/40',
    tape: 'bg-teal-300/70 dark:bg-teal-400/40',
    chip: 'text-teal-700 dark:text-teal-300',
  },
  Education: {
    sticker: '🎓',
    paper: 'bg-indigo-50 dark:bg-indigo-950/40',
    tape: 'bg-indigo-300/70 dark:bg-indigo-400/40',
    chip: 'text-indigo-700 dark:text-indigo-300',
  },
  Languages: {
    sticker: '🗣️',
    paper: 'bg-rose-50 dark:bg-rose-950/30',
    tape: 'bg-rose-300/70 dark:bg-rose-400/40',
    chip: 'text-rose-700 dark:text-rose-300',
  },
  Community: {
    sticker: '🌊',
    paper: 'bg-amber-50 dark:bg-amber-950/30',
    tape: 'bg-amber-300/70 dark:bg-amber-400/40',
    chip: 'text-amber-700 dark:text-amber-300',
  },
}
const FALLBACK = THEMES['AI/ML']

// Small fixed tilts so the board looks hand-pinned but stays stable between renders.
const TILTS = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', 'rotate-[-1.5deg]', 'rotate-[1.5deg]']

export function LinkedInBoard() {
  const categories = useMemo(() => {
    const counts = new Map<string, number>()
    linkedinArticles.forEach((a) => counts.set(a.category ?? 'Other', (counts.get(a.category ?? 'Other') ?? 0) + 1))
    return Array.from(counts.entries())
  }, [])
  const [active, setActive] = useState<string>('All')

  const visible = active === 'All' ? linkedinArticles : linkedinArticles.filter((a) => a.category === active)

  return (
    <div>
      {/* Topic filter */}
      <div role="tablist" aria-label="Filter LinkedIn posts by topic" className="mb-8 flex flex-wrap gap-2">
        {[['All', linkedinArticles.length] as const, ...categories].map(([cat, count]) => {
          const isActive = active === cat
          const theme = THEMES[cat]
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(cat)}
              className={clsx(
                'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition',
                isActive
                  ? 'border-transparent bg-gradient-brand text-white shadow-md shadow-primary/25'
                  : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground',
              )}
            >
              {theme && <span aria-hidden>{theme.sticker}</span>}
              {cat}
              <span className={clsx('rounded-full px-1.5 text-xs', isActive ? 'bg-white/20' : 'bg-secondary')}>{count}</span>
            </button>
          )
        })}
      </div>

      {/* The board */}
      <div className="relative rounded-3xl border border-border/70 bg-card/60 p-5 sm:p-8 [background-image:radial-gradient(hsl(var(--foreground)/0.08)_1px,transparent_1px)] [background-size:18px_18px]">
        <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Profile note, always pinned first */}
          <li className="group relative -rotate-1 transition-transform duration-300 hover:rotate-0 hover:-translate-y-1">
            <span aria-hidden className="absolute -top-2.5 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rotate-[-4deg] rounded-sm bg-primary/40 backdrop-blur-sm" />
            <a
              href={linkedinProfile.url}
              target="_blank"
              rel="noreferrer"
              className="flex h-full flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-brand p-6 text-center text-white shadow-lg shadow-primary/20"
            >
              <Image src={avatarImage} alt="" width={64} height={64} sizes="128px" className="h-16 w-16 rounded-full object-cover ring-4 ring-white/30" />
              <div>
                <p className="font-display text-lg font-bold">{linkedinProfile.name}</p>
                <p className="mt-1 text-xs text-white/80">{linkedinProfile.headline}</p>
              </div>
              <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-slate-900 transition group-hover:scale-105">
                <Linkedin className="h-4 w-4 text-[#0a66c2]" /> Follow on LinkedIn
              </span>
            </a>
          </li>

          {visible.map((post, i) => {
            const theme = THEMES[post.category ?? ''] ?? FALLBACK
            return (
              <li
                key={post.title}
                className={clsx(
                  'group relative transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95',
                  TILTS[i % TILTS.length],
                )}
              >
                <span aria-hidden className={clsx('absolute -top-2.5 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rotate-[3deg] rounded-sm backdrop-blur-sm', theme.tape)} />
                <a
                  href={post.url}
                  target="_blank"
                  rel="noreferrer"
                  className={clsx(
                    'flex h-full flex-col rounded-2xl border border-black/5 p-5 pt-6 shadow-md transition-shadow group-hover:shadow-xl dark:border-white/5',
                    theme.paper,
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className={clsx('text-xs font-bold uppercase tracking-wider', theme.chip)}>{post.category}</span>
                    <span aria-hidden className="text-2xl transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125">
                      {theme.sticker}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-slate-900 dark:text-slate-50">{post.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{post.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-slate-900 dark:text-slate-50">
                    Read the post
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
