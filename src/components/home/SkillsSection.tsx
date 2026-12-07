import { Activity, Brain, Cloud, Code2, LayoutTemplate, Server } from 'lucide-react'
import { skillGroups, type SkillGroupType } from '@/config/infoConfig'

const ICONS: Record<SkillGroupType['icon'], React.ComponentType<{ className?: string }>> = {
  cloud: Cloud,
  activity: Activity,
  server: Server,
  layout: LayoutTemplate,
  brain: Brain,
  code: Code2,
}

export default function SkillsSection() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {skillGroups.map((group) => {
        const Icon = ICONS[group.icon]
        return (
          <div key={group.title} className="card-surface card-hover group p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-gradient-brand group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="font-display font-semibold">{group.title}</h3>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span key={item} className="chip">{item}</span>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
