// Forward results: every reachable adult, grouped by field, then by Young.
import { fields } from '../data/shells.ts'
import type { Route } from '../engine/reachability.ts'
import { AdultCard } from './AdultCard.tsx'
import { dietLabel, groupBy, routeTags, youngOf } from './labels.ts'
import styles from './Results.module.css'

export function RouteList({ routes }: { routes: Route[] }) {
  return (
    <div className={styles.groups}>
      {[...groupBy(routes, (r) => r.field)].map(([fieldId, fieldRoutes]) => {
        const field = fields[fieldId]
        // Every route in a field shares the same lock / switch tags.
        const tags = routeTags(fieldRoutes[0])
        return (
          <section key={fieldId} className={`${styles.field} pixel`} data-field={fieldId}>
            <header className={styles.fieldHeader}>
              <h3>{field.name}</h3>
              {tags.map((tag) => (
                <span key={tag} className={styles.tag}>{tag}</span>
              ))}
            </header>
            {[...groupBy(fieldRoutes, (r) => r.young)].map(([youngId, youngRoutes]) => {
              const young = youngOf(youngRoutes[0])
              return (
                <div key={youngId} className={styles.young}>
                  <h4>
                    {young.name} <small>· eats mostly {dietLabel(field, young.diet)}</small>
                  </h4>
                  <ul className={styles.cards}>
                    {youngRoutes.map((route) => (
                      <AdultCard key={route.adultId} route={route} />
                    ))}
                  </ul>
                </div>
              )
            })}
          </section>
        )
      })}
    </div>
  )
}
