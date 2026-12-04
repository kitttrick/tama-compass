import type { Field } from '../types.ts'

// Source: tamagotchi.fandom.com/wiki/Tamagotchi_Paradise/Character_list
// (Neon Planets Version → New Tamagotchi Planet). Unlocks at planet Lv.4.
// Every adult here already exists on an older shell, so the ids are shared with
// those (one character, one sprite), like Kuchipatchi on Sky and Forest.
export const newTamagotchi: Field = {
  id: 'new-tamagotchi',
  name: 'New Tamagotchi Planet',
  kidName: 'Newtama Kid',
  cellIcon: 'new-tamagotchi',
  place: 'planet',
  foodTypes: [
    { id: 'land-food', name: 'Land food', foods: ['Big Meat', 'Carrot', 'Shredded Carrots'] },
    { id: 'water-food', name: 'Water food', foods: ['Seafood', 'Shellfish', 'Fried Fish', 'Grilled Shellfish'] },
    { id: 'sky-food', name: 'Sky food', foods: ['Whole Chicken', 'Corn', 'Corn Flakes'] },
  ],
  youngs: [
    {
      id: 'land',
      name: 'Land Young',
      diet: 'land-food',
      adults: {
        perfect: { id: 'meowtchi', name: 'Meowtchi' },
        'near-perfect': { id: 'okojotchi', name: 'Okojotchi' },
        moderate: { id: 'molmotchi', name: 'Molmotchi' },
        neglect: { id: 'tenatchi', name: 'Tenatchi' },
      },
    },
    {
      id: 'water',
      name: 'Water Young',
      diet: 'water-food',
      adults: {
        perfect: { id: 'irukatchi', name: 'Irukatchi' },
        'near-perfect': { id: 'axolopatchi', name: 'Axolopatchi' },
        moderate: { id: 'mendakotchi', name: 'Mendakotchi' },
        neglect: { id: 'kawazutchi', name: 'Kawazutchi' },
      },
    },
    {
      id: 'sky',
      name: 'Sky Young',
      diet: 'sky-food',
      adults: {
        perfect: { id: 'horhotchi', name: 'Horhotchi' },
        'near-perfect': { id: 'gemtchi', name: 'Gemtchi' },
        moderate: { id: 'mongatchi', name: 'Mongatchi' },
        neglect: { id: 'batchi', name: 'Batchi' },
      },
    },
    {
      id: 'forest',
      name: 'Forest Young',
      diet: 'default',
      adults: {
        perfect: { id: 'lessapantchi', name: 'Lessapantchi' },
        'near-perfect': { id: 'parorotchi', name: 'Parorotchi' },
        moderate: { id: 'kanokotchi', name: 'Kanokotchi' },
        neglect: { id: 'yukiusatchi', name: 'Yukiusatchi', predatorOrPrey: 'prey' },
      },
    },
  ],
}
