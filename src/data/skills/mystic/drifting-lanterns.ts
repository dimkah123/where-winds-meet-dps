import { defineSkill, hit } from "../../../definitions/skills/skillDef"
import { applyDebuff, castSkill } from "../../../definitions/skills/triggers"
import { MYSTIC_ARTS_CLASS_ID } from "../../../engine/skill"
import { CAST, MYSTIC } from "../ids"
import { DEBUFF, SKILL } from "./ids"

// Global manifest 27bf9ab8, skill 2300200 (Drifting Lanterns):
// Cast time 2.465217 s, default interrupt boundary 1.737391 s (~104.24 f), 30 s CD at T4+,
// 50 Vitality in combat. Grants 5 Sky Lanterns (14 s) and delegates the delayed Lantern
// Archery window (3.486957 s) and 5 automatic arrow commitments (6.387–12.387 s) to the
// volley sub-skill so cast-end buff display stays anchored to the cast itself.
export const driftingLanterns = defineSkill({
  id: SKILL.driftingLanterns,
  classId: MYSTIC_ARTS_CLASS_ID,
  name: "Drifting Lanterns",
  shortName: "Drifting Lanterns",
  breakdownName: "Drifting Lanterns",
  tags: [MYSTIC.areaDamage],
  skillType: "mystic",
  weaponOrAttribute: "",
  attributeAttack: "",
  castTag: CAST.driftingLanterns,
  castFrames: 104.24,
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
