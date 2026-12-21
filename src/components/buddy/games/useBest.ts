'use client'

import { useCallback, useEffect, useState } from 'react'

/** Best score per game, kept in localStorage. `lowerIsBetter` for move-count games. */
export function useBest(key: string, lowerIsBetter = false) {
  const storageKey = `jiji-best-${key}`
  const [best, setBest] = useState<number | null>(null)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey)
      if (raw !== null) setBest(Number(raw))
    } catch {
      /* storage unavailable (private mode): scores just aren't kept */
    }
  }, [storageKey])

  // Returns true when the score is a new record.
  const submit = useCallback(
    (score: number) => {
      // a zero score on a higher-is-better game is never a record worth celebrating
      if (!lowerIsBetter && score <= 0) return false
      const isRecord = best === null || (lowerIsBetter ? score < best : score > best)
      if (isRecord) {
        setBest(score)
        try {
          window.localStorage.setItem(storageKey, String(score))
        } catch {
          /* ignore */
        }
      }
      return isRecord
    },
    [best, lowerIsBetter, storageKey],
  )

  return { best, submit }
}
