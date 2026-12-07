'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'
import { MenuIcon, XIcon } from 'lucide-react'

import avatarImage from '@/images/avatar.jpg'
import { navItems } from '@/config/siteConfig'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { GithubRepo } from '@/components/shared/GithubRepo'
import { name } from '@/config/infoConfig'

function NavLink({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: () => void }) {
  const pathname = usePathname()
  const isActive = pathname === href
  return (
    <Link
      href={href}
      onClick={onClick}
      className={clsx(
        'relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
        isActive
          ? 'bg-primary/10 text-primary'
          : 'text-muted-foreground hover:text-foreground',
      )}
    >
      {children}
    </Link>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on navigation
  useEffect(() => setOpen(false), [pathname])

  // ...and on Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-6">
      <div
        className={clsx(
          'mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 rounded-2xl px-3 transition-all duration-300 sm:px-4',
          scrolled || open ? 'glass shadow-lg shadow-black/5' : 'border border-transparent',
        )}
      >
        <Link href="/" aria-label="Home" className="flex min-w-0 items-center gap-2.5">
          <Image
            src={avatarImage}
            alt=""
            width={36}
            height={36}
            sizes="72px"
            quality={90}
            className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-primary/30"
            priority
          />
          <span className="truncate font-display text-sm font-semibold tracking-tight sm:text-base">
            {name}
          </span>
        </Link>

        <nav className="hidden md:block" aria-label="Main">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink href={item.href}>{item.name}</NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <div className="hidden px-2 sm:block">
            <GithubRepo />
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-secondary hover:text-foreground md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="glass mx-auto mt-2 max-w-5xl rounded-2xl p-2 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200 md:hidden"
        >
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={clsx(
                    'block rounded-xl px-4 py-3 text-sm font-medium transition-colors',
                    pathname === item.href ? 'bg-primary/10 text-primary' : 'hover:bg-secondary',
                  )}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
