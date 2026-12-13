// Changelog shown near the top of the page. Newest first.
// After a new GitHub release of one of the two mods: add one entry at the top (and change the version in releases.js).
//   mod:     "aio" (TAOM AIO Compatibility Patch) or "ls" (TAOM Extra Loading Screens)
//   version: the release tag, e.g. "v1.5.73"; the entry links to that release on GitHub
//   date:    the day it was released, written out
//   changes: one to three plain lines taken from that release's own notes
// The page shows the first five entries; the rest fold under "Older changes".
window.TAOM_CHANGELOG = [
  {
    mod: "aio", version: "v1.5.73", date: "13 Dec 2026",
    changes: [
      "Every text of the module follows the game's language, in the 12 languages TAOM has besides English. The translations are machine translations; corrections are welcome.",
      "The culture tags on troop and item names use TAOM's own wording in each language.",
      "Hold the Line: while \"Only TAOM's bracing spears can brace\" is on, \"Minimum spear length\" only affects the spears on that list."
    ]
  },
  {
    mod: "aio", version: "v1.5.72", date: "9 Dec 2026",
    changes: [
      "At start-up the module finds out which TAOM is installed. A switch whose TAOM part is missing stands aside, and a message at the main menu names it.",
      "The game's own launcher now sorts the covered mods below this module. Have a look at your load order after updating.",
      "If one switch fails at start-up, it is skipped and the other switches still start."
    ]
  },
  {
    mod: "aio", version: "v1.5.70", date: "9 Dec 2026",
    changes: [
      "The music mod in the load order is now Music from the Waning Age by TheBoyys, in place of TAOM - Age of the Ring Music. It needs TAOM 2.0.42."
    ]
  },
  {
    mod: "aio", version: "v1.5.69", date: "8 Dec 2026",
    changes: [
      "New switch for Smithing Essentials by Andthorn (TAOM Edition): lords keep the gear TAOM gives them when you deliver an armour or horse armour order."
    ]
  },
  {
    mod: "aio", version: "v1.5.68", date: "7 Dec 2026",
    changes: [
      "New: horn blowers in battles and sieges, switches for Immortalis, \"Hide unused vanilla items\", \"TAOM names for vanilla items\", and each people's own stealth kit.",
      "New: switches for Artem's mods, and mod buttons on TAOM's map bar.",
      "Removed: RBM, RTS Camera, BattleSize Resized, Limitless, AI Influence and TAOM Voices are no longer covered. The module is single player only for now."
    ]
  },
  {
    mod: "ls", version: "v1.0.2", date: "24 Nov 2026",
    changes: [
      "One more picture, by Leonzzz. 31 pictures in all."
    ]
  },
  {
    mod: "ls", version: "v1.0.1", date: "24 Nov 2026",
    changes: [
      "Shows a message at the main menu when a newer version is out. It can be turned off."
    ]
  },
  {
    mod: "aio", version: "v1.5.52", date: "24 Nov 2026",
    changes: [
      "The mod tells you at the main menu when a newer version is out.",
      "Bodyguards: escorts in towns, castles, villages and hideouts work again.",
      "New: Middle-earth sellswords and \"Your realm: no mercenaries of the other side\". Diplomacy, Fourberie, Hold the Line, Party Quality, Xorberax's Legacy and other mods fit TAOM more closely."
    ]
  },
  {
    mod: "aio", version: "v1.5.24", date: "23 Nov 2026",
    changes: [
      "Tier Visual: weighted troops in the party screen keep their Tier Visual colour.",
      "Culture tags on troop names: TAOM's caravan troops, the Mordor and Dol Guldur militia and the Dol Guldur spider riders get a culture tag, for example \"[Erebor] Caravan Guard\"."
    ]
  },
  {
    mod: "ls", version: "v1.0.0", date: "23 Nov 2026",
    changes: [
      "First release: adds 30 loading screen pictures to TAOM's themed loading screens. TAOM's own pictures stay."
    ]
  }
];
