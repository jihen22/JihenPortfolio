import Link from 'next/link'
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'

import { Container } from '@/components/layout/Container'
import SocialLinks from '@/components/home/SocialLinks'
import {
  name,
  headline,
  introduction,
  email,
  activityHeadLine,
  activityIntro,
  projectHeadLine,
  projectIntro,
  projects,
  techIcons,
  heroStats,
} from '@/config/infoConfig'
import { ProjectCard } from '@/components/project/ProjectCard'
import GitHubSnake from '@/components/home/GitHubSnake'
import IconCloud from '@/components/ui/icon-cloud'
import CareerEducationGrid from '@/components/about/CareerEducationGrid'
import CertificationsSection from '@/components/about/CertificationsSection'
import SkillsSection from '@/components/home/SkillsSection'
import { SectionHeading } from '@/components/home/SectionHeading'
import { LinkedInPostGrid } from '@/components/home/LinkedInPostGrid'
import { LinkedInMarqueeVertical } from '@/components/home/LinkedInMarqueeVertical'
import { ChatBot } from '@/components/shared/ChatBot'

export default async function Home() {
  return (
    <>
      <Container className="mt-10 sm:mt-16">
        {/* Hero */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Open to opportunities
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              Hi, I&apos;m <span className="text-gradient">{name.split(' ')[0]}</span>.
            </h1>
            <p className="mt-4 font-display text-lg font-medium text-foreground/80 sm:text-2xl">
              {headline}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              {introduction}
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" /> Tunis, Tunisia
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-brand px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:opacity-95 hover:shadow-primary/40"
              >
                View my work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href="/cv/janescv15november2025.pdf"
                download="Jihen_Messaoud_CV.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold transition hover:border-primary/50 hover:text-primary"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
              <SocialLinks className="mt-0" />
            </div>
          </div>
          <div className="relative mx-auto hidden w-full max-w-md lg:block">
            <div aria-hidden className="absolute inset-8 rounded-full bg-gradient-brand opacity-20 blur-3xl" />
            <div className="relative">
              <IconCloud iconSlugs={techIcons} />
            </div>
          </div>
        </section>

        {/* Stats */}
        <section aria-label="Highlights" className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {heroStats.map((stat) => (
            <div key={stat.label} className="card-surface p-4 sm:p-5">
              <p className="font-display text-2xl font-bold text-gradient sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </section>

        {/* Skills */}
        <section id="skills" className="mt-24 sm:mt-32">
          <SectionHeading
            eyebrow="Tech stack"
            title="What I work with"
            intro="Tools I use to build, ship and monitor cloud-native applications and ML projects."
          />
          <SkillsSection />
        </section>

        {/* Projects */}
        <section id="projects" className="mt-24 sm:mt-32">
          <SectionHeading
            eyebrow="Projects"
            title={projectHeadLine}
            intro={projectIntro}
            action={
              <Link href="/projects" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:underline">
                All projects <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <ul role="list" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <ProjectCard key={project.name} project={project} titleAs="h3" featured={i === 0} />
            ))}
          </ul>
        </section>

        {/* GitHub activity */}
        <section aria-label="GitHub contributions" className="card-surface mt-16 overflow-hidden px-4 py-3 sm:px-6 sm:py-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">GitHub activity</p>
          <GitHubSnake />
        </section>

        {/* Experience & Education */}
        <section id="experience" className="mt-24 sm:mt-32">
          <CareerEducationGrid />
        </section>

        {/* Certifications */}
        <section id="certifications" className="mt-24 sm:mt-32">
          <CertificationsSection />
        </section>

        {/* LinkedIn activity */}
        <section id="activity" className="mt-24 sm:mt-32">
          <SectionHeading eyebrow="LinkedIn" title={activityHeadLine} intro={activityIntro} />
          <LinkedInPostGrid />
          <LinkedInMarqueeVertical />
        </section>

        {/* Contact */}
        <section id="contact" className="relative mt-24 overflow-hidden rounded-3xl border border-border/70 bg-card p-8 sm:mt-32 sm:p-12">
          <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-brand opacity-20 blur-3xl" />
          <div className="relative max-w-2xl">
            <p className="section-eyebrow"><span className="h-px w-6 bg-primary" />Contact</p>
            <h2 className="section-title font-display">Let&apos;s build something reliable together.</h2>
            <p className="mt-4 text-muted-foreground">
              I&apos;m looking for a role that combines reliable, secure infrastructure with data and AI. The fastest way to reach me is by email or LinkedIn.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:opacity-95"
              >
                <Mail className="h-4 w-4" />
                Email me
              </a>
              <a
                href="https://www.linkedin.com/in/jihenme"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold transition hover:border-primary/50 hover:text-primary"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </section>
      </Container>
      <ChatBot />
    </>
  )
}
