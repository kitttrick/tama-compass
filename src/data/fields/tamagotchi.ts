import type { Field } from '../types.ts'

// Source: tamagotchi.fandom.com/wiki/Tamagotchi_Paradise/Character_list
// (Neon Planets Version → Tamagotchi Planet). Unlocks at planet Lv.6.
// Curl's 0-1 mistake adult is Furawatchi per the wiki; a fan growth chart says
// Violetchi. Katy chose the wiki (2026-12-04).
export const tamagotchi: Field = {
  id: 'tamagotchi',
  name: 'Tamagotchi Planet',
  kidName: 'Marutchi',
  cellIcon: 'tamagotchi',
  place: 'planet',
  foodTypes: [
    { id: 'curl-food', name: 'Curl food', foods: ['Strawberry', 'Matsutake', 'Strawberry Tart'] },
    { id: 'sparkl-food', name: 'Sparkl food', foods: ['Tomato', 'TamaDonuts', 'Spaghetti'] },
    { id: 'fluffy-food', name: 'Fluffy food', foods: ['Long Roll', 'Rice Ball', 'Rice Ball Lunch', 'Sandwich Roll'] },
  ],
  youngs: [
    {
      id: 'curl',
      name: 'Curl Young',
      diet: 'curl-food',
      adults: {
        perfect: { id: 'memetchi', name: 'Memetchi' },
        'near-perfect': { id: 'furawatchi', name: 'Furawatchi' },
        moderate: { id: 'makiko', name: 'Makiko' },
        neglect: { id: 'gozarutchi', name: 'Gozarutchi' },
      },
    },
    {
      id: 'sparkl',
      name: 'Sparkl Young',
      diet: 'sparkl-food',
      adults: {
        perfect: { id: 'lovelitchi', name: 'Lovelitchi' },
        'near-perfect': { id: 'melodytchi', name: 'Melodytchi' },
        moderate: { id: 'moriritchi', name: 'Moriritchi' },
        neglect: { id: 'kuromametchi', name: 'Kuromametchi' },
      },
    },
    {
      id: 'fluffy',
      name: 'Fluffy Young',
      diet: 'fluffy-food',
      adults: {
        perfect: { id: 'neliatchi', name: 'Neliatchi' },
        'near-perfect': { id: 'milktchi', name: 'Milktchi' },
        moderate: { id: 'unimarutchi', name: 'Unimarutchi' },
        neglect: { id: 'weeptchi', name: 'Weeptchi' },
      },
    },
    {
      id: 'tama',
      name: 'Tama Young',
      diet: 'default',
      adults: {
        perfect: { id: 'mametchi', name: 'Mametchi' },
        'near-perfect': { id: 'mimitchi', name: 'Mimitchi' },
        moderate: { id: 'kuchipatchi', name: 'Kuchipatchi', predatorOrPrey: 'predator' },
        neglect: { id: 'pochitchi', name: 'Pochitchi' },
      },
    },
  ],
}
