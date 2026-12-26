import { defineSkill, hit } from "../../../definitions/skills/skillDef"
import { MYSTIC_ARTS_CLASS_ID, type ProjectileSpec } from "../../../engine/skill"
import { CAST, MYSTIC } from "../ids"
import { SKILL } from "./ids"

// Global manifest 27bf9ab8, skill 2300201, Lv 81 baseline (5.9417358 / 980.386407):
// T6 PvE manual detonation blast = 28% of baseline per remaining Sky Lantern; primary attribute 1.5x.
export const DRIFTING_LANTERNS_BLAST_COEFFICIENTS = {
  physMultiplier: 1.663686024,
  attributeMultiplier: 2.495529036,
  physFixed: 274.50819396,
  attributeFixed: 0,
} as const

// Manual detonation blast: 0.954 s launch + 0.1 s callback delay = 1.054 s (63.24 f),
// flight 20 -> 50 m/s at 20 m/s^2, 5 s max travel (detonates on expiry).
export const LANTERN_BLAST_PROJECTILE: ProjectileSpec = {
  speedMetersPerSecond: 50,
  acceleration: { initialSpeedMetersPerSecond: 20, metersPerSecondSquared: 20 },
  contactAdvanceMeters: 0.5,
  maxTravelFrames: 300,
}

export const driftingLanternsBlast = defineSkill({
  id: SKILL.driftingLanternsBlast,
  classId: MYSTIC_ARTS_CLASS_ID,
  name: "Drifting Lanterns (Blast)",
  breakdownName: "Drifting Lanterns",
  tags: [MYSTIC.areaDamage],
  skillType: "mystic",
  weaponOrAttribute: "",
  attributeAttack: "",
  castTag: CAST.driftingLanternsBlast,
  castFrames: 0,
  triggerable: true,
  hits: [
    hit(0, {
      frame: 63.24,
      projectile: LANTERN_BLAST_PROJECTILE,
      ...DRIFTING_LANTERNS_BLAST_COEFFICIENTS,
    }),
  ],
  createdAt: "2026-12-26T00:00:00.000Z",
  updatedAt: "2026-12-26T00:00:00.000Z",
})
