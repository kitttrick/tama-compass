import type { Field, FieldId, Shell, ShellId } from './types.ts'
import { water } from './fields/water.ts'
import { land } from './fields/land.ts'
import { sky } from './fields/sky.ts'
import { forest } from './fields/forest.ts'
import { tropical } from './fields/tropical.ts'
import { ice } from './fields/ice.ts'
import { cosmic } from './fields/cosmic.ts'
import { newTamagotchi } from './fields/new-tamagotchi.ts'
import { tamagotchi } from './fields/tamagotchi.ts'

export const fields: Record<FieldId, Field> = {
  water, land, sky, forest, tropical, ice,
  cosmic, 'new-tamagotchi': newTamagotchi, tamagotchi,
}

// Field unlock order: wiki "Tamagotchi_Paradise/Unlocks_and_Missions",
// Katy confirmed the Purple Sky order herself (2026-11-23). Secret characters: wiki character list, where
// each needs the shell to connect with two *different* shell colours during the
// Young stage. Care mistakes don't matter for them.
export const shells: Record<ShellId, Shell> = {
  'blue-water': {
    id: 'blue-water',
    name: 'Blue Water',
    startingField: 'water',
    unlocksAtLevel4: 'sky',
    unlocksAtLevel6: 'land',
    secret: { id: 'mermarintchi', name: 'Mermarintchi', field: 'water', eligibleYoungs: ['glide', 'leap', 'paddle'] },
  },
  'pink-land': {
    id: 'pink-land',
    name: 'Pink Land',
    startingField: 'land',
    unlocksAtLevel4: 'water',
    unlocksAtLevel6: 'sky',
    secret: { id: 'chodracotchi', name: 'Chodracotchi', field: 'land', eligibleYoungs: ['roar', 'toddle', 'lick'] },
  },
  'purple-sky': {
    id: 'purple-sky',
    name: 'Purple Sky',
    startingField: 'sky',
    unlocksAtLevel4: 'land',
    unlocksAtLevel6: 'water',
    secret: { id: 'yayacorntchi', name: 'Yayacorntchi', field: 'sky', eligibleYoungs: ['flap', 'chirp', 'bumble'] },
  },
  // v2 shells. Unlock order: wiki Unlocks_and_Missions (Jade Forest; Tropics and
  // Glacier). Each secret can't come from its field's default Young.
  'jade-forest': {
    id: 'jade-forest',
    name: 'Jade Forest',
    startingField: 'forest',
    unlocksAtLevel4: 'land',
    unlocksAtLevel6: 'water',
    secret: { id: 'tatsutchi', name: 'Tatsutchi', field: 'forest', eligibleYoungs: ['roar', 'toddle', 'chirp'] },
  },
  'orange-tropics': {
    id: 'orange-tropics',
    name: 'Orange Tropics',
    startingField: 'tropical',
    unlocksAtLevel4: 'ice',
    unlocksAtLevel6: 'forest',
    secret: { id: 'manapatchi', name: 'Manapatchi', field: 'tropical', eligibleYoungs: ['roar', 'toddle', 'lick'] },
  },
  'white-glacier': {
    id: 'white-glacier',
    name: 'White Glacier',
    startingField: 'ice',
    unlocksAtLevel4: 'tropical',
    unlocksAtLevel6: 'forest',
    secret: { id: 'hobohorntchi', name: 'Hobohorntchi', field: 'ice', eligibleYoungs: ['roar', 'glide', 'toddle'] },
  },
  // Neon Planets: planets instead of fields, working the same way. Lv.4 unlock:
  // wiki Unlocks_and_Missions. Full order from Katy (2026-12-04). Secret: wiki
  // character list ("Cannot evolve from Mech Young").
  'neon-planets': {
    id: 'neon-planets',
    name: 'Neon Planets',
    startingField: 'cosmic',
    unlocksAtLevel4: 'new-tamagotchi',
    unlocksAtLevel6: 'tamagotchi',
    secret: { id: 'mimimimitchi', name: 'Mimimimitchi', field: 'cosmic', eligibleYoungs: ['piko', 'slithr', 'orbit'] },
  },
}
