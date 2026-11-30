import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Card, State } from './types'
import { sampleState } from './sample'

const KEY = 'glance:v1'

export function isValidState(x: unknown): x is State {
  const s = x as State
  return !!s && s.version === 1 && Array.isArray(s.cards) && Array.isArray(s.shots) && Array.isArray(s.days)
}

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (isValidState(parsed)) return parsed
    }
  } catch {
    /* storage unavailable: fall through to sample */
  }
  return sampleState()
}

interface Store {
  state: State
  /** Change a copy of the state; the copy replaces it. */
  update: (fn: (draft: State) => void) => void
  /** Change one card by id. */
  updateCard: <C extends Card>(id: string, fn: (card: C) => void) => void
  replace: (s: State) => void
  saveError: boolean
}

const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(load)
  const [saveError, setSaveError] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
      setSaveError(false)
    } catch {
      setSaveError(true)
    }
  }, [state])

  const update = useCallback((fn: (d: State) => void) => {
    setState((s) => {
      // Cards are small, so deep-copy them; screenshots hold big images, so copy them shallowly.
      const d: State = { ...s, days: [...s.days], cards: structuredClone(s.cards), shots: s.shots.map((x) => ({ ...x })) }
      fn(d)
      return d
    })
  }, [])

  const updateCard = useCallback(
    <C extends Card>(id: string, fn: (c: C) => void) =>
      update((d) => {
        const c = d.cards.find((x) => x.id === id)
        if (c) fn(c as C)
      }),
    [update],
  )

  return <Ctx.Provider value={{ state, update, updateCard, replace: setState, saveError }}>{children}</Ctx.Provider>
}

export function useStore(): Store {
  const s = useContext(Ctx)
  if (!s) throw new Error('useStore outside provider')
  return s
}
