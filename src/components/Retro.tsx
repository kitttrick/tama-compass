// Old-web decorations: a lights divider, a marquee, a sparkle trail, an
// under-construction banner and a last-updated stamp. All decorative bits
// are hidden from screen readers, and anything that moves stops when
// "Reduce motion" is on (the global rule in index.css, plus the trail's own
// check below).
import { useEffect } from 'react'
import styles from './Retro.module.css'

/** A pink and lilac string of lights chasing sideways, like the blinkie borders. */
export function Divider() {
  return <div className={styles.divider} aria-hidden="true" />
}

// Starts with words and ends with a star, so where the loop joins up there's
// exactly one star between messages.
const MARQUEE_MESSAGES = ['welcome to tama compass', 'now with neon planets!', 'find your dream tama', 'have you fed your tama today?']

function MarqueeText() {
  return (
    <span>
      {MARQUEE_MESSAGES.map((m) => (
        <span key={m}>
          {m} <span className={styles.star}>✦</span>{' '}
        </span>
      ))}
    </span>
  )
}

/** Scrolls right to left forever. Two copies, so the loop has no gap. Pauses on hover. */
export function Marquee() {
  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={styles.marqueeTrack}>
        <MarqueeText />
        <MarqueeText />
      </div>
    </div>
  )
}

export function UnderConstruction() {
  return (
    <p className={styles.construction}>
      UNDER CONSTRUCTION: cell input is new and untested, so double-check its results against your
      device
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
