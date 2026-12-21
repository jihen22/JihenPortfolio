'use client'

import { useMemo, useState } from 'react'
import clsx from 'clsx'
import { useBest } from './useBest'
import type { MascotMood } from '../Mascot'

// Every answer here comes from the CV / site content.
const QUESTIONS = [
  {
    q: 'Which tool did Jihen use to build CI/CD pipelines at AiLine?',
    options: ['Azure DevOps', 'CircleCI', 'Travis CI', 'Bamboo'],
    answer: 'Azure DevOps',
    hint: 'She built, tested and deployed the services with it, on Azure.',
  },
  {
    q: 'Her Laravel CRUD generator cut database setup time by…',
    options: ['60%', '15%', '30%', '90%'],
    answer: '60%',
    hint: 'And it saved repetitive work for a team of 8 developers.',
  },
  {
    q: 'What does Jihen study at TEK-UP?',
    options: ['Data & Artificial Intelligence', 'Cybersecurity', 'Embedded Systems', 'Networks'],
    answer: 'Data & Artificial Intelligence',
    hint: "She's in the fourth year of the engineering degree.",
  },
  {
    q: 'Which monitoring tool did she set up so the AiLine team could catch issues early?',
    options: ['Elasticsearch', 'Nagios', 'Datadog', 'Splunk'],
    answer: 'Elasticsearch',
    hint: 'She also knows Prometheus and Grafana.',
  },
  {
    q: 'Where did she attend the Erasmus+ summer school?',
    options: ['Universidad de Alcalá, Spain', 'TU Munich, Germany', 'Sorbonne, France', 'Politecnico di Milano, Italy'],
    answer: 'Universidad de Alcalá, Spain',
    hint: 'Cybersecurity, big data and data integration with Docker and PySpark.',
  },
  {
    q: 'Which language is her PCAP certification for?',
    options: ['Python', 'Java', 'PHP', 'C++'],
    answer: 'Python',
    hint: 'PCAP = Certified Associate in Python Programming.',
  },
  {
    q: 'What did AiLine Pro analyze with NLP and machine learning?',
    options: ['Organizational culture', 'Stock prices', 'Medical images', 'Traffic data'],
    answer: 'Organizational culture',
    hint: 'It was also the topic of her master\'s thesis.',
  },
]

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function JihenQuiz({ onMood }: { onMood: (m: MascotMood) => void }) {
  const [round, setRound] = useState(0) // bump to reshuffle
  const questions = useMemo(
    () => shuffle(QUESTIONS).slice(0, 5).map((q) => ({ ...q, options: shuffle(q.options) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [round],
  )
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [record, setRecord] = useState(false)
  const { best, submit } = useBest('quiz')
  const done = index >= questions.length
  const current = questions[index]

  function choose(option: string) {
    if (picked) return
    setPicked(option)
    const correct = option === current.answer
    if (correct) setScore((s) => s + 1)
    onMood(correct ? 'happy' : 'sad')
  }

  function next() {
    const nextIndex = index + 1
    setPicked(null)
    setIndex(nextIndex)
    if (nextIndex >= questions.length) {
      setRecord(submit(score))
      onMood(score >= 4 ? 'wow' : score >= 2 ? 'happy' : 'sad')
    } else {
      onMood('idle')
    }
  }

  function restart() {
    setRound((r) => r + 1)
    setIndex(0)
    setPicked(null)
    setScore(0)
    setRecord(false)
    onMood('idle')
  }

  if (done) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
        <p className="text-4xl">{score === questions.length ? '🏆' : score >= 3 ? '🌟' : '📚'}</p>
        <p className="font-display text-lg font-bold">{record ? 'New record!' : 'Quiz complete!'}</p>
        <p className="text-sm">
          You got <span className="font-bold text-primary">{score}/{questions.length}</span>. {score === questions.length ? 'You clearly read the whole portfolio 💗' : 'Scroll around the site and try again!'}
        </p>
        <p className="text-xs text-muted-foreground">Best: {best ?? score}/{questions.length}</p>
        <button onClick={restart} className="rounded-full bg-gradient-brand px-5 py-2 text-sm font-semibold text-white shadow-md shadow-primary/30 transition hover:scale-105">
          Play again
        </button>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between text-sm font-semibold">
        <span>Question {index + 1}/{questions.length}</span>
        <span>Score: <span className="text-primary">{score}</span></span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
        <div className="h-full rounded-full bg-gradient-brand transition-all duration-500" style={{ width: `${(index / questions.length) * 100}%` }} />
      </div>

      <p className="mt-4 font-display text-base font-semibold leading-snug">{current.q}</p>
      <div className="mt-3 grid gap-2">
        {current.options.map((option) => {
          const isAnswer = option === current.answer
          const isPicked = option === picked
          return (
            <button
              key={option}
              onClick={() => choose(option)}
              disabled={!!picked}
              className={clsx(
                'rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition',
                !picked && 'border-border bg-card hover:-translate-y-0.5 hover:border-primary/50',
                picked && isAnswer && 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200',
                picked && isPicked && !isAnswer && 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200',
                picked && !isAnswer && !isPicked && 'border-border opacity-50',
              )}
            >
              {option}
              {picked && isAnswer && ' ✅'}
              {picked && isPicked && !isAnswer && ' ❌'}
            </button>
          )
        })}
      </div>

      {picked && (
        <div className="mt-3 animate-in fade-in slide-in-from-bottom-1">
          <p className="text-xs text-muted-foreground">💡 {current.hint}</p>
          <button onClick={next} className="mt-3 w-full rounded-full bg-gradient-brand py-2 text-sm font-semibold text-white shadow-md shadow-primary/30">
            {index + 1 === questions.length ? 'See my score' : 'Next question →'}
          </button>
        </div>
      )}
    </div>
  )
}
