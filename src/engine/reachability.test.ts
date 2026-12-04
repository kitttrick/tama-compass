// Run with `npm test` (Node's built-in test runner, no extra packages).
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { findReachable, dominantYoung, currentBand, type Route } from './reachability.ts'
import { fields, shells } from '../data/shells.ts'

const names = (routes: Route[]) => routes.map((r) => r.adultName)
const isPerfect = (r: Route) => r.outcome.kind === 'care' && r.outcome.band === 'perfect'

describe("Katy's examples", () => {
  it('4 leaves + 1 carrot + 1 mistake is on track for Mimitchi', () => {
    const result = findReachable({
      shell: 'pink-land', stage: 'kid', generation: 1, field: 'land',
      foodIcons: { carrot: 1 }, careMistakes: 1,
    })
    assert.equal(result.onTrackFor?.adultName, 'Mimitchi')
    assert.equal(result.onTrackFor?.young, 'toddle')
  })

  it('Purple Sky, 4 clouds, 1 mistake has no Perfect adults left', () => {
    const result = findReachable({ shell: 'purple-sky', stage: 'kid', field: 'sky', careMistakes: 1 })
    assert.ok(result.routes.length > 0)
    assert.equal(result.routes.filter(isPerfect).length, 0)
  })
})

describe('Baby', () => {
  it('unknown generation shows all three fields, tagging the locked ones', () => {
    const { routes } = findReachable({ shell: 'blue-water', stage: 'baby' })
    // 3 fields x 16 adults, plus Mermarintchi once per eligible Young (3).
    assert.equal(routes.length, 48 + 3)
    assert.ok(routes.filter((r) => r.field === 'water').every((r) => r.lockedUntilLevel === undefined))
    assert.ok(routes.filter((r) => r.field === 'sky').every((r) => r.lockedUntilLevel === 4))
    assert.ok(routes.filter((r) => r.field === 'land').every((r) => r.lockedUntilLevel === 6))
  })

  it('1st generation only has the starting field, with nothing tagged', () => {
    const { routes } = findReachable({ shell: 'blue-water', stage: 'baby', generation: 1 })
    assert.equal(routes.length, 16 + 3)
    assert.ok(routes.every((r) => r.field === 'water' && r.lockedUntilLevel === undefined))
  })
})

describe('Kid', () => {
  it('other unlocked fields need a field switch; ones not unlocked are hidden', () => {
    const { routes } = findReachable({ shell: 'blue-water', stage: 'kid', generation: 2, field: 'water' })
    assert.ok(routes.filter((r) => r.field === 'water').every((r) => !r.needsFieldSwitch))
    assert.ok(routes.filter((r) => r.field === 'sky').every((r) => r.needsFieldSwitch))
    assert.equal(routes.filter((r) => r.field === 'land').length, 0)
  })

  it("a Kid outside its shell's home field needs a switch to reach the secret", () => {
    const { routes } = findReachable({ shell: 'pink-land', stage: 'kid', generation: 2, field: 'water' })
    const secrets = routes.filter((r) => r.adultName === 'Chodracotchi')
    assert.equal(secrets.length, 3)
    assert.ok(secrets.every((r) => r.needsFieldSwitch))
  })

  it('a field not unlocked for its generation is rejected', () => {
    assert.throws(() => findReachable({ shell: 'blue-water', stage: 'kid', generation: 1, field: 'sky' }))
  })
})

describe('Young', () => {
  it('an eligible Young can still reach the secret, even at max mistakes', () => {
    const { routes } = findReachable({
      shell: 'blue-water', stage: 'young', field: 'water', young: 'glide', careMistakes: 6,
    })
    assert.equal(routes.length, 2)
    assert.ok(names(routes).includes('Mermarintchi'))
    assert.ok(routes.some((r) => r.outcome.kind === 'care' && r.outcome.band === 'neglect'))
  })

  it('the default-diet Young has no secret', () => {
    const { routes } = findReachable({ shell: 'blue-water', stage: 'young', field: 'water', young: 'float' })
    assert.equal(routes.length, 4)
    assert.ok(!names(routes).includes('Mermarintchi'))
  })

  it("a Young from a different field is rejected", () => {
    assert.throws(() => findReachable({ shell: 'blue-water', stage: 'young', field: 'water', young: 'roar' }))
  })

  it('rejects a negative mistake count', () => {
    assert.throws(() => findReachable({ shell: 'blue-water', stage: 'baby', careMistakes: -1 }))
  })
})

describe('helpers', () => {
  it('a food tie or no food gives the default Young', () => {
    assert.equal(dominantYoung(fields.land, { carrot: 2, meat: 2 }).id, 'sprout')
    assert.equal(dominantYoung(fields.land, {}).id, 'sprout')
    assert.equal(dominantYoung(fields.land, { worm: 3, meat: 1 }).id, 'lick')
  })

  it("other fields' food counts as an undetermined pile (Katy, 2026-11-25)", () => {
    assert.equal(dominantYoung(fields.land, { corn: 4 }).id, 'sprout')
    assert.equal(dominantYoung(fields.land, { carrot: 1, corn: 3 }).id, 'sprout')
    assert.equal(dominantYoung(fields.land, { carrot: 2, corn: 2 }).id, 'sprout')
    assert.equal(dominantYoung(fields.land, { carrot: 3, corn: 1 }).id, 'toddle')
    // Different off-field foods add into one pile: 2 carrot vs 1 corn + 1 honey is a tie.
    assert.equal(dominantYoung(fields.land, { carrot: 2, corn: 1, honey: 1 }).id, 'sprout')
  })

  it('Perfect needs 5+ rice ball and sun fills as well as 0 mistakes', () => {
    assert.equal(currentBand(0), 'near-perfect')
    assert.equal(currentBand(0, 5, 4), 'near-perfect')
    assert.equal(currentBand(0, 5, 5), 'perfect')
    assert.equal(currentBand(1), 'near-perfect')
    assert.equal(currentBand(2), 'moderate')
    assert.equal(currentBand(5), 'moderate')
    assert.equal(currentBand(6), 'neglect')
  })
})

describe('v2 shells', () => {
  it('White Glacier unlocks Tropical at Lv.4 and Forest at Lv.6', () => {
    const { routes } = findReachable({ shell: 'white-glacier', stage: 'baby' })
    assert.ok(routes.filter((r) => r.field === 'ice').every((r) => r.lockedUntilLevel === undefined))
    assert.ok(routes.filter((r) => r.field === 'tropical').every((r) => r.lockedUntilLevel === 4))
    assert.ok(routes.filter((r) => r.field === 'forest').every((r) => r.lockedUntilLevel === 6))
  })

  it('a Forest Roar grows into Forest adults, not Land ones', () => {
    const { routes } = findReachable({ shell: 'jade-forest', stage: 'young', field: 'forest', young: 'roar' })
    assert.deepEqual(names(routes), ['Forest Horhotchi', 'Konkotchi', 'Tigaotchi', 'Tanoontchi', 'Tatsutchi'])
  })

  it("the default Young can't become the secret", () => {
    const { routes } = findReachable({ shell: 'orange-tropics', stage: 'young', field: 'tropical', young: 'sprout' })
    assert.ok(!names(routes).includes('Manapatchi'))
  })
})

describe('Neon Planets', () => {
  it('starts on Cosmic, unlocks New Tamagotchi at Lv.4 and Tamagotchi at Lv.6', () => {
    const { routes } = findReachable({ shell: 'neon-planets', stage: 'baby' })
    assert.ok(routes.filter((r) => r.field === 'cosmic').every((r) => r.lockedUntilLevel === undefined))
    assert.ok(routes.filter((r) => r.field === 'new-tamagotchi').every((r) => r.lockedUntilLevel === 4))
    assert.ok(routes.filter((r) => r.field === 'tamagotchi').every((r) => r.lockedUntilLevel === 6))
  })

  it('a Piko Young can become Mimimimitchi, a Mech Young cannot', () => {
    const piko = findReachable({ shell: 'neon-planets', stage: 'young', field: 'cosmic', young: 'piko' })
    assert.deepEqual(names(piko.routes), ['Cosmitchi', 'Hoshimortchi', 'Uchutchi', 'Kumamutchi', 'Mimimimitchi'])
    const mech = findReachable({ shell: 'neon-planets', stage: 'young', field: 'cosmic', young: 'mech' })
    assert.ok(!names(mech.routes).includes('Mimimimitchi'))
  })

  it("a New Tamagotchi Planet Land Young grows into the original Land adults", () => {
    const { routes } = findReachable({ shell: 'neon-planets', stage: 'young', field: 'new-tamagotchi', young: 'land' })
    assert.deepEqual(names(routes), ['Meowtchi', 'Okojotchi', 'Molmotchi', 'Tenatchi'])
  })
})

describe('data sanity', () => {
  it('has 129 unique characters, matching the wiki', () => {
    const adults = Object.values(fields).flatMap((f) => f.youngs.flatMap((y) => Object.values(y.adults).map((a) => a.id)))
    const secrets = Object.values(shells).map((s) => s.secret.id)
    const all = [...adults, ...secrets]
    // 9 fields/planets x 16 adult slots + 7 secrets = 151 slots. Kuchipatchi
    // fills a slot in Sky and Forest (wiki Predator page: "Sky, Forest"), and
    // Neon Planets' 48 slots bring only 28 new characters: all 16 on New
    // Tamagotchi Planet and 5 on Tamagotchi Planet (Furawatchi and the Tama
    // Young's four) already exist elsewhere.
    assert.equal(all.length, 151)
    assert.equal(new Set(all).size, 129)
  })

  it('every character has a sprite in public/tamas/', () => {
    const ids = [
      ...Object.values(fields).flatMap((f) => f.youngs.flatMap((y) => Object.values(y.adults).map((a) => a.id))),
      ...Object.values(shells).map((s) => s.secret.id),
    ]
    const missing = ids.filter((id) => !existsSync(new URL(`../../public/tamas/${id}.webp`, import.meta.url)))
    assert.deepEqual(missing, [])
  })
})
