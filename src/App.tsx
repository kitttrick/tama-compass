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

const FEEDBACK_FORM =
  'https://docs.google.com/forms/d/e/1FAIpQLSeIq3GheL7fU0eR1EnGI4zjBwCvwORn8eV8Er-kZpDcbWxtmA/viewform'

// GitHub's logo, from GitHub's Octicons set (mark-github-16, MIT licence).
// Drawn in currentColor so it matches the link text.
const GitHubIcon = () => (
  <svg className={styles.icon} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path fill="currentColor" d="M6.766 11.328c-2.063-.25-3.516-1.734-3.516-3.656 0-.781.281-1.625.75-2.188-.203-.515-.172-1.609.063-2.062.625-.078 1.468.25 1.968.703.594-.187 1.219-.281 1.985-.281.765 0 1.39.094 1.953.265.484-.437 1.344-.765 1.969-.687.218.422.25 1.515.046 2.047.5.593.766 1.39.766 2.203 0 1.922-1.453 3.375-3.547 3.64.531.344.89 1.094.89 1.954v1.625c0 .468.391.734.86.547C13.781 14.359 16 11.53 16 8.03 16 3.61 12.406 0 7.984 0 3.563 0 0 3.61 0 8.031a7.88 7.88 0 0 0 5.172 7.422c.422.156.828-.125.828-.547v-1.25c-.219.094-.5.156-.75.156-1.031 0-1.64-.562-2.078-1.609-.172-.422-.36-.672-.719-.719-.187-.015-.25-.093-.25-.187 0-.188.313-.328.625-.328.453 0 .844.281 1.25.86.313.452.64.655 1.031.655s.641-.14 1-.5c.266-.265.47-.5.657-.656" />
  </svg>
)

export default function App() {
  const [screen, setScreen] = useState<Screen>('path-finder')

  return (
    <div id="top" className={styles.page}>
      <SparkleTrail />
      <a className={styles.feedbackButton} href={FEEDBACK_FORM}>
        ✦ Feedback
      </a>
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
          <a href="https://github.com/kitttrick/tama-compass">
            <GitHubIcon /> View on GitHub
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
