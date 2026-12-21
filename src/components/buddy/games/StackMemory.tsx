'use client'

import { useEffect, useState } from 'react'
import clsx from 'clsx'
import { useBest } from './useBest'
import type { MascotMood } from '../Mascot'

// Tools from Jihen's stack; each appears twice on the board.
const TILES = [
  { emoji: '🐳', name: 'Docker' },
  { emoji: '☸️', name: 'Kubernetes' },
  { emoji: '🐍', name: 'Python' },
  { emoji: '☁️', name: 'Azure' },
  { emoji: '🔍', name: 'Elastic' },
  { emoji: '🍃', name: 'Spring' },
  { emoji: '🧠', name: 'ML' },
  { emoji: '🤵', name: 'Jenkins' },
]

type Card = { key: number; pair: number }

function shuffledDeck(): Card[] {
  const deck = TILES.flatMap((_, pair) => [pair, pair]).map((pair, key) => ({ key, pair }))
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return deck
}

export function StackMemory({ onMood }: { onMood: (m: MascotMood) => void }) {
  const [deck, setDeck] = useState<Card[]>(() => shuffledDeck())
  const [open, setOpen] = useState<number[]>([])
  const [matched, setMatched] = useState<Set<number>>(new Set())
  const [moves, setMoves] = useState(0)
  const [record, setRecord] = useState(false)
  const { best, submit } = useBest('memory', true)
  const won = matched.size === TILES.length

  // resolve a pair of open cards
  useEffect(() => {
    if (open.length !== 2) return
    const [a, b] = open.map((i) => deck[i])
    if (a.pair === b.pair) {
      setMatched((m) => new Set(m).add(a.pair))
      setOpen([])
      onMood('happy')
    } else {
      onMood('sad')
      const t = setTimeout(() => setOpen([]), 750)
      return () => clearTimeout(t)
    }
  }, [open, deck, onMood])

  useEffect(() => {
    if (won) {
      setRecord(submit(moves))
      onMood('wow')
    }
    // only when the board is completed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [won])

  function flip(i: number) {
    if (open.length === 2 || open.includes(i) || matched.has(deck[i].pair)) return
    const next = [...open, i]
    setOpen(next)
    if (next.length === 2) setMoves((m) => m + 1)
  }

  function reset() {
    setDeck(shuffledDeck())
    setOpen([])
    setMatched(new Set())
    setMoves(0)
    setRecord(false)
    onMood('idle')
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between text-sm font-semibold">
        <span>Moves: <span className="text-primary">{moves}</span></span>
        <span>Pairs: {matched.size}/{TILES.length}</span>
        <span className="text-muted-foreground">Best: {best ?? '–'}</span>
      </div>

      <div className="relative mt-3 grid grid-cols-4 gap-2">
        {deck.map((card, i) => {
          const faceUp = open.includes(i) || matched.has(card.pair)
          const tile = TILES[card.pair]
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => flip(i)}
              aria-label={faceUp ? tile.name : 'Hidden card'}
              className="aspect-square [perspective:600px]"
            >
              <span
                className={clsx(
                  'relative block h-full w-full rounded-xl transition-transform duration-300 [transform-style:preserve-3d]',
                  faceUp && '[transform:rotateY(180deg)]',
                )}
              >
                {/* back */}
                <span className="absolute inset-0 flex items-center justify-center rounded-xl bg-gradient-brand text-lg text-white/90 shadow-md [backface-visibility:hidden]">
                  ✦
                </span>
                {/* face */}
                <span
                  className={clsx(
                    'absolute inset-0 flex flex-col items-center justify-center rounded-xl border bg-card shadow-sm [backface-visibility:hidden] [transform:rotateY(180deg)]',
                    matched.has(card.pair) ? 'border-primary/50 bg-primary/10' : 'border-border',
                  )}
                >
                  <span className="text-2xl leading-none">{tile.emoji}</span>
                  <span className="mt-1 text-[10px] font-semibold text-muted-foreground">{tile.name}</span>
                </span>
              </span>
            </button>
          )
        })}

        {won && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl bg-card/90 p-4 text-center backdrop-blur-sm animate-in fade-in">
            <p className="font-display text-lg font-bold">{record ? 'New record! 🏆' : 'Stack complete! 🎉'}</p>
            <p className="text-sm">All pairs matched in <span className="font-bold text-primary">{moves}</span> moves.</p>
            <button onClick={reset} className="rounded-full bg-gradient-brand px-5 py-2 text-sm font-semibold text-white shadow-md shadow-primary/30 transition hover:scale-105">
              Play again
            </button>
          </div>
        )}
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">Flip two cards to find matching tools from Jihen&apos;s stack.</p>
    </div>
  )
}
