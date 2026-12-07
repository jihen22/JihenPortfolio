import { type Metadata } from 'next'
import Image from 'next/image'
import { Languages, Mail, MapPin } from 'lucide-react'
import { aboutMeHeadline, aboutParagraphs, email, languages } from '@/config/infoConfig'
import { Container } from '@/components/layout/Container'

import portraitImage from '@/images/portrait.jpg'
import SocialLinks from '@/components/home/SocialLinks'
import CVDownloadButtons from '@/components/about/CVDownloadButtons'
import CareerEducationGrid from '@/components/about/CareerEducationGrid'
import CertificationsSection from '@/components/about/CertificationsSection'

export const metadata: Metadata = {
  title: 'About',
  description:
    "I'm Jihen Messaoud, a software engineer working on Cloud, DevOps, Data and AI, based in Tunis, Tunisia.",
}

export default function About() {
  return (
    <Container className="mt-12 sm:mt-20">
      <section className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <div className="min-w-0">
          <p className="section-eyebrow"><span className="h-px w-6 bg-primary" />About me</p>
          <h1 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {aboutMeHeadline}
          </h1>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <CVDownloadButtons />
        </div>

        <aside className="space-y-5 lg:pt-2">
          {/* The source photo is 512px: keep the rendered size at or below ~20rem so it stays sharp on 1.5x screens */}
          <div className="relative mx-auto w-full max-w-[16rem] sm:max-w-[20rem]">
            <div aria-hidden className="absolute -inset-3 rounded-[2rem] bg-gradient-brand opacity-25 blur-2xl" />
            <Image
              src={portraitImage}
              alt="Portrait of Jihen Messaoud"
              sizes="(min-width: 640px) 20rem, 16rem"
              quality={95}
              className="relative aspect-square w-full rounded-[1.75rem] border border-border/70 object-cover shadow-xl"
              priority
            />
          </div>

          <div className="card-surface space-y-3 p-5 text-sm">
            <p className="flex items-center gap-2 text-muted-foreground"><MapPin className="h-4 w-4 text-primary" /> Tunis, Tunisia</p>
            <a href={`mailto:${email}`} className="flex items-center gap-2 break-all text-muted-foreground hover:text-primary">
              <Mail className="h-4 w-4 shrink-0 text-primary" /> {email}
            </a>
            <SocialLinks className="mt-1 -ml-2" />
          </div>

          <div className="card-surface p-5">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              <Languages className="h-4 w-4" /> Languages
            </h2>
            <ul className="space-y-3">
              {languages.map((lang) => (
                <li key={lang.name}>
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-xs text-muted-foreground">{lang.proficiency}</span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary">
                    <div className="h-full rounded-full bg-gradient-brand" style={{ width: `${lang.level}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      <section className="mt-24 sm:mt-32">
        <CareerEducationGrid />
      </section>

      <section className="mt-24 sm:mt-32">
        <CertificationsSection />
      </section>
    </Container>
  )
}
