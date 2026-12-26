import { defineSkill, hit } from "../../../definitions/skills/skillDef"
import { castSkill, clearStatus } from "../../../definitions/skills/triggers"
import type { Displacement } from "../../../engine/distance"
import { MYSTIC_ARTS_CLASS_ID } from "../../../engine/skill"
import { CAST, MYSTIC } from "../ids"
import { DEBUFF, SKILL } from "./ids"

// Global male clip backstep path up to the default interrupt boundary (1.85 s = 111 f).
export const DRIFTING_LANTERNS_DETONATE_MOTION: Displacement = {
  kind: "rootMotion",
  metersAtFrame: [
    [0, 0],
    [3, 0],
    [21, -1.019626],
    [57.24, -1.793809],
    [78.6, -1.846853],
    [87, -1.808937],
    [111, -1.450495],
  ],
}

export const DRIFTING_LANTERNS_DETONATE_TRIGGERS = [
  ...[1, 2, 3, 4, 5].map((stacks) =>
    castSkill({
      target: SKILL.driftingLanternsBlast,
      conditions: [
        { buffId: DEBUFF.skyLanterns, op: "gte", stacks },
        { buffId: DEBUFF.lanternArchery, op: "gte", stacks: 1 },
      ],
    }),
  ),
  clearStatus({
    target: DEBUFF.skyLanterns,
    condition: { buffId: DEBUFF.lanternArchery, op: "gte", stacks: 1 },
  }),
  clearStatus({ target: DEBUFF.lanternArchery }),
]

// Global manifest 27bf9ab8, skill 2300201 (Drifting Lanterns recast):
// Cast time 2.353 s, default interrupt boundary 1.85 s (111 f).
// Requires Lantern Archery (3.487–12.387 s); immediately reserves all uncommitted
// Sky Lanterns stacks and fires one Lantern Blast per stack.
export const driftingLanternsDetonate = defineSkill({
  id: SKILL.driftingLanternsDetonate,
  classId: MYSTIC_ARTS_CLASS_ID,
  name: "Drifting Lanterns (Detonate)",
  shortName: "Drifting Lanterns (Detonate)",
  breakdownName: "Drifting Lanterns",
  tags: [MYSTIC.areaDamage],
  skillType: "mystic",
  weaponOrAttribute: "",
  attributeAttack: "",
  castTag: CAST.driftingLanternsDetonate,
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
      triggers: DRIFTING_LANTERNS_DETONATE_TRIGGERS,
    }),
  ],
  createdAt: "2026-12-26T00:00:00.000Z",
  updatedAt: "2026-12-26T00:00:00.000Z",
})
