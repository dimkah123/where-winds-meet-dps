import { defineSkill, hit } from "../../../definitions/skills/skillDef"
import { MYSTIC_ARTS_CLASS_ID, type ProjectileSpec } from "../../../engine/skill"
import { CAST, MYSTIC } from "../ids"
import { DEBUFF, SKILL } from "./ids"

// Global manifest 27bf9ab8, skill 2300200, Lv 81 baseline (5.9417358 / 980.386407):
// T6 PvE automatic arrow & dodge counter = 40% of baseline; primary attribute carries 1.5x.
export const DRIFTING_LANTERNS_ARROW_COEFFICIENTS = {
  physMultiplier: 2.37669432,
  attributeMultiplier: 3.56504148,
  physFixed: 392.1545628,
  attributeFixed: 0,
} as const

// Automatic lantern arrow flight: starts at 6 m/s, accelerates at 35 m/s^2 up to 25 m/s,
// max travel 3 s (180 f), subtracting the 0.5 m target hitbox radius.
export const LANTERN_ARROW_PROJECTILE: ProjectileSpec = {
  speedMetersPerSecond: 25,
  acceleration: { initialSpeedMetersPerSecond: 6, metersPerSecondSquared: 35 },
  contactAdvanceMeters: 0.5,
  maxTravelFrames: 180,
}

// First committed shot launches 0.4 s (24 f) after commitment (when all 5 Sky Lanterns are
// still uncommitted); subsequent shots launch 0.8 s (48 f) after commitment.
export const driftingLanternsArrow = defineSkill({
  id: SKILL.driftingLanternsArrow,
  classId: MYSTIC_ARTS_CLASS_ID,
  name: "Drifting Lanterns (Arrow)",
  breakdownName: "Drifting Lanterns",
  tags: [MYSTIC.areaDamage],
  skillType: "mystic",
  weaponOrAttribute: "",
  attributeAttack: "",
  castTag: CAST.driftingLanternsArrow,
  castFrames: 0,
  triggerable: true,
  hits: [
    hit(0, {
      frame: 48,
      projectile: LANTERN_ARROW_PROJECTILE,
      ...DRIFTING_LANTERNS_ARROW_COEFFICIENTS,
      variants: [
        {
          id: "hv-drifting-lanterns-first-shot",
          label: "First Shot",
          conditions: [{ buffId: DEBUFF.skyLanterns, op: "eq", stacks: 5 }],
          frame: 24,
          ...DRIFTING_LANTERNS_ARROW_COEFFICIENTS,
        },
      ],
    }),
  ],
  createdAt: "2026-12-26T00:00:00.000Z",
  updatedAt: "2026-12-26T00:00:00.000Z",
})
