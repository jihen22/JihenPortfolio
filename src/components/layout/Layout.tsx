import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { PocketBuddy } from '@/components/buddy/PocketBuddy'

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Decorative background: soft grid fading out, two blurred brand-colored glows */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_40%,transparent_100%)]" />
        <div className="absolute -top-40 left-1/2 h-[480px] w-[min(1100px,140vw)] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px] dark:bg-primary/10" />
        <div className="absolute -top-20 right-[-10%] h-[360px] w-[360px] rounded-full bg-accent-2/15 blur-[120px] dark:bg-accent-2/10" />
      </div>
      <div className="relative flex w-full min-w-0 flex-col">
        <Header />
        <main className="flex-auto">{children}</main>
        <Footer />
      </div>
      <PocketBuddy />
    </>
  )
}
