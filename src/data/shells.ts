import type { Field, FieldId, Shell, ShellId } from './types.ts'
import { water } from './fields/water.ts'
import { land } from './fields/land.ts'
import { sky } from './fields/sky.ts'

export const fields: Record<FieldId, Field> = { water, land, sky }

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
}
