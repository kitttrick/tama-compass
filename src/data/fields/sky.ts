import type { Field } from '../types.ts'

// Source: tamagotchi.fandom.com/wiki/Tamagotchi_Paradise/Character_list
// (Land, Water and Sky Versions → Young Stage and Adult Stage → Sky Field).
export const sky: Field = {
  id: 'sky',
  name: 'Sky Field',
  kidName: 'Sky Kid',
  cellIcon: 'cloud',
  foodTypes: [
    { id: 'chicken', name: 'Chicken', foods: ['Whole Chicken', 'Piece of Chicken', 'Chicken Steak'] },
    { id: 'corn', name: 'Corn', foods: ['Corn', 'Corn Flakes', 'Cherries', 'Cherry Pie'] },
    { id: 'honey', name: 'Honey', foods: ['Flower Syrup', 'Honey Syrup', 'Flower Drops'] },
  ],
  youngs: [
    {
      // On the original three shells the device shows this one as "Chirp Young".
      id: 'flap',
      name: 'Flap Young',
      diet: 'chicken',
      adults: {
        perfect: { id: 'horhotchi', name: 'Horhotchi' },
        'near-perfect': { id: 'mongatchi', name: 'Mongatchi' },
        moderate: { id: 'eagletchi', name: 'Eagletchi', predatorOrPrey: 'predator' },
        neglect: { id: 'batchi', name: 'Batchi' },
      },
    },
    {
      // On the original three shells the device shows this one as "Flap Young".
      id: 'chirp',
      name: 'Chirp Young',
      diet: 'corn',
      adults: {
        perfect: { id: 'peacotchi', name: 'Peacotchi' },
        'near-perfect': { id: 'batatchi', name: 'Batatchi' },
        moderate: { id: 'kuchipatchi', name: 'Kuchipatchi', predatorOrPrey: 'predator' },
        neglect: { id: 'kiwitchi', name: 'Kiwitchi' },
      },
    },
    {
      id: 'bumble',
      name: 'Bumble Young',
      diet: 'honey',
      adults: {
        perfect: { id: 'papillotchi', name: 'Papillotchi' },
        'near-perfect': { id: 'kabutotchi', name: 'Kabutotchi', predatorOrPrey: 'prey' },
        moderate: { id: 'tentotchi', name: 'Tentotchi', predatorOrPrey: 'prey' },
        neglect: { id: 'hatchitchi', name: 'Hatchitchi' },
      },
    },
    {
      id: 'rocky',
      name: 'Rocky Young',
      diet: 'default',
      adults: {
        perfect: { id: 'gemtchi', name: 'Gemtchi' },
        'near-perfect': { id: 'oretatchi', name: 'Oretatchi' },
        moderate: { id: 'ishikorotchi', name: 'Ishikorotchi' },
        neglect: { id: 'magmatchi', name: 'Magmatchi' },
      },
    },
  ],
}
