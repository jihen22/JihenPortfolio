import Image from 'next/image'
import { Briefcase, GraduationCap } from 'lucide-react'
import { careerList, educationList } from '@/config/infoConfig'
import { SectionHeading } from '@/components/home/SectionHeading'

function Logo({ src, alt, fallback }: { src?: string; alt: string; fallback: React.ReactNode }) {
  return (
    <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border/70 bg-white p-1.5 shadow-sm">
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={44}
          height={44}
          sizes="88px"
          quality={90}
          className="h-full w-full object-contain"
        />
      ) : (
        <span className="text-primary">{fallback}</span>
      )}
    </span>
  )
}

function TimelineItem({
  logo,
  title,
  subtitle,
  period,
  children,
}: {
  logo: React.ReactNode
  title: string
  subtitle: string
  period: string
  children?: React.ReactNode
}) {
  return (
    <li className="group relative flex gap-4 pb-8 last:pb-0">
      {/* vertical rail */}
      <span aria-hidden className="absolute left-[21px] top-12 bottom-0 w-px bg-border group-last:hidden" />
      {logo}
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{period}</p>
        <h3 className="mt-1 font-display font-semibold leading-snug">{title}</h3>
        <p className="mt-0.5 text-sm font-medium text-primary">{subtitle}</p>
        {children}
      </div>
    </li>
  )
}

export default function CareerEducationGrid() {
  return (
    <>
      <SectionHeading
        eyebrow="Journey"
        title="Experience & education"
        intro="Internships where I shipped real software, and the degrees behind them."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="card-surface p-5 sm:p-7">
          <h3 className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <Briefcase className="h-4 w-4" /> Work experience
          </h3>
          <ol>
            {careerList.map((job) => (
              <TimelineItem
                key={job.company + job.start}
                logo={<Logo src={job.image} alt={job.company} fallback={<Briefcase className="h-5 w-5" />} />}
                title={job.title}
                subtitle={job.company}
                period={`${job.start} – ${job.end}`}
              >
                {job.description && job.description.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                    {job.description.map((desc) => (
                      <li key={desc} className="flex gap-2">
                        <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {job.techStack && job.techStack.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {job.techStack.map((tech) => (
                      <span key={tech} className="chip">{tech}</span>
                    ))}
                  </div>
                )}
              </TimelineItem>
            ))}
          </ol>
        </div>

        <div className="card-surface h-fit p-5 sm:p-7">
          <h3 className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <GraduationCap className="h-4 w-4" /> Education
          </h3>
          <ol>
            {educationList.map((edu) => (
              <TimelineItem
                key={edu.major}
                logo={<Logo src={edu.image} alt={edu.school} fallback={<GraduationCap className="h-5 w-5" />} />}
                title={edu.major}
                subtitle={edu.school}
                period={edu.start === edu.end ? edu.start : `${edu.start} – ${edu.end}`}
              />
            ))}
          </ol>
        </div>
      </div>
    </>
  )
}
