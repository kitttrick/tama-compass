// Forward results: every reachable adult, one card each, grouped by field.
import { fields } from '../data/shells.ts'
import type { Route } from '../engine/reachability.ts'
import { AdultCard } from './AdultCard.tsx'
import { Fragment } from 'react'
import { Divider } from './Retro.tsx'
import { groupBy, routeTags } from './labels.ts'
import styles from './Results.module.css'

export function RouteList({ routes }: { routes: Route[] }) {
  return (
    <div className={styles.groups}>
      {[...groupBy(routes, (r) => r.field)].map(([fieldId, fieldRoutes], i) => {
        // Every route in a field shares the same lock / switch tags.
        const tags = routeTags(fieldRoutes[0])
        return (
          <Fragment key={fieldId}>
          {i > 0 && <Divider kind="ascii" />}
          <section className={`${styles.field} pixel`} data-field={fieldId}>
            <header className={styles.fieldHeader}>
              <h3>{fields[fieldId].name}</h3>
              {tags.map((tag) => (
                <span key={tag} className={styles.tag}>{tag}</span>
              ))}
            </header>
            <ul className={styles.cards}>
              {[...groupBy(fieldRoutes, (r) => r.adultId)]
                // Secrets go last in each field (sort is stable, so the rest keep their order).
                .sort(([, a], [, b]) => Number(a[0].outcome.kind === 'secret') - Number(b[0].outcome.kind === 'secret'))
                .map(([adultId, adultRoutes]) => (
                <AdultCard key={adultId} routes={adultRoutes} />
              ))}
            </ul>
            {/* A plain link to the page's #top anchor: no JavaScript needed. */}
            <a className={styles.toTop} href="#top">^ back to top ^</a>
          </section>
          </Fragment>
        )
      })}
    </div>
  )
}
