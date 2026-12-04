// Path finder: shell → stage slider → stage-specific questions → results.
// Flow designed by Katy 2026-11-23 (see CLAUDE.md "Path finder input flow").
import { useState } from 'react'
import type { Diet, FieldId, ShellId } from '../data/types.ts'
import { fields, shells } from '../data/shells.ts'
import { accessibleFields, findReachable, youngForDiet, type Route } from '../engine/reachability.ts'
import { AdultRoute } from './AdultRoute.tsx'
import { ChoiceGroup, type Choice } from './ChoiceGroup.tsx'
import { RouteList } from './RouteList.tsx'
import { groupBy, shellPlaceWord } from './labels.ts'
import { Divider } from './Retro.tsx'
import styles from './PathFinder.module.css'

const STAGES = ['baby', 'kid', 'young', 'adult'] as const
const STAGE_NAMES = { baby: 'Baby', kid: 'Kid', young: 'Young', adult: 'Adult' } as const

const shellChoices: Choice<ShellId>[] = Object.values(shells).map((s) => ({
  value: s.id,
  label: s.name,
  tint: s.startingField,
}))

export function PathFinder() {
  const [shellId, setShellId] = useState<ShellId>('blue-water')
  const [stageIndex, setStageIndex] = useState(0)
  const [fieldId, setFieldId] = useState<FieldId>(shells['blue-water'].startingField)
  const [diet, setDiet] = useState<Diet>(fields[fieldId].foodTypes[0].id)
  const [adultId, setAdultId] = useState('')

  const stage = STAGES[stageIndex]
  const field = fields[fieldId]

  function chooseField(id: FieldId) {
    setFieldId(id)
    setDiet(fields[id].foodTypes[0].id)
  }

  function chooseShell(id: ShellId) {
    setShellId(id)
    chooseField(shells[id].startingField)
    setAdultId('')
  }

  // In unlock order, tagged with the level each one needs.
  const fieldChoices: Choice<FieldId>[] = accessibleFields(shellId).map(({ field: f, lockedUntilLevel }) => ({
    value: f.id,
    label: f.name,
    tint: f.id,
    note: lockedUntilLevel ? `Lv.${lockedUntilLevel}` : undefined,
  }))

  const dietChoices: Choice<Diet>[] = [
    ...field.foodTypes.map((t) => ({ value: t.id, label: t.name, tint: field.id })),
    { value: 'default', label: 'Pellets / mixed', tint: field.id },
  ]

  // Everything this shell can become, for the Baby view and the Adult picker.
  const allRoutes = findReachable({ shell: shellId, stage: 'baby' }).routes

  let routes: Route[] = []
  if (stage === 'baby') routes = allRoutes
  if (stage === 'kid') routes = findReachable({ shell: shellId, stage, field: fieldId }).routes
  if (stage === 'young') {
    const young = youngForDiet(field, diet).id
    routes = findReachable({ shell: shellId, stage, field: fieldId, young }).routes
  }
  const adultRoutes = allRoutes.filter((r) => r.adultId === adultId)
  const adultCount = new Set(routes.map((r) => r.adultId)).size

  return (
    <div className={styles.finder}>
      <form className={`${styles.controls} pixel`} onSubmit={(e) => e.preventDefault()}>
        <ChoiceGroup legend="1. Which shell?" name="shell" choices={shellChoices} value={shellId} onChange={chooseShell} />

        <div className={styles.group}>
          <label className={styles.legend} htmlFor="stage">
            2. What stage is it at now? <strong>{STAGE_NAMES[stage]}</strong>
          </label>
          <input
            id="stage"
            className={styles.slider}
            type="range"
            min={0}
            max={STAGES.length - 1}
            step={1}
            value={stageIndex}
            aria-valuetext={STAGE_NAMES[stage]}
            onChange={(e) => setStageIndex(Number(e.target.value))}
          />
          <div className={styles.stageLabels} aria-hidden="true">
            {STAGES.map((s) => (
              <span key={s} data-current={s === stage || undefined}>{STAGE_NAMES[s]}</span>
            ))}
          </div>
        </div>

        {(stage === 'kid' || stage === 'young') && (
          <ChoiceGroup
            legend={shellPlaceWord(shellId) === 'planet' ? '3. Which planet is it on?' : '3. Which field is it being raised in?'}
            name="field"
            choices={fieldChoices}
            value={fieldId}
            onChange={chooseField}
          />
        )}

        {stage === 'young' && (
          <ChoiceGroup legend="4. What did it mostly eat as a Kid?" name="diet" choices={dietChoices} value={diet} onChange={setDiet} />
        )}

        {stage === 'adult' && (
          <div className={styles.group}>
            <label className={styles.legend} htmlFor="adult">3. Which adult do you want?</label>
            <select id="adult" className={styles.select} value={adultId} onChange={(e) => setAdultId(e.target.value)}>
              <option value="">Pick an adult…</option>
              {[...groupBy(allRoutes, (r) => r.field)].map(([fid, fieldRoutes]) => (
                <optgroup key={fid} label={fields[fid].name}>
                  {[...groupBy(fieldRoutes, (r) => r.adultId)].map(([id, [route]]) => (
                    <option key={id} value={id}>
                      {route.adultName}
                      {route.outcome.kind === 'secret' ? ' ✨' : ''}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        )}
      </form>

      <Divider kind="rainbow" />

      <section className={styles.results} aria-labelledby="results-heading">
        <h2 id="results-heading" className={styles.resultsHeading} aria-live="polite">
          {stage === 'adult'
            ? adultRoutes.length > 0
              ? `How to get ${adultRoutes[0].adultName}`
              : 'Pick an adult to see how to get it'
            : `${adultCount} adults still reachable`}
        </h2>
        {stage === 'adult' ? adultRoutes.length > 0 && <AdultRoute routes={adultRoutes} /> : <RouteList key={shellId} routes={routes} />}
      </section>
    </div>
  )
}
