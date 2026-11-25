// One adult, with everything it takes to get it. Takes every route to that
// adult in one field: a secret can come from several Youngs, so it gets one
// card listing all of them rather than a card per Young.
import { fields } from '../data/shells.ts'
import type { Route } from '../engine/reachability.ts'
import { bandLabel, careShort, dietLabel, orList, youngOf } from './labels.ts'
import styles from './Results.module.css'

export function AdultCard({ routes }: { routes: Route[] }) {
  const [first] = routes
  const { outcome } = first
  const field = fields[first.field]
  const youngs = routes.map(youngOf)
  const isSecret = outcome.kind === 'secret'
  const predatorOrPrey = outcome.kind === 'care' ? youngs[0].adults[outcome.band].predatorOrPrey : undefined
  const diets = orList(youngs.map((y) => dietLabel(field, y.diet)))

  return (
    <li className={styles.card} data-secret={isSecret || undefined}>
      {/* On-device sprites from the Tamagotchi Wiki, self-hosted (never hotlinked). */}
      <div className={styles.sprite} data-field={first.field}>
        <img src={`/tamas/${first.adultId}.webp`} alt="" />
      </div>
      <span className={styles.name}>{first.adultName}</span>
      <div className={styles.badges}>
        <span className={styles.band}>{isSecret ? '✨ Secret' : bandLabel(outcome.band)}</span>
        {predatorOrPrey && <span className={styles.badge}>{predatorOrPrey}</span>}
      </div>
      <ul className={styles.attributes}>
        <li>{orList(youngs.map((y) => y.name))}</li>
        <li>{diets.charAt(0).toUpperCase() + diets.slice(1)} diet</li>
        <li>{isSecret ? 'Connect to 2 different shell colours as a Young' : careShort(outcome.band)}</li>
      </ul>
    </li>
  )
}
