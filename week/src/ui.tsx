import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useStore } from './store'

/** Text that turns into an input when clicked. Enter or blur saves, Escape cancels. */
export function Editable({
  value,
  onChange,
  placeholder = 'Add…',
  className = '',
  label,
}: {
  value: string
  onChange: (v: string) => void
  placeholder?: string
  className?: string
  label?: string
}) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value)
  const cancelled = useRef(false)

  const start = () => {
    cancelled.current = false
    setDraft(value)
    setEditing(true)
  }
  const commit = () => {
    if (!cancelled.current && draft.trim() !== value) onChange(draft.trim())
    setEditing(false)
  }

  if (editing)
    return (
      <input
        autoFocus
        className={`edit-input ${className}`}
        value={draft}
        aria-label={label ?? placeholder}
        placeholder={placeholder}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') e.currentTarget.blur()
          if (e.key === 'Escape') {
            cancelled.current = true
            e.currentTarget.blur()
          }
        }}
      />
    )
  return (
    <span
      role="button"
      tabIndex={0}
      title="Click to edit"
      className={`editable ${className} ${value ? '' : 'placeholder'}`}
      onClick={start}
      onKeyDown={(e) => {
        if (e.key === 'Enter') start()
      }}
    >
      {value || placeholder}
    </span>
  )
}

/** An input that adds a line on Enter and then clears itself. */
export function AddLine({ placeholder, onAdd }: { placeholder: string; onAdd: (text: string) => void }) {
  const [v, setV] = useState('')
  return (
    <form
      className="add-line"
      onSubmit={(e) => {
        e.preventDefault()
        if (v.trim()) onAdd(v.trim())
        setV('')
      }}
    >
      <span className="plus" aria-hidden>
        +
      </span>
      <input value={v} onChange={(e) => setV(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
    </form>
  )
}

/** Thumbnail for a plan row: an emoji, a saved screenshot, or an empty "+" slot. */
export function Pic({ pic, size = 44 }: { pic: string; size?: number }) {
  const { state } = useStore()
  const style = { width: size, height: size }
  if (pic.startsWith('shot:')) {
    const s = state.shots.find((x) => 'shot:' + x.id === pic)
    if (s) return <img className="pic" style={style} src={s.img} alt="" />
  } else if (pic) {
    return (
      <span className="pic emoji" style={{ ...style, fontSize: size * 0.5 }}>
        {pic}
      </span>
    )
  }
  return (
    <span className="pic open" style={style}>
      +
    </span>
  )
}

export function Modal({ title, onClose, children, wide }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal ${wide ? 'wide' : ''}`} role="dialog" aria-label={title}>
        <div className="modal-head">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
