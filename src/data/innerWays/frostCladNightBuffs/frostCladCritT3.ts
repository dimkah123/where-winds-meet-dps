import { defineBuff } from "../../../definitions/skills/buffDef"
import { BUFF, PARAM } from "../../skills/buffs/ids"
import { ROLE } from "../../skills/ids"
import { finalCritAtLeast } from "../../../engine/effects/effect"

// Test Server: Frost-Clad Knight T3 grants guaranteed crit at 75%+ final
// effective crit rate (or +15% crit rate below 75%) to Phalanx Bane Charge,
// Heng Varied Combo, and Assisting Anxi Army soldiers.
export const frostCladCritT3 = defineBuff({
  id: BUFF.frostCladCritT3,
  name: "Frost-Clad Night T3 (Guaranteed Crit)",
  requires: { param: PARAM.frostCladNight, minTier: 3, testServer: true },
  alwaysActive: true,
  affectsAll: true,
  reachesDotTicks: false,
  duration: 9999,
  summary:
    "Phalanx Bane Charge, Heng Varied Combo, and Anxi Army Assist: guaranteed crit at 75% final crit rate or higher, else +15% crit rate",
  effects: (ctx) =>
    ctx.event.kind === "damage" &&
    (ctx.event.tags.has(ROLE.phalanxCharged) ||
      ctx.event.tags.has(ROLE.snowpartingVC) ||
      ctx.event.tags.has(ROLE.anxiSoldier))
      ? [finalCritAtLeast(0.75, 0.15)]
      : [],
})
