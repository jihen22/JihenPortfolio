export function SectionHeading({
  eyebrow,
  title,
  intro,
  action,
}: {
  eyebrow: string
  title: string
  intro?: string
  action?: React.ReactNode
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="section-eyebrow">
          <span className="h-px w-6 bg-primary" />
          {eyebrow}
        </p>
        <h2 className="section-title font-display">{title}</h2>
        {intro && <p className="mt-3 text-base text-muted-foreground">{intro}</p>}
      </div>
      {action}
    </div>
  )
}
