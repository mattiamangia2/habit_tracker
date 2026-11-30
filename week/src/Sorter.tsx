import { useEffect, useState } from 'react'
import { useStore } from './store'
import { Modal } from './ui'
import type { Bin } from './types'

type Choice = Bin | 'go' | 'skip'

/** Go through the screenshot inbox one at a time: keep it, save it as a recipe, or let it go. */
export function Sorter({ onClose }: { onClose: () => void }) {
  const { state, update } = useStore()
  const [queue] = useState(() => state.shots.filter((s) => s.bin === 'inbox').map((s) => s.id))
  const [i, setI] = useState(0)
  const [tally, setTally] = useState({ recipe: 0, keep: 0, go: 0 })
  const [caption, setCaption] = useState('')

  const shot = state.shots.find((s) => s.id === queue[i])
  const finished = i >= queue.length

  useEffect(() => setCaption(shot?.caption ?? ''), [shot?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const choose = (c: Choice) => {
    if (!shot) return
    if (c === 'go') update((d) => void (d.shots = d.shots.filter((s) => s.id !== shot.id)))
    else if (c !== 'skip')
      update((d) => {
        const s = d.shots.find((x) => x.id === shot.id)
        if (s) Object.assign(s, { bin: c, caption: caption.trim() })
      })
    if (c === 'recipe' || c === 'keep' || c === 'go') setTally((t) => ({ ...t, [c]: t[c] + 1 }))
    setI((n) => n + 1)
  }

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return
      const map: Record<string, Choice> = { k: 'keep', r: 'recipe', l: 'go', Backspace: 'go', Delete: 'go', s: 'skip', ArrowRight: 'skip' }
      const c = map[e.key]
      if (c) {
        e.preventDefault()
        choose(c)
      }
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })

  const focus = state.cards.find((c) => c.type === 'focus')

  return (
    <Modal title={finished ? 'Done' : `Sorting ${i + 1} of ${queue.length}`} onClose={onClose} wide>
      {finished || !shot ? (
        <div className="sorted">
          <p className="sorted-big">Camera roll, sorted.</p>
          <p className="dim">
            {tally.recipe} recipe{tally.recipe === 1 ? '' : 's'} saved, {tally.keep} kept, {tally.go} let go.
          </p>
          <div className="form-foot">
            {focus && focus.type === 'focus' && !focus.done && (
              <button
                className="pill"
                onClick={() => {
                  update((d) => {
                    const f = d.cards.find((c) => c.id === focus.id)
                    if (f && f.type === 'focus') f.done = true
                  })
                  onClose()
                }}
              >
                Tick off tonight's one thing
              </button>
            )}
            <span className="grow" />
            <button className="pill dark" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      ) : (
        <div className="sorter">
          <div className="progress">
            <span style={{ width: `${(i / queue.length) * 100}%` }} />
          </div>
          <img className="sorter-img" src={shot.img} alt="" />
          <input className="sorter-caption" value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Caption (optional): Gift idea, Pie recipe…" aria-label="Caption" />
          <div className="sort-btns">
            <button className="sort recipe" onClick={() => choose('recipe')}>
              Recipe <kbd>R</kbd>
            </button>
            <button className="sort keep" onClick={() => choose('keep')}>
              Keep <kbd>K</kbd>
            </button>
            <button className="sort go" onClick={() => choose('go')}>
              Let go <kbd>L</kbd>
            </button>
          </div>
          <button className="link skip" onClick={() => choose('skip')}>
            Skip for now →
          </button>
        </div>
      )}
    </Modal>
  )
}
