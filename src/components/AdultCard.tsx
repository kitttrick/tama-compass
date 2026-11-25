import type { Route } from '../engine/reachability.ts'
import { bandLabel, youngOf } from './labels.ts'
import styles from './Results.module.css'

export function AdultCard({ route }: { route: Route }) {
  const { outcome } = route
  const predatorOrPrey = outcome.kind === 'care' ? youngOf(route).adults[outcome.band].predatorOrPrey : undefined

  return (
    <li className={styles.card} data-secret={outcome.kind === 'secret' || undefined}>
      {/* On-device sprites from the Tamagotchi Wiki, self-hosted (never hotlinked). */}
      <div className={styles.sprite} data-field={route.field}>
        <img src={`/tamas/${route.adultId}.webp`} alt="" />
      </div>
      <span className={styles.name}>{route.adultName}</span>
      <span className={styles.band}>{outcome.kind === 'secret' ? '✨ Secret' : bandLabel(outcome.band)}</span>
      {predatorOrPrey && <span className={styles.badge}>{predatorOrPrey}</span>}
    </li>
  )
}
