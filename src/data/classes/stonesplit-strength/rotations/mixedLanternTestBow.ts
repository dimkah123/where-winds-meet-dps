import { defineRotation } from "../../../../definitions/rotations/rotationDef"

export default defineRotation({
  id: "builtin-stonesplitStrength-mixed-lantern-test-bow",
  name: "Mixed + Lantern + Toad + Bow (Live Test)",
  description:
    "Best Live Dummy finite-Vitality rotation (145/160 Vit, +1/s hit regen, 0 fake Deflect, 100% weapon-legal): adds Toad[Cancel] (25 Vit @ 39.6s) after 7th Mo Charge and Bursting Nine (20 Vit @ 58.1s) -> Mo Q.",
  classId: "stonesplitStrength",
  category: "Test - Rotation",
  experimental: true,
  steps: [
    // Prepull (100 Vit): Mo Spec -> Heng Slide -> Lantern (50) -> Heng Re-slide -> Flute (50) -> Parry Cancel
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

    // Filler (0 Vit): LC -> VC
    { skillId: "stonesplitStrength-snowpartingcharged" },
    { skillId: "stonesplitStrength-snowpartingvc" },

    // Cycle 2: Heng Slide -> Heng Spec -> Stab -> Mo Q -> 6x Mo Charge -> Mo Q -> 1x Mo Charge -> Toad[Cancel] (25 Vit @ 39.6s, have 40)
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
    { skillId: "mystic-toad-cancel" },

    // Cycle 3: Heng Slide -> Heng Spec -> Stab -> 4x Mo Charge -> Swap -> VC + LC(F) + VC -> Bursting Nine (20 Vit @ 58.1s, have 33) -> Mo Q
    { skillId: "stonesplitStrength-snowpartingslide" },
    { skillId: "stonesplitStrength-snowpartingspecial" },
    { skillId: "stonesplitStrength-snowpartingq-stab" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "stonesplitStrength-phalanxcharged-s3-innerpassion" },
    { skillId: "stonesplitStrength-snowpartingdual" },
    { skillId: "stonesplitStrength-snowpartingvc" },
    { skillId: "stonesplitStrength-snowpartingcharged-forgetfulness" },
    { skillId: "stonesplitStrength-snowpartingvc" },
    { skillId: "mystic-bursting-nine-7-hits" },
    { skillId: "stonesplitStrength-phalanxq-soul" },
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
