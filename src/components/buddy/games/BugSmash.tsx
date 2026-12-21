'use client'

import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { useBest } from './useBest'
import type { MascotMood } from '../Mascot'

const ROUND_SECONDS = 20
const CELLS = 9

type Critter = { kind: 'bug' | 'beetle' | 'feature' | 'coffee'; id: number }

const LOOK: Record<Critter['kind'], { emoji: string; points: number; label: string }> = {
  bug: { emoji: '🐛', points: 1, label: 'bug' },
  beetle: { emoji: '🐞', points: 2, label: 'nasty bug' },
  feature: { emoji: '✨', points: -2, label: 'feature, do not squash' },
  coffee: { emoji: '☕', points: 3, label: 'coffee bonus' },
}

function pickKind(): Critter['kind'] {
  const r = Math.random()
  if (r < 0.5) return 'bug'
  if (r < 0.72) return 'beetle'
  if (r < 0.92) return 'feature'
  return 'coffee'
}

export function BugSmash({ onMood }: { onMood: (m: MascotMood) => void }) {
  const [phase, setPhase] = useState<'ready' | 'playing' | 'over'>('ready')
  const [grid, setGrid] = useState<(Critter | null)[]>(Array(CELLS).fill(null))
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS)
  const [pops, setPops] = useState<Record<number, string>>({})
  const [record, setRecord] = useState(false)
  const { best, submit } = useBest('bugsmash')
  const idRef = useRef(0)
  const scoreRef = useRef(0)

  // spawn loop: gets a little faster as time runs out
  useEffect(() => {
    if (phase !== 'playing') return
    const speed = 650 - (ROUND_SECONDS - timeLeft) * 12
    const t = setTimeout(() => {
      setGrid((g) => {
        const next = [...g]
        // critters leave after a while so the board never fills up
        for (let i = 0; i < next.length; i++) if (next[i] && Math.random() < 0.35) next[i] = null
        const empty = next.map((c, i) => (c ? -1 : i)).filter((i) => i >= 0)
        if (empty.length) next[empty[Math.floor(Math.random() * empty.length)]] = { kind: pickKind(), id: ++idRef.current }
        return next
      })
    }, Math.max(speed, 380))
    return () => clearTimeout(t)
  }, [phase, grid, timeLeft])

  // countdown
  useEffect(() => {
    if (phase !== 'playing') return
    if (timeLeft <= 0) {
      setPhase('over')
      const isRecord = submit(scoreRef.current)
      setRecord(isRecord)
      onMood(isRecord ? 'wow' : scoreRef.current > 10 ? 'happy' : 'sad')
      return
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [phase, timeLeft, submit, onMood])

  function start() {
    scoreRef.current = 0
    setScore(0)
    setTimeLeft(ROUND_SECONDS)
    setGrid(Array(CELLS).fill(null))
    setRecord(false)
    setPhase('playing')
    onMood('idle')
  }

  function hit(i: number) {
    const c = grid[i]
    if (phase !== 'playing' || !c) return
    const pts = LOOK[c.kind].points
    scoreRef.current = Math.max(0, scoreRef.current + pts)
    setScore(scoreRef.current)
    setPops((p) => ({ ...p, [i]: pts > 0 ? `+${pts}` : `${pts}` }))
    setTimeout(() => setPops((p) => { const n = { ...p }; delete n[i]; return n }), 450)
    setGrid((g) => g.map((x, j) => (j === i ? null : x)))
    onMood(pts > 0 ? 'happy' : 'sad')
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between text-sm font-semibold">
        <span>Score: <span className="text-primary">{score}</span></span>
        <span className={clsx(timeLeft <= 5 && phase === 'playing' && 'text-rose-500')}>⏱ {timeLeft}s</span>
        <span className="text-muted-foreground">Best: {best ?? '–'}</span>
      </div>

      <div className="relative mt-3 grid flex-1 grid-cols-3 gap-2">
        {grid.map((c, i) => (
          <button
            key={i}
            type="button"
            onClick={() => hit(i)}
            disabled={phase !== 'playing'}
            aria-label={c ? `Squash ${LOOK[c.kind].label}` : 'Empty spot'}
            className="relative flex aspect-square items-center justify-center rounded-2xl bg-secondary/80 text-3xl shadow-inner transition active:scale-90 disabled:cursor-default"
          >
            {c && (
              <span key={c.id} className="animate-in zoom-in-50 spin-in-12 duration-200">
                {LOOK[c.kind].emoji}
              </span>
            )}
            {pops[i] && (
              <span className={clsx('pointer-events-none absolute -top-1 text-sm font-bold animate-out fade-out slide-out-to-top-4 duration-500', pops[i].startsWith('+') ? 'text-primary' : 'text-rose-500')}>
                {pops[i]}
              </span>
            )}
          </button>
        ))}

        {phase !== 'playing' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl bg-card/90 p-4 text-center backdrop-blur-sm">
            {phase === 'ready' ? (
              <>
                <p className="font-display text-lg font-bold">Bug Smash 🐛</p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Production is crawling with bugs! Tap 🐛 (+1) and 🐞 (+2), grab ☕ (+3), but don&apos;t squash the ✨ features (−2).
                </p>
              </>
            ) : (
              <>
                <p className="font-display text-lg font-bold">{record ? 'New record! 🏆' : 'Time’s up! ⏰'}</p>
                <p className="text-sm">You squashed <span className="font-bold text-primary">{score}</span> points of bugs.</p>
              </>
            )}
            <button onClick={start} className="rounded-full bg-gradient-brand px-5 py-2 text-sm font-semibold text-white shadow-md shadow-primary/30 transition hover:scale-105">
              {phase === 'ready' ? 'Start' : 'Play again'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
