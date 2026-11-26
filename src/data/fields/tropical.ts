import type { Field } from '../types.ts'

// Source: tamagotchi.fandom.com/wiki/Tamagotchi_Paradise/Character_list
// (Tropics and Glacier Versions → Tropical Field).
// Its Youngs share species names with other fields' Youngs (e.g. Roar), but
// they're separate characters that only grow into this field's adults.
export const tropical: Field = {
  id: 'tropical',
  name: 'Tropical Field',
  kidName: 'Tropical Kid',
  cellIcon: 'hibiscus',
  foodTypes: [
    { id: 'tropical-meat', name: 'Tropical Meat', foods: ['Tropical Steak', 'Tropical Patty', 'Hawaiian Burger'] },
    { id: 'banana', name: 'Banana', foods: ['Tropical Fruits', 'Bananas', 'Fruit Jelly', 'Banana on a Stick'] },
    { id: 'butterflies', name: 'Butterflies', foods: ['Butterfly Snacks', 'Meal Critters', 'Butterfly Salad'] },
  ],
  youngs: [
    {
      id: 'roar',
      name: 'Tropical Roar Young',
      diet: 'tropical-meat',
      adults: {
        perfect: { id: 'tropical-meowtchi', name: 'Tropical Meowtchi' },
        'near-perfect': { id: 'madillotchi', name: 'Madillotchi' },
        moderate: { id: 'tarantytchi', name: 'Tarantytchi', predatorOrPrey: 'predator' },
        neglect: { id: 'crocotchi', name: 'Crocotchi', predatorOrPrey: 'predator' },
      },
    },
    {
      id: 'toddle',
      name: 'Tropical Toddle Young',
      diet: 'banana',
      adults: {
        perfect: { id: 'tropical-mametchi', name: 'Tropical Mametchi' },
        'near-perfect': { id: 'parorotchi', name: 'Parorotchi' },
        moderate: { id: 'tenatchi', name: 'Tenatchi' },
        neglect: { id: 'namakemotchi', name: 'Namakemotchi', predatorOrPrey: 'prey' },
      },
    },
    {
      id: 'lick',
      name: 'Tropical Lick Young',
      diet: 'butterflies',
      adults: {
        perfect: { id: 'kuikuitchi', name: 'Kuikuitchi', predatorOrPrey: 'predator' },
        'near-perfect': { id: 'poizutchi', name: 'Poizutchi' },
        moderate: { id: 'chameleotchi', name: 'Chameleotchi' },
        neglect: { id: 'iguanatchi', name: 'Iguanatchi' },
      },
    },
    {
      id: 'sprout',
      name: 'Tropical Sprout Young',
      diet: 'default',
      adults: {
        perfect: { id: 'yashikitchi', name: 'Yashikitchi' },
        'near-perfect': { id: 'tropical-potsunentchi', name: 'Tropical Potsunentchi', predatorOrPrey: 'prey' },
        moderate: { id: 'ananatchi', name: 'Ananatchi', predatorOrPrey: 'prey' },
        neglect: { id: 'avovotchi', name: 'Avovotchi' },
      },
    },
  ],
}
