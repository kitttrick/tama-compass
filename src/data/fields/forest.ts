import type { Field } from '../types.ts'

// Source: tamagotchi.fandom.com/wiki/Tamagotchi_Paradise/Character_list
// (Jade Forest Version and Tropics and Glacier Versions → Forest Field; the two lists are identical).
// Its Youngs share species names with other fields' Youngs (e.g. Roar), but
// they're separate characters that only grow into this field's adults.
export const forest: Field = {
  id: 'forest',
  name: 'Forest Field',
  kidName: 'Forest Kid',
  cellIcon: 'bamboo',
  foodTypes: [
    { id: 'peking-meat', name: 'Peking Meat', foods: ['Chashu Pork', 'Peking Meat', 'Warm Buns'] },
    { id: 'bamboo-grass', name: 'Bamboo Grass', foods: ['Bamboo Grass', 'Sesame Leaves', 'Bamboo Leaf Rice Cake', 'Sesame Pancake'] },
    { id: 'pomegranate', name: 'Pomegranate', foods: ['Persimmon', 'Pomegranate', 'Che Thai'] },
  ],
  youngs: [
    {
      id: 'roar',
      name: 'Forest Roar Young',
      diet: 'peking-meat',
      adults: {
        perfect: { id: 'forest-horhotchi', name: 'Forest Horhotchi' },
        'near-perfect': { id: 'konkotchi', name: 'Konkotchi' },
        moderate: { id: 'tigaotchi', name: 'Tigaotchi', predatorOrPrey: 'predator' },
        neglect: { id: 'tanoontchi', name: 'Tanoontchi' },
      },
    },
    {
      id: 'toddle',
      name: 'Forest Toddle Young',
      diet: 'bamboo-grass',
      adults: {
        perfect: { id: 'lessapantchi', name: 'Lessapantchi' },
        'near-perfect': { id: 'kanokotchi', name: 'Kanokotchi' },
        moderate: { id: 'suigyutchi', name: 'Suigyutchi' },
        neglect: { id: 'panbootchi', name: 'Panbootchi' },
      },
    },
    {
      id: 'chirp',
      name: 'Forest Chirp Young',
      diet: 'pomegranate',
      adults: {
        perfect: { id: 'kachitchi', name: 'Kachitchi' },
        'near-perfect': { id: 'tokipatchi', name: 'Tokipatchi' },
        moderate: { id: 'kuchipatchi', name: 'Kuchipatchi', predatorOrPrey: 'predator' },
        neglect: { id: 'sparrotchi', name: 'Sparrotchi' },
      },
    },
    {
      id: 'sprout',
      name: 'Forest Sprout Young',
      diet: 'default',
      adults: {
        perfect: { id: 'shiitaketchi', name: 'Shiitaketchi' },
        'near-perfect': { id: 'peatchi', name: 'Peatchi', predatorOrPrey: 'prey' },
        moderate: { id: 'nappatchi', name: 'Nappatchi' },
        neglect: { id: 'rushraditchi', name: 'Rushraditchi', predatorOrPrey: 'prey' },
      },
    },
  ],
}
