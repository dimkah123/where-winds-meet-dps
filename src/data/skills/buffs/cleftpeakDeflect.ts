import { defineBuff } from "../../../definitions/skills/buffDef"
import { BUFF, PARAM } from "./ids"
import { cleftpeak } from "../../sets/cleftpeak"
import { stat } from "../../../engine/effects/effect"

const FULL_STACKS = 5
const LIVE_MAX_STACK_BONUS = 0.08
const TEST_SERVER_MAX_STACK_BONUS = 0.1

export const cleftpeakDeflect = defineBuff({
  id: BUFF.cleftpeakDeflect,
  name: "Cleftpeak (Max Stacks)",
  requires: { set: cleftpeak.siteKey },
  stackOnDamage: true,
  damageGrantTiming: "preScore",
  damageGrantListensTo: "anyDamage",
  duration: (ctx) => (ctx.build.param(PARAM.testServer) ? 8.1 : 5.1),
  maxStacks: FULL_STACKS,
  summary: "allDamageBoost +8% at max stacks",
  effects: (ctx) => {
    if (ctx.event.kind !== "damage" || ctx.self.stacks < FULL_STACKS) return []
    const bonus = ctx.build.param(PARAM.testServer)
      ? TEST_SERVER_MAX_STACK_BONUS
      : LIVE_MAX_STACK_BONUS
    return [stat("allDamageBoost", bonus)]
  },
})
