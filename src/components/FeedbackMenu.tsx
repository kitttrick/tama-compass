// Floating "speed dial" in the bottom-right corner: a FEEDBACK button that
// opens two links above it. Hover opens it with a mouse (CSS), a tap or click
// toggles it for touch screens, and keyboard focus opens it too (CSS
// :focus-within). Escape or a tap anywhere else closes it.
import { useEffect, useRef, useState } from 'react'
import { FEEDBACK_FORM, GITHUB_REPO } from '../links.ts'
import { GitHubIcon } from './GitHubIcon.tsx'
import styles from './FeedbackMenu.module.css'

export function FeedbackMenu() {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  // While it's open from a tap, a tap anywhere else (or Escape) closes it.
  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={root} className={styles.dial} data-open={open || undefined}>
      <ul className={styles.menu} id="feedback-menu">
        <li>
          <a className={styles.item} href={FEEDBACK_FORM}>
            Feedback form
          </a>
        </li>
        <li>
          <a className={styles.item} href={GITHUB_REPO}>
            <GitHubIcon /> GitHub
          </a>
        </li>
      </ul>
      <button
        type="button"
        className={styles.main}
        aria-expanded={open}
        aria-controls="feedback-menu"
        onClick={() => setOpen(!open)}
      >
        ✦ Feedback
      </button>
    </div>
  )
}
