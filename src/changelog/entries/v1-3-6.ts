import type { ChangelogEntryDetails } from "../types"

export const details: ChangelogEntryDetails = {
  sections: [
    {
      label: "Added",
      items: [
        {
          text: "Drifting Lanterns mystic art with delayed 5-arrow volley, accelerated projectile flight, manual Detonate backstep, Perfect Dodge counter variant, and Prepull opener.",
          authors: ["dimkah123"],
        },
        {
          text: "Built-in 'Mixed + Lantern 1 Min' Stonesplit Strength rotation (Mo - Rotation) integrating prepull Drifting Lanterns with Mo Charged and Heng VC/LC cycles.",
          authors: ["dimkah123"],
        },
        {
          text: "Built-in 'Pure Heng + Bow 1 Min' Stonesplit Strength rotation (Heng - Rotation) and Test Server Pure Heng graduation build preset.",
          authors: ["dimkah123"],
        },
        {
          text: "Live / Test Server toggle in Settings with Stonesplit Strength balance changes (Frost-Clad Night T1/T3 rework, Steadfast Devotion T1 +10% Anxi damage, Shattered Ridge 1.2% per stack for 8s up to 10%).",
          authors: ["dimkah123"],
        },
        {
          text: "Envigorated Warrior inner way with Solo Mode Level scaling, Hearthbound mitigation, and Tier 1-6 mechanics.",
          authors: ["dimkah123"],
        },
        {
          text: "World Level 19 talent nodes and automatic breakthrough scaling.",
          authors: ["dimkah123"],
        },
        {
          text: "Standalone All-in-One Windows EXE desktop launcher (WWM-Calculator.exe) and Rotation Trainer Deflect steps after cancel skills, F5 reset hotkey, and pre-pull weapon swaps.",
          authors: ["dimkah123"],
        },
      ],
    },
    {
      label: "Changed",
      items: [
        {
          text: "Synchronized all offensive Mystic Art coefficients and flat bonuses to Tier 6 Level 30 (source Level 81) matching Actual game data (Flute of the Tides, Bursting Nine, Drifting Lanterns, Soaring, Leaping Toad, Drunken Poet, Dragon's Breath, Smolder, and Dragon Head - Tide).",
          authors: ["dimkah123"],
        },
        {
          text: "Upgraded standard gear enhancement level to 75 on World Level 19 breakthrough.",
          authors: ["dimkah123"],
        },
        {
          text: "Renamed Constitution stat label to Body to match official in-game localization, and removed redundant Overwrite button from profile cards.",
          authors: ["dimkah123"],
        },
        {
          text: "Mapped Varied Combo (VC) to heavy attack key (R tap) in Rotation Trainer and centered key prompt badges.",
          authors: ["dimkah123"],
        },
      ],
    },
    {
      label: "Fixed",
      items: [
        {
          text: "Corrected Bursting Nine [7 hits] primary attribute multiplier to 1.5x (aligned with all other Mystic Arts and Actual calculations) alongside Level 81 values.",
          authors: ["dimkah123"],
        },
        {
          text: "Allowed PhalanxQ (Soul) to refresh Iron Guards without triggering Steadfast Devotion cooldown.",
          authors: ["dimkah123"],
        },
        {
          text: "Fixed Rotation Trainer charged hold detection to wait for key release before advancing, preventing ghost double-counting and dropped inputs, and placed weapon swaps ahead of Bursting Nine and neutral mystics.",
          authors: ["dimkah123"],
        },
        {
          text: "Resolved ERR_CONNECTION_REFUSED in standalone desktop EXE launcher via port conflict handling and HTTP server readiness checks.",
          authors: ["dimkah123"],
        },
      ],
    },
  ],
}
