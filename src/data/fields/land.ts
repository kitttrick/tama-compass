import type { Field } from '../types.ts'

// Source: tamagotchi.fandom.com/wiki/Tamagotchi_Paradise/Character_list
// (Land, Water and Sky Versions → Young Stage and Adult Stage → Land Field).
export const land: Field = {
  id: 'land',
  name: 'Land Field',
  kidName: 'Land Kid',
  cellIcon: 'leaf',
  foodTypes: [
    { id: 'meat', name: 'Meat', foods: ['Big Meat', 'Small Meat', 'Steak'] },
    { id: 'carrot', name: 'Carrot', foods: ['Carrots', 'Shredded Carrots', 'Apples', 'Apple Pie'] },
    { id: 'worm', name: 'Worm', foods: ['Meal Bugs', 'Meal Worms', 'Bug Cookies'] },
  ],
  youngs: [
    {
      id: 'roar',
      name: 'Roar Young',
      diet: 'meat',
      adults: {
        perfect: { id: 'meowtchi', name: 'Meowtchi' },
        'near-perfect': { id: 'pochitchi', name: 'Pochitchi' },
        moderate: { id: 'gumax', name: 'Gumax', predatorOrPrey: 'predator' },
        neglect: { id: 'ratchi', name: 'Ratchi', predatorOrPrey: 'prey' },
      },
    },
    {
      id: 'toddle',
      name: 'Toddle Young',
      diet: 'carrot',
      adults: {
        perfect: { id: 'mametchi', name: 'Mametchi' },
        'near-perfect': { id: 'mimitchi', name: 'Mimitchi' },
        moderate: { id: 'molmotchi', name: 'Molmotchi' },
        neglect: { id: 'sheeptchi', name: 'Sheeptchi' },
      },
    },
    {
      id: 'lick',
      name: 'Lick Young',
      diet: 'worm',
      adults: {
        perfect: { id: 'leopatchi', name: 'Leopatchi' },
        'near-perfect': { id: 'sebiretchi', name: 'Sebiretchi', predatorOrPrey: 'predator' },
        moderate: { id: 'elizardotchi', name: 'Elizardotchi' },
        neglect: { id: 'heavytchi', name: 'Heavytchi' },
      },
    },
    {
      id: 'sprout',
      name: 'Sprout Young',
      diet: 'default',
      adults: {
        perfect: { id: 'furawatchi', name: 'Furawatchi' },
        'near-perfect': { id: 'potsunentchi', name: 'Potsunentchi', predatorOrPrey: 'prey' },
        moderate: { id: 'tustustchi', name: 'Tustustchi' },
        neglect: { id: 'shigemi-san', name: 'Shigemi-san' },
      },
    },
  ],
}
