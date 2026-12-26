import { defineSkill, hit } from "../../../definitions/skills/skillDef"
import { applyDebuff, castSkill } from "../../../definitions/skills/triggers"
import { MYSTIC_ARTS_CLASS_ID } from "../../../engine/skill"
import { CAST, MYSTIC } from "../ids"
import { DEBUFF, SKILL } from "./ids"

// Prepull cast of Drifting Lanterns: executes before t = 0 with its integer
// interrupt cast duration (104 f ≈ 1.733 s — must stay an integer because
// prePullBound seeds MeterEngine's integer-stepping cursor) so the 5 delayed
// automatic arrows begin landing cleanly inside the opening Flute window.
export const driftingLanternsPrepull = defineSkill({
  id: SKILL.driftingLanternsPrepull,
  classId: MYSTIC_ARTS_CLASS_ID,
  name: "Drifting Lanterns Prepull",
  shortName: "Drifting Lanterns",
  breakdownName: "Drifting Lanterns",
  tags: [MYSTIC.areaDamage],
  skillType: "mystic",
  weaponOrAttribute: "",
  attributeAttack: "",
  castTag: CAST.driftingLanternsPrepull,
  prePull: true,
  castFrames: 104,
  triggerable: true,
  vitalityCost: 50,
  reachMeters: 40,
  approach: "stationary",
  hits: [
    hit(0, {
      frame: 0,
      physMultiplier: 0,
      attributeMultiplier: 0,
      physFixed: 0,
      attributeFixed: 0,
      triggers: [
        applyDebuff({ target: DEBUFF.skyLanterns, stacks: 5 }),
        castSkill({ target: SKILL.driftingLanternsVolley }),
      ],
    }),
  ],
  createdAt: "2026-12-26T00:00:00.000Z",
  updatedAt: "2026-12-26T00:00:00.000Z",
})
