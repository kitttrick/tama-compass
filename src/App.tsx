import { useState } from 'react'
import { BottomBlinkies, TopBlinkies } from './components/Blinkies.tsx'
import { CellInput } from './components/CellInput.tsx'
import { FeedbackMenu } from './components/FeedbackMenu.tsx'
import { GitHubIcon } from './components/GitHubIcon.tsx'
import { Divider, LastUpdated, Marquee, SparkleTrail } from './components/Retro.tsx'
import { PathFinder } from './components/PathFinder.tsx'
import styles from './App.module.css'
import { FEEDBACK_FORM, GITHUB_REPO } from './links.ts'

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
      <FeedbackMenu />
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


      <main>{screen === 'path-finder' ? <PathFinder /> : <CellInput />}</main>


      <Divider />

      <footer className={styles.footer}>
        <BottomBlinkies />
        <p>
          Spotted a bug or got an idea?{' '}
          <a href={FEEDBACK_FORM}>
            Send feedback
          </a>
          {' · '}
          <a href={GITHUB_REPO}>
            <GitHubIcon className={styles.icon} /> View on GitHub
          </a>
        </p>
        <div className={styles.legal}>
          <p>Fan-made and non-commercial. Not affiliated with or endorsed by Bandai.</p>
          <p>
            Tamagotchi and all characters are © Bandai. Evolution data and sprites from the{' '}
            <a href="https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise">Tamagotchi Wiki</a>.
          </p>
        </div>
        <LastUpdated />
      </footer>
    </div>
  )
}
