import { defineBuff } from "../../../definitions/skills/buffDef"
import { BUFF, PARAM } from "./ids"
import { cleftpeak } from "../../sets/cleftpeak"
import { stat } from "../../../engine/effects/effect"

const LIVE_BONUS_PER_STACK = 0.01
const TEST_SERVER_BONUS_PER_STACK = 0.012
const MAX_STACKS = 5

export const cleftpeakStacks = defineBuff({
  id: BUFF.cleftpeakStacks,
  name: "Cleftpeak",
  requires: { set: cleftpeak.siteKey },
  affectsAll: true,
  stackOnDamage: true,
  damageGrantTiming: "preScore",
  damageGrantListensTo: "anyDamage",
  duration: (ctx) => (ctx.build.param(PARAM.testServer) ? 8.1 : 5.1),
  maxStacks: MAX_STACKS,
  summary: "allDamageBoost +1%/stack, up to 5 stacks",
  effects: (ctx) => {
    if (ctx.self.stacks <= 0) return []
    const perStack = ctx.build.param(PARAM.testServer)
      ? TEST_SERVER_BONUS_PER_STACK
      : LIVE_BONUS_PER_STACK
    return [stat("allDamageBoost", perStack * ctx.self.stacks)]
  },
})
