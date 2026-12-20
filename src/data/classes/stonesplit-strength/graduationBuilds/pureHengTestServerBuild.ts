import { defineGraduationBuild } from "../../../../definitions/graduationBuilds/graduationBuildDef"
import { SET_ID } from "../../../sets/ids"
import { createGraduationGearPiece } from "../../graduationGear"
import pureHengRotation from "../rotations/pureHeng1Min"

const idPrefix = "graduation-stonesplit-strength-pure-heng-test-server"

const sharedGear = [
  createGraduationGearPiece({
    idPrefix,
    slot: "rightWeapon",
    words: ["minPhys", "minPhys", "agility", "hengDaoBoost", "maxFormless"],
    attunement: "physPen",
  }),
  createGraduationGearPiece({
    idPrefix,
    slot: "disc",
    words: ["minPhys", "minPhys", "agility", "allMartialBoost", "maxStonesplit"],
    attunement: "physPen",
  }),
  createGraduationGearPiece({
    idPrefix,
    slot: "pendant",
    words: ["minPhys", "minPhys", "agility", "allMartialBoost", "maxStonesplit"],
    attunement: "physPen",
  }),
  createGraduationGearPiece({
    idPrefix,
    slot: "helm",
    words: ["crit", "minPhys", "agility", "maxStonesplit", "crit"],
    attunement: "snowpartingVariedCombo",
  }),
  createGraduationGearPiece({
    idPrefix,
    slot: "armor",
    words: ["crit", "minPhys", "agility", "maxStonesplit", "precision"],
    attunement: "snowpartingVariedCombo",
  }),
  createGraduationGearPiece({
    idPrefix,
    slot: "greaves",
    words: ["crit", "minPhys", "agility", "damageVsBoss", "maxStonesplit"],
    attunement: "snowpartingVariedCombo",
  }),
  createGraduationGearPiece({
    idPrefix,
    slot: "bracer",
    words: ["crit", "minPhys", "agility", "damageVsBoss", "maxStonesplit"],
    attunement: "snowpartingVariedCombo",
  }),
] as const

export default defineGraduationBuild({
  id: "graduation-stonesplitStrength-pureHeng-test-server",
  name: "Pure Heng Test Server (75%+ Crit)",
  classId: "stonesplitStrength",
  gear: [
    createGraduationGearPiece({
      idPrefix,
      slot: "leftWeapon",
      words: ["minPhys", "minPhys", "agility", "maxFormless", "maxStonesplit"],
      attunement: "physPen",
    }),
    ...sharedGear,
  ],
  set: SET_ID.cleftpeak,
  bowSet: "precision",
  arsenal: "stonesplit",
  rotationId: pureHengRotation.id,
  relayedOverrides: {
    bowSet: "crit",
    gear: [
      createGraduationGearPiece({
        idPrefix,
        slot: "leftWeapon",
        words: ["minPhys", "minPhys", "agility", "maxFormless", "precision"],
        attunement: "physPen",
      }),
      ...sharedGear,
    ],
  },
  standardized: {
    encounter: {
      dummyMode: true,
      food: "bestAvailable",
      script: "wraithstrikeScript",
      divinecraft: "fire",
    },
    innerWays: [
      { id: "frostCladNight", tier: 6 },
      { id: "envigoratedWarrior", tier: 6 },
      { id: "throatPierce", tier: 6 },
      { id: "steadfastDevotion", tier: 6 },
    ],
  },
})
