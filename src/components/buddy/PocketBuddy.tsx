'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { ArrowLeft, Send, X } from 'lucide-react'

import { Mascot, type MascotMood } from './Mascot'
import { GREETING, QUICK_REPLIES, answerFor } from './answers'
import { BugSmash } from './games/BugSmash'
import { StackMemory } from './games/StackMemory'
import { JihenQuiz } from './games/JihenQuiz'

type Message = { id: number; from: 'jiji' | 'you'; text: string }
type Tab = 'chat' | 'games'
type GameId = 'bugs' | 'memory' | 'quiz'

const GAMES: Array<{ id: GameId; emoji: string; title: string; blurb: string; tint: string }> = [
  { id: 'bugs', emoji: '🐛', title: 'Bug Smash', blurb: 'Squash bugs, spare the features. 20 seconds!', tint: 'from-emerald-200/70 to-teal-200/70 dark:from-emerald-500/20 dark:to-teal-500/20' },
  { id: 'memory', emoji: '🃏', title: 'Stack Memory', blurb: 'Match pairs of tools from Jihen’s stack.', tint: 'from-indigo-200/70 to-violet-200/70 dark:from-indigo-500/20 dark:to-violet-500/20' },
  { id: 'quiz', emoji: '❓', title: 'Jihen Quiz', blurb: 'How well do you know her work? 5 questions.', tint: 'from-rose-200/70 to-amber-200/70 dark:from-rose-500/20 dark:to-amber-500/20' },
]

const MOOD_LINES: Record<MascotMood, string> = {
  idle: 'online · ready to play',
  happy: 'yay! ✨',
  wow: 'WOW, amazing!! 🤩',
  sad: 'oopsie… 🙈',
}

export function PocketBuddy() {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<Tab>('chat')
  const [game, setGame] = useState<GameId | null>(null)
  const [mood, setMood] = useState<MascotMood>('idle')
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: 'jiji', text: GREETING }])
  const [typing, setTyping] = useState(false)
  const [input, setInput] = useState('')
  const [teaser, setTeaser] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)
  const moodTimer = useRef<ReturnType<typeof setTimeout>>()
  const nextId = useRef(1)

  // Mood flashes back to idle after a moment. Stable so games can depend on it.
  const flashMood = useCallback((m: MascotMood) => {
    setMood(m)
    clearTimeout(moodTimer.current)
    if (m !== 'idle') moodTimer.current = setTimeout(() => setMood('idle'), 1600)
  }, [])

  // One gentle "wanna play?" bubble per browser session, a few seconds after landing.
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem('jiji-teased')) return
    } catch {
      return
    }
    const t = setTimeout(() => setTeaser(true), 5000)
    const hide = setTimeout(() => setTeaser(false), 14000)
    return () => {
      clearTimeout(t)
      clearTimeout(hide)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    setTeaser(false)
    try {
      window.sessionStorage.setItem('jiji-teased', '1')
    } catch {
      /* ignore */
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, typing])

  function ask(text: string, shown = text) {
    if (!text.trim() || typing) return
    setMessages((m) => [...m, { id: nextId.current++, from: 'you', text: shown }])
    setTyping(true)
    flashMood('wow')
    setTimeout(() => {
      setMessages((m) => [...m, { id: nextId.current++, from: 'jiji', text: answerFor(text) }])
      setTyping(false)
      flashMood('happy')
    }, 650 + Math.random() * 450)
  }

  function openGames() {
    setTab('games')
    setGame(null)
  }

  return (
    <>
      {/* Launcher: Jiji floating in the corner */}
      {!open && (
        <div className="fixed bottom-4 right-4 z-40 flex items-end gap-2 sm:bottom-6 sm:right-6">
          {teaser && (
            <button
              onClick={() => {
                setOpen(true)
                openGames()
              }}
              className="mb-8 max-w-[11rem] rounded-2xl rounded-br-sm border border-border bg-card px-3 py-2 text-left text-xs font-medium shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-300"
            >
              Psst! Wanna play a mini game? 🎮
            </button>
          )}
          <button
            onClick={() => setOpen(true)}
            aria-label="Open Jiji, the chat and games helper"
            className="group relative h-16 w-16 rounded-full bg-card/90 p-1.5 shadow-xl shadow-primary/25 ring-1 ring-border backdrop-blur transition hover:scale-110 sm:h-[72px] sm:w-[72px]"
          >
            <Mascot className="jiji-bob h-full w-full" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-60" />
              <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-card bg-rose-400" />
            </span>
          </button>
        </div>
      )}

      {/* Pocket console */}
      {open && (
        <div
          role="dialog"
          aria-label="Jiji: chat and mini games"
          className="fixed inset-x-3 bottom-3 z-50 flex h-[min(600px,calc(100dvh-5rem))] flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-2xl animate-in fade-in zoom-in-95 slide-in-from-bottom-4 duration-300 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[380px]"
        >
          {/* header */}
          <div className="relative bg-gradient-to-br from-primary/20 via-rose-200/40 to-accent-2/20 px-4 pb-3 pt-4 dark:via-rose-500/10">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 shrink-0 rounded-2xl bg-card/80 p-1 shadow-sm">
                <Mascot mood={mood} className="h-full w-full" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-display font-bold leading-tight">Jiji</p>
                <p className="truncate text-xs text-muted-foreground">
                  <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 align-middle" />
                  {MOOD_LINES[mood]}
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full p-1.5 text-muted-foreground transition hover:rotate-90 hover:bg-card hover:text-foreground"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* tabs */}
            <div role="tablist" className="mt-3 grid grid-cols-2 rounded-full bg-card/70 p-1 text-sm font-semibold">
              {(['chat', 'games'] as const).map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => (t === 'games' ? openGames() : setTab('chat'))}
                  className={clsx(
                    'rounded-full py-1.5 transition',
                    tab === t ? 'bg-gradient-brand text-white shadow' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {t === 'chat' ? '💬 Chat' : '🎮 Games'}
                </button>
              ))}
            </div>
          </div>

          {/* body */}
          {tab === 'chat' ? (
            <>
              <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
                {messages.map((m) => (
                  <div key={m.id} className={clsx('flex animate-in fade-in slide-in-from-bottom-1 duration-300', m.from === 'you' ? 'justify-end' : 'justify-start')}>
                    <p
                      className={clsx(
                        'max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed',
                        m.from === 'you'
                          ? 'rounded-br-md bg-gradient-brand text-white shadow-md shadow-primary/20'
                          : 'rounded-bl-md bg-secondary text-secondary-foreground',
                      )}
                    >
                      {m.text}
                    </p>
                  </div>
                ))}
                {typing && (
                  <div className="flex gap-1 px-1" aria-label="Jiji is typing">
                    {[0, 150, 300].map((d) => (
                      <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-primary/60" style={{ animationDelay: `${d}ms` }} />
                    ))}
                  </div>
                )}
                <div ref={endRef} />
              </div>

              {/* quick replies */}
              <div className="flex gap-1.5 overflow-x-auto px-3 pb-2 [scrollbar-width:none]">
                {QUICK_REPLIES.map((r) => (
                  <button
                    key={r.label}
                    onClick={() => ask(r.ask, r.label)}
                    className="shrink-0 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium transition hover:border-primary/50 hover:text-primary"
                  >
                    {r.label}
                  </button>
                ))}
                <button
                  onClick={openGames}
                  className="shrink-0 rounded-full border border-rose-300 bg-rose-50 px-3 py-1 text-xs font-medium text-rose-700 transition hover:bg-rose-100 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-200"
                >
                  🎮 Play a game
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  ask(input)
                  setInput('')
                }}
                className="flex gap-2 border-t border-border p-3"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask Jiji anything…"
                  aria-label="Message Jiji"
                  className="min-w-0 flex-1 rounded-full border border-border bg-background px-4 py-2 text-base outline-none transition focus:border-primary/50 focus:ring-2 focus:ring-primary/30 sm:text-sm"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || typing}
                  aria-label="Send"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-brand text-white shadow-md transition hover:scale-105 disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {game === null ? (
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">Pick a mini game! Your best scores are saved on this device. 🏆</p>
                  {GAMES.map((g) => (
                    <button
                      key={g.id}
                      onClick={() => {
                        setGame(g.id)
                        flashMood('wow')
                      }}
                      className={clsx(
                        'group flex w-full items-center gap-3 rounded-2xl bg-gradient-to-br p-3.5 text-left transition hover:-translate-y-0.5 hover:shadow-md',
                        g.tint,
                      )}
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-card/80 text-2xl shadow-sm transition group-hover:rotate-6 group-hover:scale-110">
                        {g.emoji}
                      </span>
                      <span>
                        <span className="block font-display font-semibold">{g.title}</span>
                        <span className="block text-xs text-muted-foreground">{g.blurb}</span>
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex h-full flex-col">
                  <button
                    onClick={() => {
                      setGame(null)
                      flashMood('idle')
                    }}
                    className="mb-3 inline-flex w-fit items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> All games
                  </button>
                  <div className="flex-1">
                    {game === 'bugs' && <BugSmash onMood={flashMood} />}
                    {game === 'memory' && <StackMemory onMood={flashMood} />}
                    {game === 'quiz' && <JihenQuiz onMood={flashMood} />}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </>
  )
}
