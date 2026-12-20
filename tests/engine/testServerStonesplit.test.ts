import { describe, expect, it } from "vitest"
import { buffDefsForClass, groupBuffDefs } from "../../src/engine/buffs/data"
import { runEngine, TOTALS_RUN } from "../../src/engine/dps"
import { defaultInputs } from "../../src/engine/defaults"
import { withDerivedStats } from "../../src/engine/derivedInputs"
import { applySetBonuses } from "../../src/engine/setBonuses"
import { makeSkill } from "../../src/engine/skill"
import { BUFF } from "../../src/data/skills/buffs/ids"
import { CAST, PROP, ROLE, WEAPON } from "../../src/data/skills/ids"
import { cleftpeak } from "../../src/data/sets/cleftpeak"
import { SKILL } from "../../src/data/skills/stonesplit-strength/ids"
import { anxisoldierheng } from "../../src/data/skills/stonesplit-strength/anxisoldierheng"
import { anxisoldiermojump } from "../../src/data/skills/stonesplit-strength/anxisoldiermojump"
import { phalanxchargedS3 } from "../../src/data/skills/stonesplit-strength/phalanxcharged-s3"
import { snowpartingvc } from "../../src/data/skills/stonesplit-strength/snowpartingvc"
import { snowpartingcharged } from "../../src/data/skills/stonesplit-strength/snowpartingcharged"
import { bladeMomentumMeter } from "../../src/data/classes/stonesplit-strength/bladeMomentumMeter"
import { buffEngineWith, exhaustedFrom } from "../helpers/qiBars"
import { landDamageHit } from "../helpers/landDamageHit"
import { DEFAULT_AVERAGE_FPS, DEFAULT_PING_MS, DEFAULT_SERVER_PROCESSING_MS } from "../../src/engine/pingFps"
import { DEFAULT_PREFERRED_DISTANCE_METERS } from "../../src/engine/distance"
import { effectiveRates } from "../../src/engine/panel"
import { graduationInputs } from "../../src/engine/graduation"
import { finalHitOutcomeRates } from "../../src/ui/components/stats-overview-panel/finalHitOutcomeRates"
import pureHengTestServerBuild from "../../src/data/classes/stonesplit-strength/graduationBuilds/pureHengTestServerBuild"
import pureHengBow1Min from "../../src/data/classes/stonesplit-strength/rotations/pureHengBow1Min"
import type { Rotation } from "../../src/engine/rotation"
import type { Inputs } from "../../src/engine/types"

const CLASS = "stonesplitStrength"

function engineWith(params: Record<string, unknown>, qiReader?: ReturnType<typeof exhaustedFrom>) {
  return buffEngineWith(
    { classId: CLASS, ...params },
    buffDefsForClass(CLASS),
    groupBuffDefs(),
    qiReader,
  )
}

function customRotation(skillIds: string[]): Rotation {
  return {
    id: "rot-test-server-probe",
    name: "Probe",
    classId: CLASS,
    steps: skillIds.map((skillId, i) => ({ id: `step-${i}`, skillId })),
    permanentBuffIds: [],
    pingMs: DEFAULT_PING_MS,
    averageFps: DEFAULT_AVERAGE_FPS,
    serverProcessingMs: DEFAULT_SERVER_PROCESSING_MS,
    preferredDistanceMeters: DEFAULT_PREFERRED_DISTANCE_METERS,
    createdAt: "2026-12-20T00:00:00.000Z",
    updatedAt: "2026-12-20T00:00:00.000Z",
  }
}

function inputsFor(overrides: Partial<Inputs>): Inputs {
  return applySetBonuses(
    withDerivedStats({
      ...defaultInputs,
      classId: CLASS,
      dummyMode: true,
      useGraduationQiBreak: false,
      selectedBuiltinRotationId: null,
      ...overrides,
    }),
  )
}

describe("Test Server: Frost-Clad Knight tier shifts & new T3", () => {
  it("moves original T1 Anxi Heng summon to Base (T0) on Test Server only", () => {
    const rot = customRotation([
      SKILL.phalanxspecialPrepull,
      SKILL.deflect,
      SKILL.snowpartingdualPrepull,
      SKILL.snowpartingspecial,
      SKILL.snowpartingvc,
    ])
    const baseMind: Inputs["mindMethods"] = [
      { id: "frostCladNight", name: "Frost-Clad Night", stacks: "tier 0" },
      { name: "", stacks: "" },
      { name: "", stacks: "" },
      { name: "", stacks: "" },
    ]

    const live = runEngine(inputsFor({ activeCustomRotation: rot, mindMethods: baseMind }), {
      qiBar: "own",
    })
    const test = runEngine(
      inputsFor({ activeCustomRotation: rot, mindMethods: baseMind, testServer: true }),
      { qiBar: "own" },
    )

    expect(live.perSkill.some((s) => s.name === "AnxiSoldierHeng")).toBe(false)
    expect(test.perSkill.some((s) => s.name === "AnxiSoldierHeng")).toBe(true)
  })

  it("moves original T3 Snowbreak Spring grant & +12.5 Blade Momentum refund to T1 on Test Server only", () => {
    const rot = customRotation([
      SKILL.snowpartingdualPrepull,
      SKILL.snowpartingspecial,
      SKILL.snowpartingvc,
    ])
    const t1Mind: Inputs["mindMethods"] = [
      { id: "frostCladNight", name: "Frost-Clad Night", stacks: "tier 1" },
      { name: "", stacks: "" },
      { name: "", stacks: "" },
      { name: "", stacks: "" },
    ]

    const live = runEngine(inputsFor({ activeCustomRotation: rot, mindMethods: t1Mind }), {
      qiBar: "own",
    })
    const test = runEngine(
      inputsFor({ activeCustomRotation: rot, mindMethods: t1Mind, testServer: true }),
      { qiBar: "own" },
    )

    // On Live at T1, snowpartingdualPrepull does not grant snowbreakSpringAvailable,
    // so snowpartingvc is invalid. On Test Server at T1, it IS valid and refunds +12.5 BM.
    expect(live.invalidStepIds ?? []).toContain("step-2")
    expect(test.invalidStepIds ?? []).not.toContain("step-2")

    // Also verify +12.5 Blade Momentum refund at T1 on Test Server vs Live (with deflect opening VC)
    const bmRot = customRotation([
      SKILL.deflect,
      SKILL.snowpartingvc,
      SKILL.snowpartingcharged,
    ])
    const bmLive = runEngine(inputsFor({ activeCustomRotation: bmRot, mindMethods: t1Mind }), {
      qiBar: "own",
    })
    const bmTest = runEngine(
      inputsFor({ activeCustomRotation: bmRot, mindMethods: t1Mind, testServer: true }),
      { qiBar: "own" },
    )
    const bmAfterVcLive =
      bmLive.casts?.[2]?.meterLevels?.find((m) => m.id === bladeMomentumMeter.id)?.amount ?? 0
    const bmAfterVcTest =
      bmTest.casts?.[2]?.meterLevels?.find((m) => m.id === bladeMomentumMeter.id)?.amount ?? 0
    expect(bmAfterVcTest - bmAfterVcLive).toBeCloseTo(12.5, 5)
  })

  it("grants guaranteed crit at >=75% (else +15%) on Phalanx Charge, Heng VC, and Anxi Soldiers at Frost-Clad T3+ on Test Server", () => {
    const liveT3 = engineWith({ frostCladNight: true, frostCladNightTier: 3 })
    const testT2 = engineWith({ frostCladNight: true, frostCladNightTier: 2, testServer: true })
    const testT3 = engineWith({ frostCladNight: true, frostCladNightTier: 3, testServer: true })

    for (const target of [phalanxchargedS3, snowpartingvc, anxisoldierheng, anxisoldiermojump]) {
      expect(liveT3.calculateDamageEffects(target, 1).conditionalFinalCrit).toBeNull()
      expect(testT2.calculateDamageEffects(target, 1).conditionalFinalCrit).toBeNull()
      expect(testT3.calculateDamageEffects(target, 1).conditionalFinalCrit).toEqual({
        threshold: 0.75,
        bonusBelowThreshold: 0.15,
      })
    }

    // Unrelated Heng skills do NOT receive Frost-Clad T3 guaranteed crit
    expect(testT3.calculateDamageEffects(snowpartingcharged, 1).conditionalFinalCrit).toBeNull()
  })
})

describe("Test Server: Steadfast Devotion T1 Anxi +10% & T3 crit removal", () => {
  it("increases base Anxi soldier damage by 10% at T1+ on Test Server and stacks additively with Frost-Clad T4 (+40% -> 1.5x)", () => {
    const live = engineWith({ steadfastDevotion: true, steadfastDevotionTier: 1 })
    const test = engineWith({
      steadfastDevotion: true,
      steadfastDevotionTier: 1,
      testServer: true,
    })

    expect(live.calculateDamageEffects(anxisoldiermojump, 1).damageFactor).toBeCloseTo(1, 9)
    expect(test.calculateDamageEffects(anxisoldiermojump, 1).damageFactor).toBeCloseTo(1.1, 9)
    expect(test.calculateDamageEffects(anxisoldierheng, 1).damageFactor).toBeCloseTo(1.1, 9)
    // Non-Anxi skill unaffected
    expect(test.calculateDamageEffects(phalanxchargedS3, 1).damageFactor).toBeCloseTo(1, 9)

    // Additive stacking with Frost-Clad T4 IP Consume: 1 + 0.10 + 0.40 = 1.50
    const testBoth = engineWith({
      frostCladNight: true,
      frostCladNightTier: 4,
      steadfastDevotion: true,
      steadfastDevotionTier: 1,
      testServer: true,
    })
    expect(
      testBoth.calculateDamageEffects(anxisoldierheng, 1, [BUFF.frostCladSnowbreakIPConsume])
        .damageFactor,
    ).toBeCloseTo(1.5, 9)

    // Without Steadfast Devotion, Frost-Clad T4 IP Consume stays 1.40
    const testFrostOnly = engineWith({
      frostCladNight: true,
      frostCladNightTier: 4,
      testServer: true,
    })
    expect(
      testFrostOnly.calculateDamageEffects(anxisoldierheng, 1, [BUFF.frostCladSnowbreakIPConsume])
        .damageFactor,
    ).toBeCloseTo(1.4, 9)
  })

  it("removes conditionalFinalCrit from Mountain Splitter (T3 & T6 Exhausted) on Test Server while keeping +10% critDamageBoost", () => {
    const live = engineWith({ steadfastDevotion: true, steadfastDevotionTier: 3 })
    live.processSkillCast(CAST.snowpartingSpecial, 0, { castTime: 1 }, false, [BUFF.innerPassion])
    live.processSkillCast(CAST.anxiSoldierMoJump, 1.5, {}, true, [BUFF.mountainSplitter])

    const test = engineWith({
      steadfastDevotion: true,
      steadfastDevotionTier: 3,
      testServer: true,
    })
    test.processSkillCast(CAST.snowpartingSpecial, 0, { castTime: 1 }, false, [BUFF.innerPassion])
    test.processSkillCast(CAST.anxiSoldierMoJump, 1.5, {}, true, [BUFF.mountainSplitter])

    const liveRes = live.calculateDamageEffects(phalanxchargedS3, 2)
    const testRes = test.calculateDamageEffects(phalanxchargedS3, 2)

    expect(liveRes.conditionalFinalCrit).toEqual({ threshold: 0.75, bonusBelowThreshold: 0.15 })
    expect(liveRes.breakdown[BUFF.mountainSplitter]).toBeCloseTo(0.1, 9)

    expect(testRes.conditionalFinalCrit).toBeNull()
    expect(testRes.breakdown[BUFF.mountainSplitter]).toBeCloseTo(0.1, 9)

    // Exhausted T6 branch
    const testExh = engineWith(
      { steadfastDevotion: true, steadfastDevotionTier: 6, testServer: true },
      exhaustedFrom(0, 30),
    )
    const exhRes = testExh.calculateDamageEffects(phalanxchargedS3, 2)
    expect(exhRes.conditionalFinalCrit).toBeNull()
    expect(exhRes.breakdown[BUFF.mountainSplitterExhausted]).toBeCloseTo(0.1, 9)
  })
})

describe("Test Server: Shattered Ridge (Cleftpeak) 4pc buff", () => {
  const receiving = makeSkill(CLASS, {
    name: "probe",
    tags: [WEAPON.hengBlade, PROP.cleftpeakBoost, ROLE.snowpartingVC],
    receives: [BUFF.cleftpeakDeflect],
  })

  function totalAllDmg(e: ReturnType<typeof engineWith>, time: number) {
    return e
      .calculateDamageEffects(receiving, time)
      .effects.filter((ef) => ef.statKey === "allDamageBoost")
      .reduce((sum, ef) => sum + ef.amount, 0)
  }

  it("keeps 1%/stack, +8% at 5 stacks, 5.1s duration on Live", () => {
    const live = engineWith({ armorSet: cleftpeak.siteKey })
    for (let i = 0; i < 5; i++) landDamageHit(live, i * 0.1, receiving)
    // At t = 0.5: 5 * 0.01 + 0.08 = 0.13
    expect(totalAllDmg(live, 0.5)).toBeCloseTo(0.13, 9)
    // Last hit at 0.4 -> expires at 5.5
    expect(totalAllDmg(live, 5.4)).toBeCloseTo(0.13, 9)
    expect(totalAllDmg(live, 5.6)).toBeCloseTo(0, 9)
  })

  it("upgrades to 1.2%/stack, +10% at 5 stacks, 8.1s duration on Test Server", () => {
    const test = engineWith({ armorSet: cleftpeak.siteKey, testServer: true })
    for (let i = 0; i < 5; i++) landDamageHit(test, i * 0.1, receiving)
    // At t = 0.5: 5 * 0.012 + 0.10 = 0.16
    expect(totalAllDmg(test, 0.5)).toBeCloseTo(0.16, 9)
    // Last hit at 0.4 -> active at 8.4 (8.1s duration -> expires at 8.5), expired at 8.6
    expect(totalAllDmg(test, 8.4)).toBeCloseTo(0.16, 9)
    expect(totalAllDmg(test, 8.6)).toBeCloseTo(0, 9)
  })
})

describe("Test Server: Pure Heng DPS reacts to Test Server flag", () => {
  it("increases Pure Heng DPS on Test Server compared to Live", () => {
    const base = inputsFor({
      selectedBuiltinRotationId: "builtin-stonesplitStrength-pure-heng-1-min",
      activeCustomRotation: null,
      mindMethods: [
        { id: "frostCladNight", name: "Frost-Clad Night", stacks: "tier 6" },
        { id: "moraleChant", name: "Morale Chant", stacks: "tier 6" },
        { id: "throatPierce", name: "Throat Pierce", stacks: "tier 6" },
        { id: "envigoratedWarrior", name: "Envigorated Warrior", stacks: "tier 6" },
      ],
    })
    const liveDps = runEngine(base, { ...TOTALS_RUN, qiBar: "own" }).dps
    const testDps = runEngine({ ...base, testServer: true }, { ...TOTALS_RUN, qiBar: "own" }).dps
    expect(testDps).toBeGreaterThan(liveDps)
  })

  it("Pure Heng Test Server graduation build hits >=75% effective crit on both Max Rolls and Relayed 94% at BT 19", () => {
    for (const variant of ["maxRolls", "relayed"] as const) {
      const bench = graduationInputs(
        {
          ...defaultInputs,
          classId: CLASS,
          breakthrough: 19,
          graduationBuildId: pureHengTestServerBuild.id,
          testServer: true,
        },
        variant,
      )
      expect(bench).not.toBeNull()
      const eng = applySetBonuses(withDerivedStats(bench!))
      const eff = effectiveRates(eng)
      const rates = finalHitOutcomeRates({
        precision: eff.precision,
        critRate: eff.critRate,
        directCritRate: eng.directCritRate,
        affinityRate: eff.affinityRate,
        directAffinityRate: eng.directAffinityRate,
      })
      expect(rates.critRate).toBeGreaterThanOrEqual(0.75)
      const dps = runEngine(eng, { ...TOTALS_RUN, qiBar: "own" }).dps
      expect(dps).toBeGreaterThan(variant === "maxRolls" ? 96000 : 92000)
    }
  })

  it("PhalanxQ (Soul) refreshes Iron Guards for 30s without Steadfast Devotion even within 20s", () => {
    const e = engineWith({ maxPhysAttack: 750 })
    e.processSkillCast(CAST.phalanxSpecial, 0, { castTime: 1 }, false, [BUFF.ironGuards])
    expect(e.isBuffActiveAtTime(BUFF.ironGuards, 29)).toBe(true)
    // Refresh from PhalanxQ (Soul) at 15s (within PhalanxSpecial's 20s cooldown) extends to 45s
    e.processSkillCast(CAST.phalanxQSoul, 15, { castTime: 1 }, false, [BUFF.ironGuards])
    expect(e.isBuffActiveAtTime(BUFF.ironGuards, 44)).toBe(true)
    expect(e.isBuffActiveAtTime(BUFF.ironGuards, 46)).toBe(false)
  })

  it("Pure Heng + Bow 1 Min rotation runs legally with zero invalid steps on both Live and Test Server", () => {
    const bench = graduationInputs(
      {
        ...defaultInputs,
        classId: CLASS,
        breakthrough: 19,
        graduationBuildId: pureHengTestServerBuild.id,
        testServer: true,
      },
      "maxRolls",
    )!
    for (const testServer of [false, true]) {
      const eng = applySetBonuses(
        withDerivedStats({
          ...bench,
          selectedBuiltinRotationId: pureHengBow1Min.id,
          activeCustomRotation: null,
          testServer,
        }),
      )
      const res = runEngine(eng, { qiBar: "own" })
      expect(res.invalidStepIds ?? []).toEqual([])
      expect(res.rotationDuration).toBe(60)
      expect(res.dps).toBeGreaterThan(testServer ? 96000 : 88000)
    }
  })
})
