// Old-skool blinkies (150x20 badges), drawn in CSS rather than GIFs so they're
// original, crisp and tiny. Each has a border of lights chasing clockwise and
// a fill that swaps between two colour frames. Purely decorative, so screen
// readers skip them. Nothing changes faster than 3 times a second (WCAG
// 2.3.1), and they stay still when "Reduce motion" is on (index.css).
import type { CSSProperties } from 'react'
import styles from './Blinkies.module.css'

interface Blinkie {
  text: string
  bg: string // fill, frame 1 (also the colour between the border lights)
  ink: string // text, frame 1
  bg2: string // fill, frame 2
  ink2: string // text, frame 2
  bulb: string // border light colour (ignored for the Christmas one)
  xmas?: true // red and green Christmas bulbs instead of one colour
  wide?: true // sized to its text instead of the classic 150px
}

const LILAC = '#d9c8fb'

const TOP_BLINKIES: Blinkie[] = [
  { text: '✦ MERRY XMAS ✦', bg: 'var(--ink)', ink: '#fff', bg2: 'var(--ink)', ink2: '#ffe066', bulb: '', xmas: true },
  { text: 'I <3 KUROMAMETCHI', bg: 'var(--ink)', ink: '#f9b4cd', bg2: 'var(--ink)', ink2: 'var(--sky)', bulb: '#f9b4cd' },
  // Tamagotchi first came out in 1996. Very 90s colours: purple, teal, hot pink.
  { text: 'TAMAS SINCE 1996', bg: '#3a2a6e', ink: '#5ef2e0', bg2: '#3a2a6e', ink2: '#ff7ad9', bulb: '#5ef2e0' },
]

// Sits just under the page title.
const TITLE_BLINKIES: Blinkie[] = [
  { text: '✦ TAMA COMPASS ✦', bg: 'var(--land-ink)', ink: LILAC, bg2: 'var(--land-ink)', ink2: '#fff', bulb: LILAC },
]

const BOTTOM_BLINKIES: Blinkie[] = [
  {
    text: 'FAN-MADE WITH <3', bg: 'var(--secret)', ink: 'var(--secret-ink)', bg2: '#fff', ink2: 'var(--land-ink)',
    bulb: '#c8b4f5', wide: true,
  },
]

export const TopBlinkies = () => <Blinkies items={TOP_BLINKIES} />
export const TitleBlinkies = () => <Blinkies items={TITLE_BLINKIES} />
export const BottomBlinkies = () => <Blinkies items={BOTTOM_BLINKIES} />

function Blinkies({ items }: { items: Blinkie[] }) {
  return (
    <ul className={styles.wall} aria-hidden="true">
      {items.map((b, i) => (
        <li
          key={b.text}
          className={[styles.lights, b.xmas && styles.xmas, b.wide && styles.wide].filter(Boolean).join(' ')}
          style={{ '--bulb': b.bulb, '--gap': b.bg } as CSSProperties}
        >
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
