// Turns engine output into the words shown on screen.
import type { CareBand, Diet, Field, ShellId, Young } from '../data/types.ts'
import { careBands } from '../data/careBands.ts'
import { fields, shells } from '../data/shells.ts'
import type { Route } from '../engine/reachability.ts'

export function dietLabel(field: Field, diet: Diet): string {
  if (diet === 'default') return 'pellets or mixed food'
  return field.foodTypes.find((type) => type.id === diet)?.name ?? diet
}

/** 'planet' on Neon Planets, 'field' everywhere else. */
export const placeWord = (field: Field): 'field' | 'planet' => field.place ?? 'field'

/** The same word for a whole shell (all its places are one kind). */
export const shellPlaceWord = (shellId: ShellId): 'field' | 'planet' => placeWord(fields[shells[shellId].startingField])

export const bandLabel = (band: CareBand): string => careBands[band].label

/** What care it takes to land in a band, in plain words. */
export function careRule(band: CareBand): string {
  const { minMistakes, maxMistakes, minHungerFills, minHappyFills } = careBands[band]
  const mistakes =
    maxMistakes === Infinity
      ? `${minMistakes} or more care mistakes`
      : minMistakes === maxMistakes
        ? `${minMistakes} care mistakes`
        : `${minMistakes} to ${maxMistakes} care mistakes`
  const fills = minHungerFills
    ? `, and fill the rice balls ${minHungerFills}+ times and the suns ${minHappyFills}+ times`
    : ''
  return mistakes + fills
}

/** Short form for cards, e.g. "2-5 care mistakes". */
export function careShort(band: CareBand): string {
  const { minMistakes: min, maxMistakes: max, minHungerFills, minHappyFills } = careBands[band]
  const range = max === Infinity ? `${min}+` : min === max ? `${min}` : `${min}-${max}`
  const fills = minHungerFills ? `, ${minHungerFills}+ rice balls, ${minHappyFills}+ suns` : ''
  return `${range} care mistakes${fills}`
}

/** The tags a route carries, e.g. a locked field or a field switch. */
export function routeTags(route: Route): string[] {
  const tags: string[] = []
  if (route.lockedUntilLevel) tags.push(`🔒 needs planet Lv.${route.lockedUntilLevel}`)
  if (route.needsFieldSwitch) tags.push(`needs a ${placeWord(fields[route.field])} switch (resets food)`)
  return tags
}

export function youngOf(route: Route): Young {
  const young = fields[route.field].youngs.find((y) => y.id === route.young)
  if (!young) throw new Error(`No Young ${route.young} in ${route.field}`)
  return young
}

/** "a, b or c" */
export const orList = (items: string[]): string =>
  new Intl.ListFormat('en-GB', { type: 'disjunction' }).format(items)

/** Groups items by a key, keeping first-seen order. */
export function groupBy<T, K>(items: readonly T[], key: (item: T) => K): Map<K, T[]> {
  const groups = new Map<K, T[]>()
  for (const item of items) {
    const k = key(item)
    const group = groups.get(k)
    if (group) group.push(item)
    else groups.set(k, [item])
  }
  return groups
}
