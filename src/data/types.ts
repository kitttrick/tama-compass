// The shapes of all evolution data. Source of truth: the Tamagotchi fandom wiki
// (Tamagotchi_Paradise/Character_list and /Unlocks_and_Missions).
// v1 covers the original three shells; v2 adds Forest, Tropical and Ice by
// extending these unions.

export type FieldId = 'water' | 'land' | 'sky'

export type ShellId = 'blue-water' | 'pink-land' | 'purple-sky'

export type FoodTypeId =
  | 'seafood' | 'seaweed' | 'plankton' // Water
  | 'meat' | 'carrot' | 'worm' // Land
  | 'chicken' | 'corn' | 'honey' // Sky

export type YoungId =
  | 'glide' | 'leap' | 'paddle' | 'float' // Water
  | 'roar' | 'toddle' | 'lick' | 'sprout' // Land
  | 'flap' | 'chirp' | 'bumble' | 'rocky' // Sky

export type CareBand = 'perfect' | 'near-perfect' | 'moderate' | 'neglect'

export type Diet = FoodTypeId | 'default' // 'default' = pellets only, or a tie

export interface FoodType {
  id: FoodTypeId
  name: string
  foods: readonly string[] // in-game items that add points to this type
}

export interface Adult {
  id: string // kebab-case; also the image filename in public/tamas/
  name: string
  predatorOrPrey?: 'predator' | 'prey'
}

export interface Young {
  id: YoungId
  name: string
  diet: Diet
  // Keyed by band, so TypeScript errors if any of the four is missing.
  adults: Record<CareBand, Adult>
}

export interface Field {
  id: FieldId
  name: string
  kidName: string
  cellIcon: 'bubble' | 'leaf' | 'cloud'
  foodTypes: readonly FoodType[]
  youngs: readonly Young[]
}

export interface SecretCharacter {
  id: string
  name: string
  field: FieldId
  eligibleYoungs: readonly YoungId[]
}

export interface Shell {
  id: ShellId
  name: string
  startingField: FieldId
  unlocksAtLevel4: FieldId
  unlocksAtLevel6: FieldId
  secret: SecretCharacter
}
