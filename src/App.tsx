import { useState } from 'react'
import { BottomBlinkies, TitleBlinkies, TopBlinkies } from './components/Blinkies.tsx'
import { CellInput } from './components/CellInput.tsx'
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
    <div className={styles.page}>
      <header className={styles.header}>
        <TopBlinkies />
        <h1>✦ Tama Compass ✦</h1>
        <TitleBlinkies />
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

      <main>{screen === 'path-finder' ? <PathFinder /> : <CellInput />}</main>

      <footer className={styles.footer}>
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
