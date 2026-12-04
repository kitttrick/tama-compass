import { useState } from 'react'
import { BottomBlinkies, TopBlinkies } from './components/Blinkies.tsx'
import { CellInput } from './components/CellInput.tsx'
import { Divider, LastUpdated, Marquee, SparkleTrail } from './components/Retro.tsx'
import { PathFinder } from './components/PathFinder.tsx'
import styles from './App.module.css'

const SCREENS = {
  'path-finder': { label: 'Path finder', intro: 'Pick your shell and stage to see who your Tama can still become.' },
  'cell-input': { label: 'Cell input', intro: 'Copy what your Tama Cell shows to see where your Tama is heading.' },
} as const
type Screen = keyof typeof SCREENS

export default function App() {
  const [screen, setScreen] = useState<Screen>('path-finder')

  return (
    <div id="top" className={styles.page}>
      <SparkleTrail />
      <Marquee />
      <header className={styles.header}>
        <TopBlinkies />
        <h1>✦ Tama Compass ✦</h1>
        <p>A Tamagotchi Paradise companion. {SCREENS[screen].intro}</p>
        <nav className={styles.tabs} aria-label="Screens">
          {(Object.keys(SCREENS) as Screen[]).map((id) => (
            <button
              key={id}
              type="button"
              className={styles.tab}
              aria-current={screen === id ? 'page' : undefined}
              onClick={() => setScreen(id)}
            >
              {SCREENS[id].label}
            </button>
          ))}
        </nav>
      </header>

      {/* Katy's three favourite dividers, stacked to compare (2026-12-04). */}
      <Divider kind="ascii" />
      <Divider kind="rainbow" />
      <Divider kind="lights" />

      <main>{screen === 'path-finder' ? <PathFinder /> : <CellInput />}</main>

      <Divider kind="sparkle" />

      <footer className={styles.footer}>
        <Divider kind="zigzag" />
        <LastUpdated />
        <BottomBlinkies />
        <p>Fan-made and non-commercial. Not affiliated with or endorsed by Bandai.</p>
        <p>
          Tamagotchi and all characters are © Bandai. Evolution data and sprites from the{' '}
          <a href="https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise">Tamagotchi Wiki</a>.
        </p>
      </footer>
    </div>
  )
}
