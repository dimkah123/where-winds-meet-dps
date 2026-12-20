import { defineBuff } from "../../../definitions/skills/buffDef"
import { BUFF, PARAM } from "../../skills/buffs/ids"
import { ROLE } from "../../skills/ids"
import { damageMultiplier } from "../../../engine/effects/effect"

// Test Server: Steadfast Devotion T1 increases base Anxi soldier damage to
// non-players by 10%. Additive with Frost-Clad Knight T4's +40% Anxi assist
// base damage bonus (handled in `frostCladSnowbreakIPConsume`).
export const steadfastDevotionAnxiBaseDamage = defineBuff({
  id: BUFF.steadfastDevotionAnxiBaseDamage,
  name: "Steadfast Devotion T1 (Anxi Army)",
  requires: { param: PARAM.steadfastDevotion, minTier: 1, testServer: true },
  alwaysActive: true,
  affectsAll: true,
  reachesDotTicks: false,
  duration: 9999,
  summary: "Anxi Army Assist ×1.10 base damage against non-player targets",
  effects: (ctx) =>
    ctx.event.kind === "damage" && ctx.event.tags.has(ROLE.anxiSoldier)
      ? [damageMultiplier(1.1)]
      : [],
})
