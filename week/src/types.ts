export type Color = 'orange' | 'sun' | 'lemon' | 'lilac' | 'peach' | 'mint' | 'sky' | 'paper'

export const COLORS: Color[] = ['orange', 'sun', 'lemon', 'lilac', 'peach', 'mint', 'sky', 'paper']

/** A checklist line: "Math · Lesson 14 ........ Big kid". */
export interface Item {
  id: string
  text: string
  detail: string
  tag: string
  done: boolean
}

/** A line in a day plan: "Mon  [pic]  REEL / Sorting my screenshots". */
export interface Row {
  id: string
  day: number // 0 = Monday … 6 = Sunday
  kind: string
  title: string
  /** An emoji, "shot:<id>" for a saved screenshot, or "" for an open slot. */
  pic: string
}

interface Base {
  id: string
  col: number // 0–3
  color: Color
  title: string
}

export type FocusCard = Base & { type: 'focus'; text: string; note: string; done: boolean }
export type TallyCard = Base & { type: 'tally' }
export type ListCard = Base & { type: 'list'; items: Item[]; footer: string }
/** marks: 0 = nothing, 1 = planned, 2 = done, one per weekday. */
export type MovesCard = Base & { type: 'moves'; marks: number[]; items: Item[]; footer: string }
export type PlanCard = Base & { type: 'plan'; tag: string; rows: Row[]; footer: string }
export type KeptCard = Base & { type: 'kept' }

export type Card = FocusCard | TallyCard | ListCard | MovesCard | PlanCard | KeptCard
export type CardType = Card['type']

export type Bin = 'inbox' | 'keep' | 'recipe'

export interface Shot {
  id: string
  img: string // data URL
  caption: string
  bin: Bin
  added: number
}

export interface State {
  version: 1
  /** Monday (YYYY-MM-DD) of the week this board was last set up for. */
  weekOf: string
  /** One short label per weekday, Monday first. */
  days: string[]
  cards: Card[]
  shots: Shot[]
}
