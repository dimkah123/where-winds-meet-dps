import { describe, expect, it } from "vitest"
import mixedLantern1Min from "../../src/data/classes/stonesplit-strength/rotations/mixedLantern1Min"
import { INNER_WAY_ID } from "../../src/data/innerWays/ids"
import { burstingNine7Hits } from "../../src/data/skills/mystic/bursting-nine-7-hits"
import { SKILL as MYSTIC_SKILL } from "../../src/data/skills/mystic/ids"
import { LEVEL_ROWS } from "../../src/data/skills/mystic/levelRows"
import { builtinRotationsForClass } from "../../src/engine/builtinLibrary"
import {
  DRIFTING_LANTERNS_ARROW_COEFFICIENTS,
  LANTERN_ARROW_PROJECTILE,
} from "../../src/data/skills/mystic/drifting-lanterns-arrow"
import { LANTERN_BLAST_PROJECTILE } from "../../src/data/skills/mystic/drifting-lanterns-blast"
import { defaultInputs } from "../../src/engine/defaults"
import { makeStep } from "../../src/engine/rotation"
import { makeSkill, projectileTravelFrames } from "../../src/engine/skill"
import { FPS, simulateTimeline } from "../../src/engine/timeline"
import type { Inputs } from "../../src/engine/types"
import { testRotation } from "../builtins"

const CLASS = "stonesplitStrength"

function makeWaitSkill(seconds: number) {
  return makeSkill(CLASS, {
    id: `${CLASS}-test-wait-${Math.round(seconds * 1000)}`,
    name: `Test Wait ${seconds}s`,
    castFrames: seconds * FPS,
    reachMeters: 40,
    approach: "stationary",
    hits: [],
  })
}

function runSteps(
  skillIds: string[],
  options: {
    customSkills?: ReturnType<typeof makeWaitSkill>[]
    preferredDistanceMeters?: number
    overrides?: Partial<Inputs>
  } = {},
) {
  const rotation = testRotation(CLASS, {
    steps: skillIds.map((skillId) => makeStep({ skillId })),
    preferredDistanceMeters: options.preferredDistanceMeters ?? 3,
    fixedWindowSec: undefined,
  })
  return simulateTimeline(
    {
      ...defaultInputs,
      classId: CLASS,
      divinecraft: null,
      customSkills: options.customSkills,
      activeCustomRotation: rotation,
      ...options.overrides,
    },
    { collect: "full" },
  )
}

function damagingHits(result: ReturnType<typeof simulateTimeline>) {
  return (result.timeline ?? []).filter((event) => event.kind === "hit" && event.damage > 0)
}

describe("Drifting Lanterns projectile kinematics", () => {
  it("matches Actual 60 Hz accelerated flight ticks across 1, 3, 5, 10, and 15 m travel", () => {
    const contact = LANTERN_ARROW_PROJECTILE.contactAdvanceMeters ?? 0
    const ticks = [1, 3, 5, 10, 15].map((travelMeters) =>
      Math.ceil(projectileTravelFrames(LANTERN_ARROW_PROJECTILE, travelMeters + contact)),
    )
    expect(ticks).toEqual([8, 17, 24, 37, 49])
  })

  it("caps travel time at the projectile max lifetime", () => {
    expect(projectileTravelFrames(LANTERN_ARROW_PROJECTILE, 200)).toBe(180)
    expect(projectileTravelFrames(LANTERN_BLAST_PROJECTILE, 400)).toBe(300)
  })
})

describe("Drifting Lanterns automatic volley", () => {
  it("fires five delayed arrows spanning 6.4 s with 1.5x primary attribute scaling", () => {
    const row = DRIFTING_LANTERNS_ARROW_COEFFICIENTS
    expect(row.physMultiplier * 5).toBeCloseTo(5.9417358 * 2, 7)
    expect(row.attributeMultiplier).toBeCloseTo(row.physMultiplier * 1.5, 9)
    expect(row.physFixed * 5).toBeCloseTo(980.386407 * 2, 6)

    const result = runSteps([MYSTIC_SKILL.driftingLanterns], { preferredDistanceMeters: 3 })
    const shots = damagingHits(result)
    expect(shots).toHaveLength(5)
    expect(shots[4]!.timeSec - shots[0]!.timeSec).toBeCloseTo(6.4, 1)
    expect(result.perSkill.every((rowItem) => rowItem.breakdownName === "Drifting Lanterns")).toBe(
      true,
    )
  })

  it("lands arrows later at greater target distance", () => {
    const near = damagingHits(
      runSteps([MYSTIC_SKILL.driftingLanterns], { preferredDistanceMeters: 3 }),
    )
    const far = damagingHits(
      runSteps([MYSTIC_SKILL.driftingLanterns], { preferredDistanceMeters: 15 }),
    )
    expect(far).toHaveLength(5)
    expect(far[0]!.frame).toBeGreaterThan(near[0]!.frame)
  })

  it("fires a second full volley when recast 30 s later", () => {
    const wait30 = makeWaitSkill(30)
    const result = runSteps(
      [MYSTIC_SKILL.driftingLanterns, wait30.id, MYSTIC_SKILL.driftingLanterns],
      { customSkills: [wait30] },
    )
    expect(damagingHits(result)).toHaveLength(10)
  })
})

describe("Drifting Lanterns detonation", () => {
  it("detonates all 5 uncommitted lanterns during Lantern Archery and cancels automatic shots", () => {
    const wait2 = makeWaitSkill(2.5)
    const result = runSteps(
      [MYSTIC_SKILL.driftingLanterns, wait2.id, MYSTIC_SKILL.driftingLanternsDetonate],
      { customSkills: [wait2], preferredDistanceMeters: 3 },
    )
    expect(result.invalidStepReasons ?? {}).toEqual({})
    expect(result.invalidStepIds ?? []).toHaveLength(0)
    const hits = damagingHits(result)
    expect(hits).toHaveLength(5)
    expect(hits.every((h) => h.skillName === "Drifting Lanterns (Blast)")).toBe(true)

    const detonateCast = result.casts!.find(
      (cast) => cast.skillName === "Drifting Lanterns (Detonate)",
    )!
    expect(detonateCast.distanceMeters).toBeCloseTo(3 + 1.450495, 3)
  })

  it("preserves a committed first shot and detonates only the 4 uncommitted lanterns", () => {
    // Drifting Lanterns castFrames = 104.24 -> 105 f (1.75 s).
    // Adding 4.75 s wait places Detonate at 6.50 s, between First Shot commitment (6.387 s)
    // and launch (6.787 s), so 1 automatic arrow + 4 manual blasts land.
    const wait = makeWaitSkill(4.75)
    const result = runSteps(
      [MYSTIC_SKILL.driftingLanterns, wait.id, MYSTIC_SKILL.driftingLanternsDetonate],
      { customSkills: [wait], preferredDistanceMeters: 3 },
    )
    expect(result.invalidStepReasons ?? {}).toEqual({})
    expect(result.invalidStepIds ?? []).toHaveLength(0)
    const hits = damagingHits(result)
    const arrows = hits.filter((h) => h.skillName === "Drifting Lanterns (Arrow)")
    const blasts = hits.filter((h) => h.skillName === "Drifting Lanterns (Blast)")
    expect(arrows).toHaveLength(1)
    expect(blasts).toHaveLength(4)
  })

  it("rejects detonation before Lantern Archery opens and after it expires", () => {
    const early = runSteps([MYSTIC_SKILL.driftingLanterns, MYSTIC_SKILL.driftingLanternsDetonate])
    expect(early.invalidStepIds ?? []).toHaveLength(1)
    const earlyHits = damagingHits(early)
    expect(earlyHits.filter((h) => h.skillName === "Drifting Lanterns (Blast)")).toHaveLength(0)
    expect(earlyHits.filter((h) => h.skillName === "Drifting Lanterns (Arrow)")).toHaveLength(5)

    const wait12 = makeWaitSkill(12)
    const late = runSteps(
      [MYSTIC_SKILL.driftingLanterns, wait12.id, MYSTIC_SKILL.driftingLanternsDetonate],
      { customSkills: [wait12] },
    )
    expect(late.invalidStepIds ?? []).toHaveLength(1)
    expect(
      damagingHits(late).filter((h) => h.skillName === "Drifting Lanterns (Blast)"),
    ).toHaveLength(0)
  })

  it("adds one counter arrow on the Perfect Dodge detonation variant", () => {
    const wait2 = makeWaitSkill(2.5)
    const result = runSteps(
      [MYSTIC_SKILL.driftingLanterns, wait2.id, MYSTIC_SKILL.driftingLanternsDetonateDodge],
      { customSkills: [wait2], preferredDistanceMeters: 3 },
    )
    expect(result.invalidStepReasons ?? {}).toEqual({})
    expect(result.invalidStepIds ?? []).toHaveLength(0)
    const hits = damagingHits(result)
    const blasts = hits.filter((h) => h.skillName === "Drifting Lanterns (Blast)")
    const counters = hits.filter(
      (h) => h.skillName === "Drifting Lanterns (Detonate - Perfect Dodge)",
    )
    expect(blasts).toHaveLength(5)
    expect(counters).toHaveLength(1)
  })
})

describe("Drifting Lanterns mystic boost categories", () => {
  it("scales equally with areaMysticBoost, areaDamageMysticBoost, and allMysticBoost, but not singleMysticBoost", () => {
    const base = runSteps([MYSTIC_SKILL.driftingLanterns]).totalDamage
    const withArea = runSteps([MYSTIC_SKILL.driftingLanterns], {
      overrides: { areaMysticBoost: 0.1 },
    }).totalDamage
    const withAreaDamage = runSteps([MYSTIC_SKILL.driftingLanterns], {
      overrides: { areaDamageMysticBoost: 0.1 },
    }).totalDamage
    const withAll = runSteps([MYSTIC_SKILL.driftingLanterns], {
      overrides: { allMysticBoost: 0.1 },
    }).totalDamage
    const withSingle = runSteps([MYSTIC_SKILL.driftingLanterns], {
      overrides: { singleMysticBoost: 0.1 },
    }).totalDamage

    expect(withArea).toBeGreaterThan(base)
    expect(withAreaDamage).toBeCloseTo(withArea, 6)
    expect(withAll).toBeCloseTo(withArea, 6)
    expect(withSingle).toBeCloseTo(base, 6)
  })
})

describe("Mixed + Lantern 1 Min rotation", () => {
  it("runs cleanly with zero illegal casts, zero warnings, and lands all 5 prepull Drifting Lanterns arrows", () => {
    const rotation = builtinRotationsForClass(CLASS).find((r) => r.id === mixedLantern1Min.id)!
    const configs: Array<{ label: string; overrides: Partial<Inputs> }> = [
      {
        label: "live default build",
        overrides: {
          breakthrough: 19,
          mindMethods: [
            { id: INNER_WAY_ID.frostCladNight, name: "Frost-Clad Night", stacks: "tier 6" },
            { id: INNER_WAY_ID.moraleChant, name: "Morale Chant", stacks: "tier 6" },
            { id: INNER_WAY_ID.steadfastDevotion, name: "Steadfast Devotion", stacks: "tier 6" },
            { id: INNER_WAY_ID.throatPierce, name: "Throat-Pierce", stacks: "tier 6" },
          ],
        },
      },
      {
        label: "test server with Envigorated Warrior",
        overrides: {
          breakthrough: 19,
          testServer: true,
          mindMethods: [
            { id: INNER_WAY_ID.frostCladNight, name: "Frost-Clad Night", stacks: "tier 6" },
            { id: INNER_WAY_ID.moraleChant, name: "Morale Chant", stacks: "tier 6" },
            { id: INNER_WAY_ID.steadfastDevotion, name: "Steadfast Devotion", stacks: "tier 6" },
            { id: INNER_WAY_ID.envigoratedWarrior, name: "Envigorated Warrior", stacks: "tier 6" },
          ],
        },
      },
    ]
    for (const { overrides } of configs) {
      const result = simulateTimeline(
        {
          ...defaultInputs,
          classId: CLASS,
          ...overrides,
          activeCustomRotation: rotation,
        },
        { collect: "full" },
      )
      expect(result.invalidStepReasons ?? {}).toEqual({})
      expect(result.invalidStepIds ?? []).toHaveLength(0)
      expect(result.warnings).toEqual([])
      const lanternRow = result.perSkill.find((row) => row.breakdownName === "Drifting Lanterns")
      expect(lanternRow?.count).toBe(5)
      expect(lanternRow?.expectedDamage).toBeGreaterThan(0)
    }
  })

  it("keeps MeterEngine aligned even if a prepull skill has fractional castFrames", () => {
    const fractionalPrepull = makeSkill(CLASS, {
      id: `${CLASS}-test-fractional-prepull`,
      name: "Fractional Prepull",
      prePull: true,
      castFrames: 104.24,
      reachMeters: 40,
      approach: "stationary",
      hits: [],
    })
    const rotation = testRotation(CLASS, {
      steps: [
        makeStep({ skillId: fractionalPrepull.id }),
        makeStep({ skillId: "stonesplitStrength-snowpartingspecial-6hit" }),
        makeStep({ skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" }),
      ],
      pingMs: 30,
      averageFps: 240,
      serverProcessingMs: 32,
      preferredDistanceMeters: 2,
      fixedWindowSec: 60,
    })
    const result = simulateTimeline(
      {
        ...defaultInputs,
        classId: CLASS,
        breakthrough: 19,
        mindMethods: [
          { id: INNER_WAY_ID.frostCladNight, name: "Frost-Clad Night", stacks: "tier 6" },
          { id: INNER_WAY_ID.moraleChant, name: "Morale Chant", stacks: "tier 6" },
          { id: INNER_WAY_ID.steadfastDevotion, name: "Steadfast Devotion", stacks: "tier 6" },
          { id: INNER_WAY_ID.throatPierce, name: "Throat-Pierce", stacks: "tier 6" },
        ],
        customSkills: [fractionalPrepull],
        activeCustomRotation: rotation,
      },
      { collect: "full" },
    )
    expect(result.warnings).toEqual([])
  })

  it("runs all 3 experimental lantern test rotations cleanly within 60s with zero warnings and higher DPS than Mixed 1 Min", () => {
    const baseRotation = builtinRotationsForClass(CLASS).find(
      (r) => r.id === "builtin-stonesplitStrength-mixed-dummy-1-min",
    )!
    const testRotations = builtinRotationsForClass(CLASS).filter((r) => r.experimental)
    expect(testRotations.map((r) => r.id).sort()).toEqual([
      "builtin-stonesplitStrength-mixed-lantern-test-2m",
      "builtin-stonesplitStrength-mixed-lantern-test-bow",
      "builtin-stonesplitStrength-mixed-lantern-test-max",
    ])
    const baseInputs: Inputs = {
      ...defaultInputs,
      classId: CLASS,
      breakthrough: 19,
      mindMethods: [
        { id: INNER_WAY_ID.frostCladNight, name: "Frost-Clad Night", stacks: "tier 6" },
        { id: INNER_WAY_ID.moraleChant, name: "Morale Chant", stacks: "tier 6" },
        { id: INNER_WAY_ID.steadfastDevotion, name: "Steadfast Devotion", stacks: "tier 6" },
        { id: INNER_WAY_ID.throatPierce, name: "Throat-Pierce", stacks: "tier 6" },
      ],
    }
    const baseDps = simulateTimeline({ ...baseInputs, activeCustomRotation: baseRotation }).dps
    for (const rot of testRotations) {
      const res = simulateTimeline({ ...baseInputs, activeCustomRotation: rot }, { collect: "full" })
      expect(res.invalidStepReasons ?? {}).toEqual({})
      expect(res.invalidStepIds ?? []).toHaveLength(0)
      expect(res.warnings).toEqual([])
      expect(res.castDuration).toBeLessThanOrEqual(60.0)
      expect(res.dps).toBeGreaterThan(baseDps)
    }
  })
})

describe("Mystic Tier 6 Level 30 (source Level 81) coefficients", () => {
  it("keeps 1.5x primary attribute scaling and Level 81 values on Bursting Nine and Flute", () => {
    expect(burstingNine7Hits.hits[0]).toMatchObject({
      physMultiplier: 2.5464582,
      attributeMultiplier: 3.8196873,
      physFixed: 420.165603,
    })
    for (const h of burstingNine7Hits.hits) {
      expect(h.attributeMultiplier).toBeCloseTo(h.physMultiplier * 1.5, 9)
    }
    expect(LEVEL_ROWS.fluteStrike.rows["6"]).toMatchObject({
      physMultiplier: 1.490138529152,
      attributeMultiplier: 2.235207793728,
      physFixed: 339.987685588378,
    })
    expect(LEVEL_ROWS.fluteFinisher.rows["6"]).toMatchObject({
      physMultiplier: 3.973702744406,
      attributeMultiplier: 5.960554116609,
      physFixed: 906.633828235674,
    })
  })
})
