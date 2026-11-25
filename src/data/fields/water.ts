import type { Field } from '../types.ts'

// Source: tamagotchi.fandom.com/wiki/Tamagotchi_Paradise/Character_list
// (Land, Water and Sky Versions → Young Stage and Adult Stage → Water Field).
export const water: Field = {
  id: 'water',
  name: 'Water Field',
  kidName: 'Water Kid',
  cellIcon: 'bubble',
  foodTypes: [
    { id: 'seafood', name: 'Seafood', foods: ['Seafood', 'Fried Fish', 'Shellfish', 'Grilled Shellfish'] },
    { id: 'seaweed', name: 'Seaweed', foods: ['Green Seaweed', 'Red Seaweed', 'Seaweed Salad'] },
    { id: 'plankton', name: 'Plankton', foods: ['Meal Shrimp', 'Meal Plankton', 'Plankton Dumplings'] },
  ],
  youngs: [
    {
      id: 'glide',
      name: 'Glide Young',
      diet: 'seafood',
      adults: {
        perfect: { id: 'irukatchi', name: 'Irukatchi' },
        'near-perfect': { id: 'kametchi', name: 'Kametchi' },
        moderate: { id: 'kujiratchi', name: 'Kujiratchi', predatorOrPrey: 'predator' },
        neglect: { id: 'uruotchi', name: 'Uruotchi' },
      },
    },
    {
      id: 'leap',
      name: 'Leap Young',
      diet: 'seaweed',
      adults: {
        perfect: { id: 'axolopatchi', name: 'Axolopatchi' },
        'near-perfect': { id: 'imoritchi', name: 'Imoritchi' },
        moderate: { id: 'kawazutchi', name: 'Kawazutchi' },
        neglect: { id: 'beavertchi', name: 'Beavertchi' },
      },
    },
    {
      id: 'paddle',
      name: 'Paddle Young',
      diet: 'plankton',
      adults: {
        perfect: { id: 'tachutchi', name: 'Tachutchi' },
        'near-perfect': { id: 'sharktchi', name: 'Sharktchi', predatorOrPrey: 'predator' },
        moderate: { id: 'ankotchi', name: 'Ankotchi' },
        neglect: { id: 'otototchi', name: 'Otototchi', predatorOrPrey: 'prey' },
      },
    },
    {
      id: 'float',
      name: 'Float Young',
      diet: 'default',
      adults: {
        perfect: { id: 'kuraratchi', name: 'Kuraratchi', predatorOrPrey: 'prey' },
        'near-perfect': { id: 'mendakotchi', name: 'Mendakotchi' },
        moderate: { id: 'amefuratchi', name: 'Amefuratchi' },
        neglect: { id: 'gusokutchi', name: 'Gusokutchi' },
      },
    },
  ],
}
