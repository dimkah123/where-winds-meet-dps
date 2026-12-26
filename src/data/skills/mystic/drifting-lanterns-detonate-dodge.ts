import { defineSkill, hit } from "../../../definitions/skills/skillDef"
import { castSkill } from "../../../definitions/skills/triggers"
import { MYSTIC_ARTS_CLASS_ID, type ProjectileSpec } from "../../../engine/skill"
import { BUFF } from "../buffs/ids"
import { CAST, MYSTIC } from "../ids"
import { DRIFTING_LANTERNS_ARROW_COEFFICIENTS } from "./drifting-lanterns-arrow"
import {
  DRIFTING_LANTERNS_DETONATE_MOTION,
  DRIFTING_LANTERNS_DETONATE_TRIGGERS,
} from "./drifting-lanterns-detonate"
import { DEBUFF, SKILL } from "./ids"

// Perfect-dodge counter arrow: fires at 0.954 s (57.24 f), flight 20 -> 50 m/s at 50 m/s^2.
const LANTERN_COUNTER_PROJECTILE: ProjectileSpec = {
  speedMetersPerSecond: 50,
  acceleration: { initialSpeedMetersPerSecond: 20, metersPerSecondSquared: 50 },
  contactAdvanceMeters: 0.5,
  maxTravelFrames: 300,
}

// Drifting Lanterns recast when an attack (enemy hit or committed self-splash) lands inside
// the 0.05–0.35 s backstep dodge window: triggers Perfect Dodge rewards and fires one extra
// counter arrow (40% baseline) at 0.954 s.
export const driftingLanternsDetonateDodge = defineSkill({
  id: SKILL.driftingLanternsDetonateDodge,
  classId: MYSTIC_ARTS_CLASS_ID,
  name: "Drifting Lanterns (Detonate - Perfect Dodge)",
  shortName: "Drifting Lanterns (Dodge)",
  breakdownName: "Drifting Lanterns",
  tags: [MYSTIC.areaDamage],
  skillType: "mystic",
  weaponOrAttribute: "",
  attributeAttack: "",
  castTag: CAST.driftingLanternsDetonateDodge,
  triggersBuffs: [BUFF.mirageBonus, BUFF.disintegration],
  castFrames: 111,
  triggerable: true,
  reachMeters: 40,
  approach: "stationary",
  displacement: DRIFTING_LANTERNS_DETONATE_MOTION,
  castConditions: [{ buffId: DEBUFF.lanternArchery, op: "gte", stacks: 1 }],
  hits: [
    hit(0, {
      frame: 0,
      physMultiplier: 0,
      attributeMultiplier: 0,
      physFixed: 0,
      attributeFixed: 0,
      triggers: [
        castSkill({
          target: SKILL.ghostlyAfterimage,
          conditions: [
            { buffId: BUFF.ghostlyStepsUmbra, op: "gte", stacks: 1 },
            { buffId: DEBUFF.lanternArchery, op: "gte", stacks: 1 },
          ],
        }),
        ...DRIFTING_LANTERNS_DETONATE_TRIGGERS,
      ],
    }),
    hit(1, {
      frame: 57.24,
      projectile: LANTERN_COUNTER_PROJECTILE,
      ...DRIFTING_LANTERNS_ARROW_COEFFICIENTS,
      conditions: [{ buffId: DEBUFF.lanternArchery, op: "gte", stacks: 1 }],
    }),
  ],
  createdAt: "2026-12-26T00:00:00.000Z",
  updatedAt: "2026-12-26T00:00:00.000Z",
})
