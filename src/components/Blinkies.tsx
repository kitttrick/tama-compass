// A row of old-skool blinkies (150x20 badges), drawn in CSS rather than GIFs so
// they're original, crisp and tiny. Purely decorative, so screen readers skip
// them. Each swaps between two colour frames about once a second, well under
// the 3 flashes a second accessibility limit (WCAG 2.3.1), and they stay still
// when "Reduce motion" is on (the global rule in index.css).
import type { CSSProperties } from 'react'
import styles from './Blinkies.module.css'

interface Blinkie {
  text: string
  bg: string // frame 1 background
  ink: string // frame 1 text
  bg2: string // frame 2 background
  ink2: string // frame 2 text
  lights?: true // a border of Christmas lights chasing round the edge
}

const BLINKIES: Blinkie[] = [
  { text: '✦ MERRY TAMAS ✦', bg: 'var(--ink)', ink: '#fff', bg2: 'var(--ink)', ink2: '#ffe066', lights: true },
  { text: '✦ TAMA COMPASS ✦', bg: 'var(--land-ink)', ink: '#fff', bg2: 'var(--land-ink)', ink2: 'var(--secret)' },
  { text: 'I <3 KUROMAMETCHI', bg: 'var(--ink)', ink: '#f9b4cd', bg2: 'var(--ink)', ink2: 'var(--sky)' },
  { text: 'NEON PLANETS NOW!', bg: 'var(--cosmic-ink)', ink: 'var(--tamagotchi)', bg2: 'var(--tamagotchi)', ink2: 'var(--cosmic-ink)' },
  { text: 'NO CARE MISTAKES', bg: 'var(--water)', ink: 'var(--water-ink)', bg2: 'var(--water-ink)', ink2: 'var(--water)' },
  { text: 'BEST IN 800×600', bg: 'var(--forest)', ink: 'var(--forest-ink)', bg2: 'var(--forest)', ink2: 'var(--land-ink)' },
  { text: 'FAN-MADE W/ <3', bg: 'var(--secret)', ink: 'var(--secret-ink)', bg2: '#fff', ink2: 'var(--land-ink)' },
]

export function Blinkies() {
  return (
    <ul className={styles.wall} aria-hidden="true">
      {BLINKIES.map((b, i) => (
        <li key={b.text} className={b.lights ? styles.lights : styles.frame}>
          <span
            className={styles.fill}
            style={{
              '--blink-bg': b.bg, '--blink-ink': b.ink, '--blink-bg2': b.bg2, '--blink-ink2': b.ink2,
              animationDelay: `${-i * 0.37}s`, // out of step, so they don't all blink together
            } as CSSProperties}
          >
            {b.text}
          </span>
        </li>
      ))}
    </ul>
  )
}
