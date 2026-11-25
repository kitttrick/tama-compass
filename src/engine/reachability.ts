// The one engine behind every way into the app (slider flow, cell input,
// Tama Cell preview): given where a Tama is now, which adults can it still
// become, and how?
import type { CareBand, Field, FieldId, FoodTypeId, Shell, ShellId, Young, YoungId } from '../data/types.ts'
import { careBands } from '../data/careBands.ts'
import { fields, shells } from '../data/shells.ts'

export type Stage = 'baby' | 'kid' | 'young'

/** 1st, 2nd, or 3rd-or-later Tama on the device. Maps to 1, 2 or 3 fields. */
export type Generation = 1 | 2 | 3

export interface TamaState {
  shell: ShellId
  stage: Stage
  /** Leave out if unknown: fields that might be locked are then tagged, not hidden. */
  generation?: Generation
  /** Kid and Young: the field it's being raised in. */
  field?: FieldId
  /** Young only: which Young it became. */
  young?: YoungId
  /** Care-mistake spirals so far. Defaults to 0. */
  careMistakes?: number
  /** Food icons in the Tama Cell, by type. Only used for "on track for". */
  foodIcons?: Partial<Record<FoodTypeId, number>>
  /** Rice ball (hunger) fills so far. Only used for "on track for". */
  hungerFills?: number
  /** Sun (happy) fills so far. Only used for "on track for". */
  happyFills?: number
}

export type Outcome = { kind: 'care'; band: CareBand } | { kind: 'secret' }

export interface Route {
  adultId: string
  adultName: string
  field: FieldId
  young: YoungId
  outcome: Outcome
  /** The planet level this field unlocks at, when it might not be unlocked yet. */
  lockedUntilLevel?: 4 | 6
  /** Kid only: needs moving to another field, which resets the food icons. */
  needsFieldSwitch?: boolean
}

export interface Reachability {
  /** Every adult still reachable, grouped by field then Young, best care first. */
  routes: Route[]
  /** Kid and Young only: what it would become if it evolved right now. */
  onTrackFor?: Route
}

export const BAND_ORDER: readonly CareBand[] = ['perfect', 'near-perfect', 'moderate', 'neglect']

interface FieldAccess {
  field: Field
  lockedUntilLevel?: 4 | 6
}

/** The fields this Tama can use. Unknown generation: all three, tagged with unlock levels. */
export function accessibleFields(shellId: ShellId, generation?: Generation): FieldAccess[] {
  const shell = shells[shellId]
  const order = [
    { id: shell.startingField, level: undefined, fromGeneration: 1 },
    { id: shell.unlocksAtLevel4, level: 4, fromGeneration: 2 },
    { id: shell.unlocksAtLevel6, level: 6, fromGeneration: 3 },
  ] as const

  if (generation === undefined) {
    return order.map(({ id, level }) => ({ field: fields[id], lockedUntilLevel: level }))
  }
  return order
    .filter(({ fromGeneration }) => fromGeneration <= generation)
    .map(({ id }) => ({ field: fields[id] }))
}

/** Care bands still reachable. Mistakes never go down, so a band stays open while its max isn't passed. */
export function reachableBands(careMistakes: number): CareBand[] {
  return BAND_ORDER.filter((band) => careBands[band].maxMistakes >= careMistakes)
}

/** The band it would get if it evolved right now. */
export function currentBand(careMistakes: number, hungerFills = 0, happyFills = 0): CareBand {
  const perfect = careBands.perfect
  if (
    careMistakes <= perfect.maxMistakes &&
    hungerFills >= (perfect.minHungerFills ?? 0) &&
    happyFills >= (perfect.minHappyFills ?? 0)
  ) {
    return 'perfect'
  }
  // Not Perfect: take the first other band whose range holds this count.
  const band = BAND_ORDER.slice(1).find(
    (b) => careMistakes >= careBands[b].minMistakes && careMistakes <= careBands[b].maxMistakes,
  )
  return band ?? 'neglect'
}

/**
 * The Young its food icons point to: whichever pile has the most icons.
 * Food from other fields still shows in the cell, but counts as one
 * "undetermined" pile (confirmed by Katy 2026-11-25). A tie, no food, or the
 * undetermined pile winning all give the default Young.
 */
export function dominantYoung(field: Field, foodIcons: TamaState['foodIcons'] = {}): Young {
  const ownTypes = new Set<string>(field.foodTypes.map((type) => type.id))
  const undetermined = Object.entries(foodIcons)
    .filter(([type]) => !ownTypes.has(type))
    .reduce((sum, [, count]) => sum + (count ?? 0), 0)
  const counts: { type: Young['diet']; count: number }[] = [
    ...field.foodTypes.map((type) => ({ type: type.id, count: foodIcons[type.id] ?? 0 })),
    { type: 'default', count: undetermined },
  ]
  const top = Math.max(...counts.map((c) => c.count))
  const leaders = counts.filter((c) => c.count === top)
  const diet = top > 0 && leaders.length === 1 ? leaders[0].type : 'default'
  return youngForDiet(field, diet)
}

export function youngForDiet(field: Field, diet: Young['diet']): Young {
  const young = field.youngs.find((y) => y.diet === diet)
  if (!young) throw new Error(`${field.name} has no Young for diet "${diet}"`)
  return young
}

function routesForYoung(
  shell: Shell,
  field: Field,
  young: Young,
  careMistakes: number,
  tags: Pick<Route, 'lockedUntilLevel' | 'needsFieldSwitch'>,
): Route[] {
  const base = { field: field.id, young: young.id, ...tags }
  const routes: Route[] = reachableBands(careMistakes).map((band) => ({
    ...base,
    adultId: young.adults[band].id,
    adultName: young.adults[band].name,
    outcome: { kind: 'care', band },
  }))
  // Secrets ignore care mistakes: they need two different shell colours connected during the Young stage.
  const { secret } = shell
  if (secret.field === field.id && secret.eligibleYoungs.includes(young.id)) {
    routes.push({ ...base, adultId: secret.id, adultName: secret.name, outcome: { kind: 'secret' } })
  }
  return routes
}

function requireField(state: TamaState, available: FieldAccess[]): Field {
  if (!state.field) throw new Error(`A ${state.stage} needs a field`)
  const access = available.find((a) => a.field.id === state.field)
  if (!access) {
    throw new Error(`${fields[state.field].name} isn't unlocked for generation ${state.generation} on ${shells[state.shell].name}`)
  }
  return access.field
}

export function findReachable(state: TamaState): Reachability {
  const shell = shells[state.shell]
  const careMistakes = state.careMistakes ?? 0
  if (!Number.isInteger(careMistakes) || careMistakes < 0) {
    throw new Error(`Care mistakes must be a whole number of 0 or more, got ${careMistakes}`)
  }
  const available = accessibleFields(state.shell, state.generation)

  if (state.stage === 'baby') {
    const routes = available.flatMap(({ field, lockedUntilLevel }) =>
      field.youngs.flatMap((young) => routesForYoung(shell, field, young, careMistakes, { lockedUntilLevel })),
    )
    return { routes }
  }

  const field = requireField(state, available)

  if (state.stage === 'kid') {
    const here = field.youngs.flatMap((young) => routesForYoung(shell, field, young, careMistakes, {}))
    const elsewhere = available
      .filter((a) => a.field.id !== field.id)
      .flatMap(({ field: other, lockedUntilLevel }) =>
        other.youngs.flatMap((young) =>
          routesForYoung(shell, other, young, careMistakes, { lockedUntilLevel, needsFieldSwitch: true }),
        ),
      )
    const young = dominantYoung(field, state.foodIcons)
    return { routes: [...here, ...elsewhere], onTrackFor: findOnTrack(here, young, state, careMistakes) }
  }

  // Young: the Young is fixed, so only its care band (or the secret) is still open.
  if (!state.young) throw new Error('A young needs its Young chosen')
  const young = field.youngs.find((y) => y.id === state.young)
  if (!young) throw new Error(`${state.young} isn't a ${field.name} Young`)
  const routes = routesForYoung(shell, field, young, careMistakes, {})
  return { routes, onTrackFor: findOnTrack(routes, young, state, careMistakes) }
}

function findOnTrack(routes: Route[], young: Young, state: TamaState, careMistakes: number): Route | undefined {
  const band = currentBand(careMistakes, state.hungerFills, state.happyFills)
  return routes.find((r) => r.young === young.id && r.outcome.kind === 'care' && r.outcome.band === band)
}
