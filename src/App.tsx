import { PathFinder } from './components/PathFinder.tsx'
import styles from './App.module.css'

export default function App() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>✦ Tama Evolution ✦</h1>
        <p>A path finder for Tamagotchi Paradise. Pick your shell and stage to see who your Tama can still become.</p>
      </header>

      <main>
        <PathFinder />
      </main>

      <footer className={styles.footer}>
        <p>Fan-made and non-commercial. Not affiliated with or endorsed by Bandai.</p>
        <p>
          Tamagotchi and all characters are © Bandai. Evolution data from the{' '}
          <a href="https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise">Tamagotchi Wiki</a>.
        </p>
      </footer>
    </div>
  )
}
