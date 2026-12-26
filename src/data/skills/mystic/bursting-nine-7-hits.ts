import { defineSkill, hit } from "../../../definitions/skills/skillDef"
import { MYSTIC_ARTS_CLASS_ID } from "../../../engine/skill"
import { CAST, MYSTIC } from "../ids"
import { WINEBOUND_MYSTIC_RECEIVES } from "../wineboundReceives"
import { SKILL } from "./ids"

// Level 81 (Tier 6, Upgrade Lv 30) base arrow rain hit from Actual:
// 254.64582% Phys (x1.5 primary attribute = 381.96873%) + 420.165603 Phys Bonus.
// In-game mechanics: "On repeated hits, the first hit's damage is reduced to 30%,
// and subsequent hits are reduced to 20%."
const BASE_HIT_COEFFICIENTS = {
  physMultiplier: 2.5464582,
  attributeMultiplier: 3.8196873,
  physFixed: 420.165603,
  attributeFixed: 0,
}

// First repeated hit (30%)
const REPEAT_30_COEFFICIENTS = {
  physMultiplier: 0.76393746,
  attributeMultiplier: 1.14590619,
  physFixed: 126.0496809,
  attributeFixed: 0,
}

// Subsequent repeated hits (20%)
const REPEAT_20_COEFFICIENTS = {
  physMultiplier: 0.50929164,
  attributeMultiplier: 0.76393746,
  physFixed: 84.0331206,
  attributeFixed: 0,
}

export const burstingNine7Hits = defineSkill({
  id: SKILL.burstingNine7Hits,
  classId: MYSTIC_ARTS_CLASS_ID,
  name: "Bursting Nine [7 hits]",
  shortName: "Bursting Nine",
  tags: [MYSTIC.burst],
  skillType: "mystic",
  weaponOrAttribute: "",
  attributeAttack: "",
  castTag: CAST.burstingNine7Hits,
  castFrames: 84,
  triggerable: true,
  vitalityCost: 20,
  reachMeters: 8,
  approach: "stationary",
  receives: WINEBOUND_MYSTIC_RECEIVES,
  hits: [
    hit(0, { frame: 69.75, ...BASE_HIT_COEFFICIENTS }),
    hit(1, { frame: 69.75, ...REPEAT_30_COEFFICIENTS }),
    hit(2, { frame: 69.75, ...REPEAT_20_COEFFICIENTS }),
    hit(3, { frame: 69.75, ...REPEAT_20_COEFFICIENTS }),
    hit(4, { frame: 69.75, ...REPEAT_20_COEFFICIENTS }),
    hit(5, { frame: 69.75, ...REPEAT_20_COEFFICIENTS }),
    hit(6, { frame: 69.75, ...REPEAT_20_COEFFICIENTS }),
  ],
  createdAt: "2026-11-16T00:00:00.000Z",
  updatedAt: "2026-11-16T00:00:00.000Z",
})
