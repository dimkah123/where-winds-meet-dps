import { kvStore } from "../../../../kvStore"
import type { TrainerKeyMap, TrainerSettings } from "./types"

const STORAGE_KEY = "wwm.trainer.settings.v1"

export const DEFAULT_KEY_MAP: TrainerKeyMap = {
  skill1: "~",
  skill2: "q",
  heavy: "r",
  swap: "tab",
  dual: "wheeldown",
  light: "lclick",
  deflect: "e",
  mystic1: "f",
  mystic2: "g",
  mystic3: "3",
  mystic4: "4",
  dodge: "shift",
}

export const DEFAULT_TRAINER_SETTINGS: TrainerSettings = {
  mode: "strict",
  speed: 1.0,
  sound: true,
  keyMap: DEFAULT_KEY_MAP,
}

export function loadTrainerSettings(): TrainerSettings {
  try {
    const raw = kvStore.get(STORAGE_KEY)
    if (!raw) return DEFAULT_TRAINER_SETTINGS
    const parsed = JSON.parse(raw) as Partial<TrainerSettings>
    const userMap = (parsed.keyMap ?? {}) as Partial<TrainerKeyMap>
    const mystic1 = userMap.mystic1 ?? userMap.mystic ?? DEFAULT_KEY_MAP.mystic1
    const mystic2 = userMap.mystic2 ?? DEFAULT_KEY_MAP.mystic2
    const mystic3 = userMap.mystic3 ?? DEFAULT_KEY_MAP.mystic3
    const mystic4 = userMap.mystic4 ?? DEFAULT_KEY_MAP.mystic4
    const dual = userMap.dual === "mclick" || !userMap.dual ? DEFAULT_KEY_MAP.dual : userMap.dual
    const light = userMap.light ?? DEFAULT_KEY_MAP.light
    const deflect = userMap.deflect ?? DEFAULT_KEY_MAP.deflect
    return {
      mode: parsed.mode === "timing" ? "timing" : "strict",
      speed: typeof parsed.speed === "number" ? parsed.speed : 1.0,
      sound: typeof parsed.sound === "boolean" ? parsed.sound : true,
      keyMap: {
        ...DEFAULT_KEY_MAP,
        ...userMap,
        dual,
        light,
        deflect,
        mystic1,
        mystic2,
        mystic3,
        mystic4,
      },
    }
  } catch {
    return DEFAULT_TRAINER_SETTINGS
  }
}

export function saveTrainerSettings(settings: TrainerSettings): void {
  try {
    kvStore.set(STORAGE_KEY, JSON.stringify(settings))
  } catch {
    // Ignored
  }
}
