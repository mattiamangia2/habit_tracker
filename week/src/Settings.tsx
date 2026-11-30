import { useRef, useState } from 'react'
import { isValidState, useStore } from './store'
import { Modal } from './ui'
import { emptyState, sampleState, blankDays } from './sample'
import { iso, mondayOf } from './dates'
import type { State } from './types'

/** Untick everything for a new week; optionally clear the day plans and day labels too. */
export function resetWeek(d: State, clearPlans: boolean) {
  d.weekOf = iso(mondayOf())
  if (clearPlans) d.days = blankDays()
  for (const c of d.cards) {
    if (c.type === 'focus') c.done = false
    if (c.type === 'list') c.items = c.items.filter((i) => !i.done)
    if (c.type === 'moves') {
      c.marks = c.marks.map(() => 0)
      c.items = c.items.map((i) => ({ ...i, done: false }))
    }
    if (c.type === 'plan' && clearPlans) c.rows = []
  }
}

export function Settings({ onClose }: { onClose: () => void }) {
  const { state, update, replace } = useStore()
  const [clearPlans, setClearPlans] = useState(true)
  const [msg, setMsg] = useState('')
  const file = useRef<HTMLInputElement>(null)

  const exportData = () => {
    const blob = new Blob([JSON.stringify(state)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `week-at-a-glance-${iso(new Date())}.json`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const importData = async (f: File) => {
    try {
      const data = JSON.parse(await f.text())
      if (!isValidState(data)) throw new Error('bad')
      replace(data)
      setMsg('Imported.')
    } catch {
      setMsg('That file is not a backup from this app.')
    }
  }

  return (
    <Modal title="Settings" onClose={onClose}>
      <div className="settings">
        <section>
          <h4>New week</h4>
          <p className="dim">Removes finished to-dos, unticks movement and tonight's one thing. Open to-dos carry over.</p>
          <label className="check">
            <input type="checkbox" checked={clearPlans} onChange={(e) => setClearPlans(e.target.checked)} /> Also clear day plans (dinners, content) and day labels
          </label>
          <button
            className="pill dark"
            onClick={() => {
              update((d) => resetWeek(d, clearPlans))
              onClose()
            }}
          >
            Start a new week
          </button>
        </section>
        <section>
          <h4>Backup</h4>
          <p className="dim">
            Everything lives in this browser only. Your phone and computer each keep their own copy, so use a backup to move it across.
          </p>
          <div className="row-btns">
            <button className="pill" onClick={exportData}>
              Export backup
            </button>
            <button className="pill" onClick={() => file.current?.click()}>
              Import backup
            </button>
            <input ref={file} type="file" accept="application/json,.json" hidden onChange={(e) => e.target.files?.[0] && importData(e.target.files[0])} />
          </div>
          {msg && <p className="msg">{msg}</p>}
        </section>
        <section>
          <h4>Start over</h4>
          <div className="row-btns">
            <button
              className="pill"
              onClick={() => {
                if (confirm('Clear everything and start with an empty board?')) {
                  replace(emptyState())
                  onClose()
                }
              }}
            >
              Clear sample, start fresh
            </button>
            <button
              className="link"
              onClick={() => {
                if (confirm('Replace your board with the sample week?')) {
                  replace(sampleState())
                  onClose()
                }
              }}
            >
              Load the sample week
            </button>
          </div>
        </section>
      </div>
    </Modal>
  )
}
