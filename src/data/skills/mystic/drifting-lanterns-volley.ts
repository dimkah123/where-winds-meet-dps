import { defineSkill, hit } from "../../../definitions/skills/skillDef"
import { applyDebuff, castSkill, clearStatus } from "../../../definitions/skills/triggers"
import { MYSTIC_ARTS_CLASS_ID } from "../../../engine/skill"
import { CAST, MYSTIC } from "../ids"
import { DEBUFF, SKILL } from "./ids"

function automaticShotTriggers(remainingDurationFrames: number) {
  return [
    castSkill({
      target: SKILL.driftingLanternsArrow,
      condition: { buffId: DEBUFF.skyLanterns, op: "gte", stacks: 1 },
    }),
    clearStatus({
      target: DEBUFF.skyLanterns,
      condition: { buffId: DEBUFF.skyLanterns, op: "eq", stacks: 1 },
    }),
    applyDebuff({
      target: DEBUFF.skyLanterns,
      stacks: -1,
      durationFrames: remainingDurationFrames,
      condition: { buffId: DEBUFF.skyLanterns, op: "gte", stacks: 2 },
    }),
  ]
}

// Delayed trigger schedule spawned at t = 0 by Drifting Lanterns:
// - t = 3.486957 s (209.22 f): opens Lantern Archery (8.9 s recast window)
// - t = 6.386957, 7.886957, 9.386957, 10.870957, 12.386957 s: each check consumes
//   1 Sky Lanterns stack if available and commits an independent arrow launch,
//   sampling the live target distance at commitment time.
export const driftingLanternsVolley = defineSkill({
  id: SKILL.driftingLanternsVolley,
  classId: MYSTIC_ARTS_CLASS_ID,
  name: "Drifting Lanterns (Volley)",
  breakdownName: "Drifting Lanterns",
  tags: [MYSTIC.areaDamage],
  skillType: "mystic",
  weaponOrAttribute: "",
  attributeAttack: "",
  castTag: CAST.driftingLanternsVolley,
  castFrames: 0,
  triggerable: true,
  hits: [
    hit(0, {
      frame: 209.22,
      physMultiplier: 0,
      attributeMultiplier: 0,
      physFixed: 0,
      attributeFixed: 0,
      triggers: [applyDebuff({ target: DEBUFF.lanternArchery, stacks: 1 })],
    }),
    hit(1, {
      frame: 383.22,
      physMultiplier: 0,
      attributeMultiplier: 0,
      physFixed: 0,
      attributeFixed: 0,
      triggers: automaticShotTriggers(457),
    }),
    hit(2, {
      frame: 473.22,
      physMultiplier: 0,
      attributeMultiplier: 0,
      physFixed: 0,
      attributeFixed: 0,
      triggers: automaticShotTriggers(367),
    }),
    hit(3, {
      frame: 563.22,
      physMultiplier: 0,
      attributeMultiplier: 0,
      physFixed: 0,
      attributeFixed: 0,
      triggers: automaticShotTriggers(277),
    }),
    hit(4, {
      frame: 652.26,
      physMultiplier: 0,
      attributeMultiplier: 0,
      physFixed: 0,
      attributeFixed: 0,
      triggers: automaticShotTriggers(188),
    }),
    hit(5, {
      frame: 743.22,
      physMultiplier: 0,
      attributeMultiplier: 0,
      physFixed: 0,
      attributeFixed: 0,
      triggers: automaticShotTriggers(97),
    }),
  ],
  createdAt: "2026-12-26T00:00:00.000Z",
  updatedAt: "2026-12-26T00:00:00.000Z",
})
