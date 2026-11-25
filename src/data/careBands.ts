import type { CareBand } from './types.ts'

// From the wiki: care mistakes count from the Kid stage onwards and max out
// at 6 in the Tama Cell. Perfect care also needs the Hunger (rice ball) and
// Happy (sun) meters filled 5+ times each.
export const MAX_CARE_MISTAKES_SHOWN = 6

export const careBands: Record<CareBand, {
  label: string
  minMistakes: number
  maxMistakes: number
  minHungerFills?: number
  minHappyFills?: number
}> = {
  perfect: { label: 'Perfect care', minMistakes: 0, maxMistakes: 0, minHungerFills: 5, minHappyFills: 5 },
  'near-perfect': { label: 'Near perfect', minMistakes: 0, maxMistakes: 1 },
  moderate: { label: 'Moderate', minMistakes: 2, maxMistakes: 5 },
  neglect: { label: 'Heavy neglect', minMistakes: 6, maxMistakes: Infinity },
}
