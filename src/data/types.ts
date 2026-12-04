// The shapes of all evolution data. Source of truth: the Tamagotchi fandom wiki
// (Tamagotchi_Paradise/Character_list and /Unlocks_and_Missions).
// v1 covered the original three shells; v2 adds Jade Forest, Orange Tropics and
// White Glacier (the Forest, Tropical and Ice fields). Neon Planets swaps fields
// for three planets that work the same way, so a planet is modelled as a Field.

export type FieldId =
  | 'water' | 'land' | 'sky' | 'forest' | 'tropical' | 'ice'
  | 'cosmic' | 'new-tamagotchi' | 'tamagotchi' // Neon Planets

export type ShellId =
  | 'blue-water' | 'pink-land' | 'purple-sky'
  | 'jade-forest' | 'orange-tropics' | 'white-glacier'
  | 'neon-planets'

export type FoodTypeId =
  | 'seafood' | 'seaweed' | 'plankton' // Water
  | 'meat' | 'carrot' | 'worm' // Land
  | 'chicken' | 'corn' | 'honey' // Sky
  | 'peking-meat' | 'bamboo-grass' | 'pomegranate' // Forest
  | 'tropical-meat' | 'banana' | 'butterflies' // Tropical
  | 'frozen-meat' | 'northern-seafood' | 'red-berries' // Ice
  | 'sparkle-fruit' | 'squiggle-ham' | 'mobius-donut' // Cosmic Planet
  | 'land-food' | 'water-food' | 'sky-food' // New Tamagotchi Planet
  | 'curl-food' | 'sparkl-food' | 'fluffy-food' // Tamagotchi Planet

// A species name. Forest, Tropical and Ice reuse species names (a Forest Roar
// is a different character to a Land Roar), so a Young is only unique within
// its field: always look one up through its field.
export type YoungId =
  | 'glide' | 'leap' | 'paddle' | 'float' // Water
  | 'roar' | 'toddle' | 'lick' | 'sprout' // Land
  | 'flap' | 'chirp' | 'bumble' | 'rocky' // Sky
  | 'piko' | 'slithr' | 'orbit' | 'mech' // Cosmic Planet
  | 'land' | 'water' | 'sky' | 'forest' // New Tamagotchi Planet
  | 'curl' | 'sparkl' | 'fluffy' | 'tama' // Tamagotchi Planet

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
  cellIcon: 'bubble' | 'leaf' | 'cloud' | 'bamboo' | 'hibiscus' | 'snowflake' | 'cosmic' | 'new-tamagotchi' | 'tamagotchi'
  /** Neon Planets calls its fields planets. Changes the on-screen wording only. */
  place?: 'planet'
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
