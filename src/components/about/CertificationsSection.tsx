import { Award, ExternalLink } from 'lucide-react'
import { certifications, certificationsHeadLine, certificationsIntro } from '@/config/infoConfig'
import { SectionHeading } from '@/components/home/SectionHeading'

// The first six entries are the headline certifications from the CV; the rest are smaller courses.
const FEATURED_COUNT = 6

export default function CertificationsSection() {
  const featured = certifications.slice(0, FEATURED_COUNT)
  const others = certifications.slice(FEATURED_COUNT)

  return (
    <>
      <SectionHeading eyebrow="Certifications" title={certificationsHeadLine} intro={certificationsIntro} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((cert) => (
          <div key={cert.title} className="card-surface card-hover group flex gap-4 p-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-gradient-brand group-hover:text-white">
              <Award className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-sm font-semibold leading-snug">{cert.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {cert.issuer} · {cert.date}
              </p>
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                  View credential <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {others.length > 0 && (
        <details className="group mt-6 card-surface p-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold">
            More courses and certificates ({others.length})
            <span className="text-muted-foreground transition-transform group-open:rotate-180">▾</span>
          </summary>
          <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
            {others.map((cert) => (
              <li key={cert.title} className="flex items-baseline justify-between gap-3 text-sm">
                {cert.credentialUrl ? (
                  <a href={cert.credentialUrl} target="_blank" rel="noreferrer" className="min-w-0 truncate hover:text-primary">
                    {cert.title}
                  </a>
                ) : (
                  <span className="min-w-0 truncate">{cert.title}</span>
                )}
                <span className="shrink-0 text-xs text-muted-foreground">{cert.issuer}</span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </>
  )
}
