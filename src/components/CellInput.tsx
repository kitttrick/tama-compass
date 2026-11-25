// Cell input: type in what the Tama Cell shows, and see what it's on track
// for and what's still reachable. Flow designed by Katy 2026-11-23 (see
// CLAUDE.md "Cell input flow").
import { useState } from 'react'
import type { FieldId, FoodTypeId, ShellId } from '../data/types.ts'
import { fields, shells } from '../data/shells.ts'
import { accessibleFields, dominantYoung, findReachable, type Generation, type TamaState } from '../engine/reachability.ts'
import { AdultCard } from './AdultCard.tsx'
import { ChoiceGroup, type Choice } from './ChoiceGroup.tsx'
import { RouteList } from './RouteList.tsx'
import { groupBy } from './labels.ts'
import finder from './PathFinder.module.css'
import results from './Results.module.css'
import styles from './CellInput.module.css'

const MAX_FOOD_ICONS = 4 // the cell keeps the newest 4; the oldest drops off

// Emoji stand-ins until the wiki's cell icons are downloaded.
const FIELD_ICON: Record<FieldId, string> = { water: '🫧', land: '🍃', sky: '☁️' }
const ICON_PLURAL = { bubble: 'bubbles', leaf: 'leaves', cloud: 'clouds' } as const

const shellChoices: Choice<ShellId>[] = Object.values(shells).map((s) => ({
  value: s.id,
  label: s.name,
  tint: s.startingField,
}))

const generationChoices: Choice<`${Generation}`>[] = [
  { value: '1', label: '1st Tama' },
  { value: '2', label: '2nd Tama' },
  { value: '3', label: '3rd or later' },
]

const yesNo: Choice<'no' | 'yes'>[] = [
  { value: 'no', label: 'No, still a Kid' },
  { value: 'yes', label: 'Yes, it’s a Young' },
]

interface CounterProps {
  id: string
  label: string
  value: number
  max: number
  onChange: (value: number) => void
}

function Counter({ id, label, value, max, onChange }: CounterProps) {
  return (
    <div className={styles.counter}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        className={styles.number}
        type="number"
        inputMode="numeric"
        min={0}
        max={max}
        value={value}
        // Clamp, so typing "12" or "-1" can't push the state out of range.
        onChange={(e) => onChange(Math.min(max, Math.max(0, Math.trunc(Number(e.target.value) || 0))))}
      />
    </div>
  )
}

export function CellInput() {
  const [shellId, setShellId] = useState<ShellId>('blue-water')
  const [generation, setGeneration] = useState<Generation>(1)
  const [fieldIcons, setFieldIcons] = useState<Partial<Record<FieldId, number>>>({})
  const [food, setFood] = useState<Partial<Record<FoodTypeId, number>>>({})
  const [mistakes, setMistakes] = useState(0)
  const [rice, setRice] = useState(0)
  const [suns, setSuns] = useState(0)
  const [isYoung, setIsYoung] = useState(false)
  const [tieField, setTieField] = useState<FieldId | undefined>()

  const available = accessibleFields(shellId, generation).map((a) => a.field)
  const totalFood = Object.values(food).reduce((sum, n) => sum + (n ?? 0), 0)

  // Only count icons for fields this generation can actually use.
  const counts = available.map((f) => ({ field: f.id, count: fieldIcons[f.id] ?? 0 }))
  const totalFieldIcons = counts.reduce((sum, c) => sum + c.count, 0)
  const top = Math.max(...counts.map((c) => c.count))
  const leaders = counts.filter((c) => c.count === top).map((c) => c.field)

  // Fewer than 4 field icons: still a Baby. Otherwise it's in the field with the most.
  const isBaby = totalFieldIcons < 4
  const isTie = !isBaby && leaders.length > 1
  const fieldId = isTie ? (tieField && leaders.includes(tieField) ? tieField : undefined) : leaders[0]

  let state: TamaState | undefined
  if (isBaby) {
    // Care mistakes only count from the Kid stage on.
    state = { shell: shellId, stage: 'baby', generation }
  } else if (fieldId) {
    const field = fields[fieldId]
    const base = { shell: shellId, generation, field: fieldId, careMistakes: mistakes, foodIcons: food, hungerFills: rice, happyFills: suns }
    state = isYoung
      ? { ...base, stage: 'young', young: dominantYoung(field, food).id }
      : { ...base, stage: 'kid' }
  }
  const result = state && findReachable(state)
  const adultCount = result ? new Set(result.routes.map((r) => r.adultId)).size : 0

  function chooseShell(id: ShellId) {
    setShellId(id)
    setFieldIcons({})
  }

  return (
    <div className={finder.finder}>
      <form className={`${finder.controls} pixel`} onSubmit={(e) => e.preventDefault()}>
        <ChoiceGroup legend="1. Which shell?" name="cell-shell" choices={shellChoices} value={shellId} onChange={chooseShell} />
        <ChoiceGroup
          legend="2. Which Tama is this on your device?"
          name="generation"
          choices={generationChoices}
          value={`${generation}`}
          onChange={(v) => setGeneration(Number(v) as Generation)}
        />

        <fieldset className={finder.group}>
          <legend className={finder.legend}>3. Field icons in the cell</legend>
          <div className={styles.counters}>
            {available.map((f) => (
              <Counter
                key={f.id}
                id={`field-${f.id}`}
                label={`${FIELD_ICON[f.id]} ${f.name.replace(' Field', '')} (${ICON_PLURAL[f.cellIcon]})`}
                value={fieldIcons[f.id] ?? 0}
                max={4}
                onChange={(n) => setFieldIcons({ ...fieldIcons, [f.id]: n })}
              />
            ))}
          </div>
        </fieldset>

        <fieldset className={finder.group}>
          <legend className={finder.legend}>
            4. Food icons in the cell <small className={styles.hint}>({totalFood} of {MAX_FOOD_ICONS})</small>
          </legend>
          <div className={styles.foodColumns}>
            {Object.values(fields).map((f) => (
              <div key={f.id} className={styles.foodColumn} data-field={f.id}>
                {f.foodTypes.map((t) => {
                  const value = food[t.id] ?? 0
                  return (
                    <Counter
                      key={t.id}
                      id={`food-${t.id}`}
                      label={t.name}
                      value={value}
                      max={value + MAX_FOOD_ICONS - totalFood}
                      onChange={(n) => setFood({ ...food, [t.id]: n })}
                    />
                  )
                })}
              </div>
            ))}
          </div>
        </fieldset>

        <fieldset className={finder.group}>
          <legend className={finder.legend}>5. Care so far</legend>
          <div className={styles.counters}>
            <Counter id="mistakes" label="🌀 Care mistakes" value={mistakes} max={6} onChange={setMistakes} />
            <Counter id="rice" label="🍙 Rice ball fills" value={rice} max={99} onChange={setRice} />
            <Counter id="suns" label="☀️ Sun fills" value={suns} max={99} onChange={setSuns} />
          </div>
        </fieldset>

        {isTie && (
          <ChoiceGroup
            legend="6. Which field is it in?"
            name="tie-field"
            choices={leaders.map((id) => ({ value: id, label: fields[id].name, tint: id }))}
            value={fieldId ?? leaders[0]}
            onChange={setTieField}
          />
        )}

        {!isBaby && (
          <ChoiceGroup
            legend={`${isTie ? 7 : 6}. Has it evolved into a Young yet?`}
            name="is-young"
            choices={yesNo}
            value={isYoung ? 'yes' : 'no'}
            onChange={(v) => setIsYoung(v === 'yes')}
          />
        )}
      </form>

      <section className={finder.results} aria-labelledby="cell-results-heading">
        <h2 id="cell-results-heading" className={finder.resultsHeading} aria-live="polite">
          {!result
            ? 'Pick which field it’s in to see its future'
            : isBaby
              ? `Still a Baby (fewer than 4 field icons): ${adultCount} adults possible`
              : `${adultCount} adults still reachable`}
        </h2>

        {result?.onTrackFor && (
          <div className={`${styles.onTrack} pixel`} data-field={result.onTrackFor.field}>
            <div>
              <h3>If it evolved right now…</h3>
              <p>
                With the cell as it is, it’s on track for <strong>{result.onTrackFor.adultName}</strong>. Change the
                food or care and this updates.
              </p>
            </div>
            <ul className={results.cards}>
              {[...groupBy(result.routes, (r) => r.adultId)]
                .filter(([id]) => id === result.onTrackFor?.adultId)
                .map(([id, routes]) => (
                  <AdultCard key={id} routes={routes} />
                ))}
            </ul>
          </div>
        )}

        {result && <RouteList routes={result.routes} />}
      </section>
    </div>
  )
}
