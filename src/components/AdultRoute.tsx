// Reverse lookup: the steps that lead to one adult. A secret can come from
// several Youngs, so it gets one route per Young; they share a field.
import { fields } from '../data/shells.ts'
import type { Route } from '../engine/reachability.ts'
import { AdultCard } from './AdultCard.tsx'
import { careRule, dietLabel, orList, placeWord, youngOf } from './labels.ts'
import styles from './Results.module.css'

export function AdultRoute({ routes }: { routes: Route[] }) {
  const first = routes[0]
  const field = fields[first.field]
  const youngs = routes.map(youngOf)
  const lock = first.lockedUntilLevel

  return (
    <div className={`${styles.route} pixel`} data-field={first.field}>
      <ul className={styles.cards}>
        <AdultCard routes={routes} />
      </ul>
      <ol className={styles.steps}>
        <li>
          Raise the Baby {placeWord(field) === 'planet' ? 'on' : 'in the'} <strong>{field.name}</strong>.
          {lock && <span className={styles.tag}>🔒 unlocks at planet Lv.{lock}</span>}
        </li>
        <li>
          As a Kid, feed it mostly <strong>{orList(youngs.map((y) => dietLabel(field, y.diet)))}</strong>, so it
          becomes a <strong>{orList(youngs.map((y) => y.name))}</strong>.
        </li>
        <li>
          {first.outcome.kind === 'secret' ? (
            <>During the Young stage, connect to <strong>2 different shell colours</strong>. Care mistakes don't matter.</>
          ) : (
            <>From the Kid stage on, keep to <strong>{careRule(first.outcome.band)}</strong>.</>
          )}
        </li>
      </ol>
    </div>
  )
}
