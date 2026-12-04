// Old-web decorations: dividers, a marquee, a sparkle trail, a visit counter,
// an under-construction banner and a last-updated stamp. All decorative bits
// are hidden from screen readers, and anything that moves stops when
// "Reduce motion" is on (the global rule in index.css, plus the trail's own
// check below).
import { useEffect } from 'react'
import styles from './Retro.module.css'

type DividerKind = 'rainbow' | 'sparkle' | 'zigzag' | 'ascii' | 'lights'

const DIVIDER_TEXT: Partial<Record<DividerKind, string>> = {
  sparkle: '✦ · ✦ · ✦ · ✦ · ✦ · ✦ · ✦',
  ascii: '*~'.repeat(80) + '*',
}

export function Divider({ kind }: { kind: DividerKind }) {
  return (
    <div className={`${styles.divider} ${styles[kind]}`} aria-hidden="true">
      {DIVIDER_TEXT[kind]}
    </div>
  )
}

const MARQUEE_TEXT =
  '✦ welcome to tama compass ✦ now with neon planets! ✦ find your dream tama ✦ no care mistakes allowed ✦ '

/** Scrolls right to left forever. Two copies, so the loop has no gap. Pauses on hover. */
export function Marquee() {
  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={styles.marqueeTrack}>
        <span>{MARQUEE_TEXT}</span>
        <span>{MARQUEE_TEXT}</span>
      </div>
    </div>
  )
}

export function UnderConstruction() {
  return (
    <p className={styles.construction}>
      <span aria-hidden="true">🚧 </span>UNDER CONSTRUCTION: the Tama Cell preview is coming soon
      <span aria-hidden="true"> 🚧</span>
    </p>
  )
}

const VISITS_KEY = 'tama-compass-visits'

// Counted once, when this file first loads (once per page load). This app has
// no server rendering, so reading localStorage here is safe.
function countVisit(): number | null {
  try {
    const visits = (Number(localStorage.getItem(VISITS_KEY)) || 0) + 1
    localStorage.setItem(VISITS_KEY, String(visits))
    return visits
  } catch {
    return null // private browsing or storage turned off: just don't show a count
  }
}
const visits = countVisit()

/** Counts this browser's own visits, kept in localStorage. Needs no server. */
export function VisitCounter() {
  if (visits === null) return null
  return (
    <p className={styles.counter}>
      You have visited{' '}
      <span className={styles.digits}>
        {String(visits).padStart(6, '0').split('').map((digit, i) => (
          <span key={i}>{digit}</span>
        ))}
      </span>{' '}
      {visits === 1 ? 'time' : 'times'}
    </p>
  )
}

const LAST_UPDATED = new Date(__BUILD_DATE__).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

export function LastUpdated() {
  return <p className={styles.updated}>Last updated: {LAST_UPDATED}</p>
}

const SPARKLE_COLOURS = ['#ff7ad9', '#ffe066', '#5ef2e0', '#d9c8fb', '#f9b4cd']

/** Little ✦ sparkles that fall from the mouse pointer. Mouse/trackpad only. */
export function SparkleTrail() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!matchMedia('(pointer: fine)').matches) return // not on touch screens
    let last = 0
    function onMove(e: PointerEvent) {
      if (e.timeStamp - last < 50) return // at most 20 sparkles a second
      last = e.timeStamp
      const s = document.createElement('span')
      s.className = styles.trail
      s.textContent = '✦'
      s.setAttribute('aria-hidden', 'true')
      s.style.left = `${e.clientX}px`
      s.style.top = `${e.clientY}px`
      s.style.color = SPARKLE_COLOURS[Math.floor(Math.random() * SPARKLE_COLOURS.length)]
      setTimeout(() => s.remove(), 700) // a timer, not animationend, so none are left behind if animations are off
      document.body.append(s)
    }
    addEventListener('pointermove', onMove)
    return () => removeEventListener('pointermove', onMove)
  }, [])
  return null
}
