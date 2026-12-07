import Link from 'next/link'

import { ContainerInner, ContainerOuter } from '@/components/layout/Container'
import { footerItems } from '@/config/siteConfig'
import { name } from '@/config/infoConfig'
import SocialLinks from '@/components/home/SocialLinks'
import VisitData from '@/components/layout/VisitData'

export function Footer() {
  return (
    <footer className="mt-24 flex-none sm:mt-32">
      <ContainerOuter>
        <div className="border-t border-border/70 pb-12 pt-10">
          <ContainerInner>
            <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
              <div className="space-y-3">
                <p className="font-display text-lg font-semibold tracking-tight">{name}</p>
                <p className="max-w-sm text-sm text-muted-foreground">
                  Software engineer working on Cloud, DevOps, Data and AI. Based in Tunis, Tunisia.
                </p>
                <SocialLinks className="mt-2 -ml-2" />
              </div>
              <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
                {footerItems.map((item) => (
                  <Link key={item.name} href={item.href} className="text-muted-foreground transition hover:text-primary">
                    {item.name}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="mt-10 flex flex-col gap-4 border-t border-border/50 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
              <p>&copy; {new Date().getFullYear()} {name}. Built with Next.js and Tailwind CSS.</p>
              <VisitData />
            </div>
          </ContainerInner>
        </div>
      </ContainerOuter>
    </footer>
  )
}
