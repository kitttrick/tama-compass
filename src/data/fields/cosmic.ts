import type { Field } from '../types.ts'

// Source: tamagotchi.fandom.com/wiki/Tamagotchi_Paradise/Character_list
// (Neon Planets Version → Cosmic Planet). The starting planet on Neon Planets.
export const cosmic: Field = {
  id: 'cosmic',
  name: 'Cosmic Planet',
  kidName: 'Galaxy Kid',
  cellIcon: 'cosmic',
  place: 'planet',
  foodTypes: [
    { id: 'sparkle-fruit', name: 'Sparkle Fruit', foods: ['Sparkle Fruit', 'Sparkle Berry', 'Stargaze Pie', 'Zero-Gravity Juice'] },
    { id: 'squiggle-ham', name: 'Squiggle Ham', foods: ['Squiggle Ham', 'Squiggle Sausages', 'Invader Sandwich'] },
    { id: 'mobius-donut', name: 'Mobius Donut', foods: ['Mobius Donut', 'Whirly Baumkuchen', 'Moonsault Donut'] },
  ],
  youngs: [
    {
      id: 'piko',
      name: 'Piko Young',
      diet: 'sparkle-fruit',
      adults: {
        perfect: { id: 'cosmitchi', name: 'Cosmitchi' },
        'near-perfect': { id: 'hoshimortchi', name: 'Hoshimortchi' },
        moderate: { id: 'uchutchi', name: 'Uchutchi' },
        neglect: { id: 'kumamutchi', name: 'Kumamutchi' },
      },
    },
    {
      id: 'slithr',
      name: 'Slithr Young',
      diet: 'squiggle-ham',
      adults: {
        perfect: { id: 'ukiukitchi', name: 'Ukiukitchi' },
        'near-perfect': { id: 'pochipotchi', name: 'Pochipotchi' },
        moderate: { id: 'takonyatchi', name: 'Takonyatchi' },
        neglect: { id: 'kumarstchi', name: 'Kumarstchi', predatorOrPrey: 'predator' },
      },
    },
    {
      id: 'orbit',
      name: 'Orbit Young',
      diet: 'mobius-donut',
      adults: {
        perfect: { id: 'hanawatchi', name: 'Hanawatchi' },
        'near-perfect': { id: 'nagarebotchi', name: 'Nagarebotchi' },
        moderate: { id: 'planetchi', name: 'Planetchi' },
        neglect: { id: 'quepealetchi', name: 'Quepealetchi', predatorOrPrey: 'prey' },
      },
    },
    {
      id: 'mech',
      name: 'Mech Young',
      diet: 'default',
      adults: {
        perfect: { id: 'mamerobotchi', name: 'Mamerobotchi' },
        'near-perfect': { id: 'uchuhikotchi', name: 'Uchuhikotchi' },
        moderate: { id: 'satelatchi', name: 'Satelatchi' },
        neglect: { id: 'parabolatchi', name: 'Parabolatchi' },
      },
    },
  ],
}
