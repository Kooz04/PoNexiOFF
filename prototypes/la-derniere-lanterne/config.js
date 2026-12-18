// PROTOTYPE - NOT FOR PRODUCTION
// Question: Est-ce que se faufiler dans une horde qui grossit, en assemblant sa propre build, tient en haleine pendant une partie de 8 minutes ?
// Date: 2026-12-18
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- The run ----
  nightLength:   { value: 480, min: 60, max: 1200, step: 10 },   // s until dawn and the boss
  // ---- The keeper ----
  playerSpeed:   { value: 165, min: 60, max: 400, step: 5 },     // px/s
  playerHp:      { value: 100, min: 20, max: 400, step: 5 },     // hit points
  pickupRadius:  { value: 95, min: 20, max: 300, step: 5 },      // px, gems start flying to you
  gemFlySpeed:   { value: 520, min: 100, max: 1500, step: 10 },  // px/s
  // ---- The halo (the hook) ----
  haloRadius:    { value: 150, min: 60, max: 400, step: 5 },     // px, light radius at level 1
  haloGrowth:    { value: 3, min: 0, max: 15, step: 0.5 },       // px added per keeper level
  haloDps:       { value: 4, min: 0, max: 40, step: 0.5 },       // damage/s to enemies in the light
  haloSlow:      { value: 0.3, min: 0, max: 0.9, step: 0.05 },   // speed lost by enemies in the light
  darkness:      { value: 0.8, min: 0.3, max: 1, step: 0.01 },  // night darkness at the start
  dawnDarkness:  { value: 0.35, min: 0, max: 1, step: 0.01 },    // darkness when dawn comes
  // ---- Levels ----
  xpFirst:       { value: 8, min: 3, max: 60, step: 1 },        // gems for level 2
  xpGrowth:      { value: 8, min: 1, max: 40, step: 1 },         // extra gems per level
  xpCurve:       { value: 1.2, min: 0, max: 5, step: 0.1 },      // extra gems per level squared
  weaponSlots:   { value: 4, min: 1, max: 6, step: 1 },
  passiveSlots:  { value: 4, min: 1, max: 6, step: 1 },
  // ---- Weapons, level 1 values (each level scales them in index.html's WEAPONS table) ----
  shardCooldown: { value: 1.1, min: 0.2, max: 4, step: 0.05 },   // s
  shardDamage:   { value: 10, min: 1, max: 60, step: 1 },
  shardSpeed:    { value: 430, min: 100, max: 1000, step: 10 },  // px/s
  orbitDamage:   { value: 8, min: 1, max: 60, step: 1 },
  orbitSpin:     { value: 3.2, min: 0.5, max: 10, step: 0.1 },   // rad/s
  novaCooldown:  { value: 3.5, min: 0.5, max: 10, step: 0.1 },   // s
  novaDamage:    { value: 14, min: 1, max: 80, step: 1 },
  flameCooldown: { value: 2.0, min: 0.3, max: 6, step: 0.1 },    // s
  flameDamage:   { value: 12, min: 1, max: 80, step: 1 },
  flameRange:    { value: 170, min: 50, max: 400, step: 10 },    // px between chain links
  // ---- The horde ----
  spawnBase:     { value: 0.6, min: 0, max: 5, step: 0.05 },     // enemies/s at the start
  spawnRamp:     { value: 0.55, min: 0, max: 5, step: 0.05 },    // extra enemies/s per minute
  spawnRamp2:    { value: 0.06, min: 0, max: 1, step: 0.01 },    // extra enemies/s per minute squared
  hpRamp:        { value: 0.12, min: 0, max: 1, step: 0.01 },    // enemy hp +12% per minute
  maxEnemies:    { value: 320, min: 50, max: 800, step: 10 },
  wolfFrom:      { value: 60, min: 0, max: 600, step: 5 },       // s, first wolves (fast)
  bearFrom:      { value: 180, min: 0, max: 600, step: 5 },      // s, first bears (tough)
  cobraFrom:     { value: 270, min: 0, max: 600, step: 5 },      // s, first spitting cobras (ranged)
  ringEvery:     { value: 120, min: 30, max: 600, step: 10 },    // s between encircling rings
  ratSpeed:      { value: 48, min: 10, max: 200, step: 2 },      // px/s
  wolfSpeed:     { value: 118, min: 20, max: 300, step: 2 },
  bearSpeed:     { value: 32, min: 10, max: 200, step: 2 },
  cobraSpeed:    { value: 60, min: 10, max: 200, step: 2 },
  bulletSpeed:   { value: 170, min: 40, max: 500, step: 5 },     // px/s, cobra venom
  bulletDamage:  { value: 9, min: 1, max: 50, step: 1 },
  bossHp:        { value: 2600, min: 200, max: 20000, step: 100 },
  bossCharge:    { value: 3.2, min: 1, max: 6, step: 0.1 },      // boss dash speed, times its walk
  bossChargeEvery: { value: 4, min: 1, max: 15, step: 0.5 },     // s between boss charges
  goldChance:    { value: 0.04, min: 0, max: 0.5, step: 0.01 },  // chance a kill drops gold
  // ---- Touch ----
  stickRadius:   { value: 70, min: 30, max: 160, step: 5 },      // px, how far the thumb pushes for full speed
};
