import { useState } from 'react'
import { useStore } from './store'
import { CardView } from './cards'
import { Sorter } from './Sorter'
import { Settings, resetWeek } from './Settings'
import { Editable, Modal } from './ui'
import { DAY_SHORT, iso, mondayOf, weekDates, weekdayIndex } from './dates'
import { newCard } from './sample'
import type { CardType } from './types'

const ADDABLE: { type: CardType; name: string; hint: string }[] = [
  { type: 'list', name: 'Checklist', hint: 'The business, Needs a reply, School…' },
  { type: 'plan', name: 'Day plan', hint: 'Dinners, content, workouts by day' },
  { type: 'moves', name: 'Movement', hint: 'Seven circles and a few sessions' },
  { type: 'focus', name: 'One thing', hint: 'The big coloured card' },
  { type: 'tally', name: 'Tally', hint: '“20 held here, 0 in your head.”' },
  { type: 'kept', name: 'Screenshots', hint: 'Add, sort, keep' },
]

export default function App() {
  const { state, update, saveError } = useStore()
  const [sorting, setSorting] = useState(false)
  const [settings, setSettings] = useState(false)
  const [adding, setAdding] = useState(false)
  const [col, setCol] = useState(0)

  const dates = weekDates()
  const today = weekdayIndex()
  const thisWeek = iso(mondayOf())
  const stale = state.weekOf !== thisWeek

  return (
    <div className="page">
      <header className="top">
        <h1>
          Your week at a glance. <em>it's handled.</em>
        </h1>
        <a className="app-switch" href="../" title="Switch to Dayloop habits">
          ✓ <span>Habits</span>
        </a>
        <button className="gear" onClick={() => setSettings(true)} aria-label="Settings">
          ⚙
        </button>
      </header>

      <nav className="strip" aria-label="This week">
        {dates.map((d, i) => (
          <div key={i} className={`chip ${i === today ? 'today' : i < today ? 'past' : ''} k${i}`}>
            <span className="chip-date">
              {DAY_SHORT[i]} {d.getDate()}
            </span>
            <Editable
              className="chip-label"
              value={state.days[i]}
              placeholder="+"
              label={`Label for ${DAY_SHORT[i]}`}
              onChange={(v) => update((s) => void (s.days[i] = v))}
            />
          </div>
        ))}
      </nav>

      {stale && (
        <div className="banner">
          <span>It's a new week. Start fresh? Open to-dos carry over.</span>
          <button className="pill dark" onClick={() => update((d) => resetWeek(d, true))}>
            Start new week
          </button>
          <button className="link" onClick={() => update((d) => void (d.weekOf = thisWeek))}>
            Keep as is
          </button>
        </div>
      )}
      {saveError && (
        <div className="banner warn">Browser storage is full, so recent changes are not being saved. Remove some screenshots, then export a backup.</div>
      )}

      <main className="board">
        {[0, 1, 2, 3].map((c) => (
          <div className="col" key={c}>
            {state.cards
              .filter((card) => card.col === c)
              .map((card) => (
                <CardView key={card.id} card={card} onSort={() => setSorting(true)} />
              ))}
          </div>
        ))}
      </main>

      <footer className="foot">
        <button className="pill" onClick={() => setAdding(true)}>
          + Add a card
        </button>
        <span className="dim small">Click any text to edit it. ⋯ on a card changes its colour or moves it.</span>
      </footer>

      {sorting && <Sorter onClose={() => setSorting(false)} />}
      {settings && <Settings onClose={() => setSettings(false)} />}
      {adding && (
        <Modal title="Add a card" onClose={() => setAdding(false)}>
          <div className="form">
            <label>
              Column
              <div className="seg">
                {[0, 1, 2, 3].map((i) => (
                  <button key={i} type="button" className={col === i ? 'on' : ''} onClick={() => setCol(i)}>
                    {i + 1}
                  </button>
                ))}
              </div>
            </label>
            <div className="add-grid">
              {ADDABLE.map((a) => (
                <button
                  key={a.type}
                  className="add-opt"
                  onClick={() => {
                    update((d) => void d.cards.push(newCard(a.type, col)))
                    setAdding(false)
                  }}
                >
                  <strong>{a.name}</strong>
                  <span className="dim">{a.hint}</span>
                </button>
              ))}
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
