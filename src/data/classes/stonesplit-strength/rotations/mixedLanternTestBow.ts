import { defineRotation } from "../../../../definitions/rotations/rotationDef"

export default defineRotation({
  id: "builtin-stonesplitStrength-mixed-lantern-test-bow",
  name: "Mixed + Lantern + Bow (Test)",
  description:
    "3 Mystics (Flute + Lantern + Bursting Nine), no Deflect: replaces unbuffed LC filler with Bursting Nine -> Swap -> VC, adds 2nd Lantern + 2nd Flute Cancel in Cycle 3, finishes with Mo Q -> Swap -> VC -> LC(F).",
  classId: "stonesplitStrength",
  category: "Test - Rotation",
  experimental: true,
  steps: [
    // Prepull: Mo Spec -> Heng Slide -> Lantern -> Heng Re-slide -> Flute -> Parry Cancel
    { skillId: "stonesplitStrength-phalanxspecial-prepull" },
    { skillId: "stonesplitStrength-snowpartingslide-prepull" },
    { skillId: "mystic-drifting-lanterns-prepull" },
    { skillId: "stonesplitStrength-snowpartingslide-reslide-prepull" },
    { skillId: "mystic-flute-of-the-tides-prepull" },
    { skillId: "stonesplitStrength-deflect-cancel-prepull" },

    // Cycle 1: Heng Spec -> Stab -> Mo Q -> 4x Mo Charge -> Swap -> VC + LC(F) + VC
    { skillId: "stonesplitStrength-snowpartingspecial-6hit" },
    { skillId: "stonesplitStrength-snowpartingq-stab" },
    { skillId: "stonesplitStrength-phalanxq-soul" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "stonesplitStrength-snowpartingdual" },
    { skillId: "stonesplitStrength-snowpartingvc" },
    { skillId: "stonesplitStrength-snowpartingcharged-forgetfulness" },
    { skillId: "stonesplitStrength-snowpartingvc" },

    // Filler: Bursting Nine [7 hits] -> Swap -> VC
    { skillId: "mystic-bursting-nine-7-hits" },
    { skillId: "stonesplitStrength-snowpartingdual" },
    { skillId: "stonesplitStrength-snowpartingvc" },

    // Cycle 2: Heng Slide -> Heng Spec -> Stab -> Mo Q -> 6x Mo Charge -> Mo Q -> 1x Mo Charge -> 2nd Lantern
    { skillId: "stonesplitStrength-snowpartingslide" },
    { skillId: "stonesplitStrength-snowpartingspecial" },
    { skillId: "stonesplitStrength-snowpartingq-stab" },
    { skillId: "stonesplitStrength-phalanxq-soul" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "stonesplitStrength-phalanxq-soul" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "mystic-drifting-lanterns" },

    // Cycle 3: Heng Slide -> Heng Spec -> Stab -> 2nd Flute Cancel -> 4x Mo Charge -> Mo Q -> Swap -> VC -> LC(F)
    { skillId: "stonesplitStrength-snowpartingslide" },
    { skillId: "stonesplitStrength-snowpartingspecial" },
    { skillId: "stonesplitStrength-snowpartingq-stab" },
    { skillId: "mystic-flute-of-the-tides-cancel" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "stonesplitStrength-phalanxq-soul" },
    { skillId: "stonesplitStrength-snowpartingdual" },
    { skillId: "stonesplitStrength-snowpartingvc" },
    { skillId: "stonesplitStrength-snowpartingcharged-forgetfulness" },
  ],
  pingMs: 30,
  averageFps: 240,
  serverProcessingMs: 32,
  preferredDistanceMeters: 2,
  permanentBuffIds: [],
  fixedWindowSec: 60,
  createdAt: "2026-12-26T00:00:00.000Z",
  updatedAt: "2026-12-26T00:00:00.000Z",
})
