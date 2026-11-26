import type { Field } from '../types.ts'

// Source: tamagotchi.fandom.com/wiki/Tamagotchi_Paradise/Character_list
// (Tropics and Glacier Versions → Ice Field).
// Its Youngs share species names with other fields' Youngs (e.g. Roar), but
// they're separate characters that only grow into this field's adults.
export const ice: Field = {
  id: 'ice',
  name: 'Ice Field',
  kidName: 'Frozen Kid',
  cellIcon: 'snowflake',
  foodTypes: [
    { id: 'frozen-meat', name: 'Frozen Meat', foods: ['Frozen Meat', 'Canned Meat', 'Beef Stroganoff'] },
    { id: 'northern-seafood', name: 'Northern Seafood', foods: ['Northern Seafood', 'Salmon Roe', 'Blinis'] },
    { id: 'red-berries', name: 'Red Berries', foods: ['Beets', 'Red Berries', 'Borscht', 'Hot Tea with Jam'] },
  ],
  youngs: [
    {
      id: 'roar',
      name: 'Frozen Roar Young',
      diet: 'frozen-meat',
      adults: {
        perfect: { id: 'okojotchi', name: 'Okojotchi' },
        'near-perfect': { id: 'wolftchi', name: 'Wolftchi' },
        moderate: { id: 'polakumatchi', name: 'Polakumatchi', predatorOrPrey: 'predator' },
        neglect: { id: 'azaratchi', name: 'Azaratchi', predatorOrPrey: 'predator' },
      },
    },
    {
      id: 'glide',
      name: 'Frozen Glide Young',
      diet: 'northern-seafood',
      adults: {
        perfect: { id: 'icy-irukatchi', name: 'Icy Irukatchi' },
        'near-perfect': { id: 'ginjirotchi', name: 'Ginjirotchi' },
        moderate: { id: 'rakkotchi', name: 'Rakkotchi', predatorOrPrey: 'predator' },
        neglect: { id: 'hoppentchi', name: 'Hoppentchi', predatorOrPrey: 'prey' },
      },
    },
    {
      id: 'toddle',
      name: 'Frozen Toddle Young',
      diet: 'red-berries',
      adults: {
        perfect: { id: 'lemmingtchi', name: 'Lemmingtchi', predatorOrPrey: 'prey' },
        'near-perfect': { id: 'moosetchi', name: 'Moosetchi' },
        moderate: { id: 'raichotchi', name: 'Raichotchi' },
        neglect: { id: 'yukiusatchi', name: 'Yukiusatchi', predatorOrPrey: 'prey' },
      },
    },
    {
      id: 'float',
      name: 'Frozen Float Young',
      diet: 'default',
      adults: {
        perfect: { id: 'nerinetchi', name: 'Nerinetchi' },
        'near-perfect': { id: 'dangouotchi', name: 'Dangouotchi' },
        moderate: { id: 'yaytytchi', name: 'Yaytytchi' },
        neglect: { id: 'yukiraratchi', name: 'Yukiraratchi' },
      },
    },
  ],
}
