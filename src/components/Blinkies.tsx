// Old-skool blinkies (150x20 badges), drawn in CSS rather than GIFs so they're
// original, crisp and tiny. Each has a border of lights chasing clockwise and
// a fill that swaps between two colour frames. Purely decorative, so screen
// readers skip them. Nothing changes faster than 3 times a second (WCAG
// 2.3.1), and they stay still when "Reduce motion" is on (index.css).
import type { CSSProperties } from 'react'
import styles from './Blinkies.module.css'

interface Blinkie {
  text: string
  bg: string // fill, frame 1
  ink: string // text, frame 1
  bg2: string // fill, frame 2
  ink2: string // text, frame 2
  bulb: string // border light colour (ignored for the Christmas one)
  gap: string // border colour between the lights, picked to complement the fill
  xmas?: true // multicoloured Christmas bulbs instead of one colour
  wide?: true // sized to its text instead of the classic 150px
}

const TOP_BLINKIES: Blinkie[] = [
  {
    text: '✦ MERRY TAMAS ✦', bg: 'var(--ink)', ink: '#fff', bg2: 'var(--ink)', ink2: '#ffe066',
    bulb: '', gap: '#2b6f4c', xmas: true,
  },
  {
    text: '✦ TAMA COMPASS ✦', bg: 'var(--land-ink)', ink: '#fff', bg2: 'var(--land-ink)', ink2: 'var(--secret)',
    bulb: '#a8f0c8', gap: '#2b6f4c',
  },
  {
    text: 'I <3 KUROMAMETCHI', bg: 'var(--ink)', ink: '#f9b4cd', bg2: 'var(--ink)', ink2: 'var(--sky)',
    bulb: '#f9b4cd', gap: '#b2456f',
  },
  {
    text: 'NEON PLANETS NOW!', bg: 'var(--cosmic-ink)', ink: 'var(--tamagotchi)', bg2: 'var(--tamagotchi)', ink2: 'var(--cosmic-ink)',
    bulb: '#d4ef5a', gap: '#5f6a12',
  },
  {
    text: 'NO CARE MISTAKES', bg: 'var(--water)', ink: 'var(--water-ink)', bg2: 'var(--water-ink)', ink2: 'var(--water)',
    bulb: '#ffb26b', gap: '#a04d12',
  },
  {
    text: 'FEED ME SNACKS!', bg: 'var(--forest)', ink: 'var(--forest-ink)', bg2: 'var(--forest)', ink2: 'var(--land-ink)',
    bulb: '#ffb3c8', gap: '#b2456f',
  },
]

const BOTTOM_BLINKIES: Blinkie[] = [
  {
    text: 'FAN-MADE WITH <3', bg: 'var(--secret)', ink: 'var(--secret-ink)', bg2: '#fff', ink2: 'var(--land-ink)',
    bulb: '#c8b4f5', gap: '#6a4bb0', wide: true,
  },
]

export const TopBlinkies = () => <Blinkies items={TOP_BLINKIES} />
export const BottomBlinkies = () => <Blinkies items={BOTTOM_BLINKIES} />

function Blinkies({ items }: { items: Blinkie[] }) {
  return (
    <ul className={styles.wall} aria-hidden="true">
      {items.map((b, i) => (
        <li
          key={b.text}
          className={[styles.lights, b.xmas && styles.xmas, b.wide && styles.wide].filter(Boolean).join(' ')}
          style={{ '--bulb': b.bulb, '--gap': b.gap } as CSSProperties}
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
