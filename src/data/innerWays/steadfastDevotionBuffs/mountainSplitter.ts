import { defineBuff } from "../../../definitions/skills/buffDef"
import { BUFF, PARAM } from "../../skills/buffs/ids"
import { finalCritAtLeast, stat } from "../../../engine/effects/effect"

export const mountainSplitter = defineBuff({
  id: BUFF.mountainSplitter,
  name: "Mountain Splitter",
  requires: { param: PARAM.steadfastDevotion, minTier: 3 },
  triggersFromGeneratedSkills: true,
  requiresActiveBuffOnTrigger: BUFF.innerPassion,
  duration: 10,
  cooldown: 15,
  // In-game values as of 2026-10-15. On Test Server the final-crit effect moves
  // to Frost-Clad Knight T3 while Mountain Splitter keeps +10% critDamageBoost.
  summary: "critDamageBoost +10%, and a guaranteed crit at 75% or higher",
  effects: (ctx) => {
    if (!ctx.self.reachesEvent) return []
    return ctx.build.param(PARAM.testServer)
      ? [stat("critDamageBoost", 0.1)]
      : [stat("critDamageBoost", 0.1), finalCritAtLeast(0.75, 0.15)]
  },
})
