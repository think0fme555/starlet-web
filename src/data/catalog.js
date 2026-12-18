export const ROOMS = {
  "starlight-plaza": {
    id: "starlight-plaza",
    name: "Starlight Plaza",
    minLevel: 1,
    vipOnly: false,
    backdrop: "starlight_plaza_sky",
    audioTrack: "sparkling-synthpop"
  },
  "nova-lounge": {
    id: "nova-lounge",
    name: "Nova Lounge",
    minLevel: 1,
    vipOnly: false,
    backdrop: "nova_star_velvet_sofas",
    audioTrack: "warm-slow-lounge-rnb"
  },
  "orbit-bazaar": {
    id: "orbit-bazaar",
    name: "Orbit Bazaar",
    minLevel: 1,
    vipOnly: false,
    backdrop: "ringed_planet_market_stalls",
    audioTrack: "cosmic-lofi-lounge"
  },
  "constellation-nook": {
    id: "constellation-nook",
    name: "Constellation Nook",
    minLevel: 1,
    vipOnly: false,
    backdrop: "vaulted_constellation_observatory",
    audioTrack: "serene-music-box-ambience"
  },
  "cosmic-space-beach": {
    id: "cosmic-space-beach",
    name: "Cosmic Space Beach",
    minLevel: 1,
    vipOnly: false,
    backdrop: "bioluminescent_space_beach",
    audioTrack: "ambient-cosmic-reggae"
  },
  "space-gas-station": {
    id: "space-gas-station",
    name: "Space Gas Station",
    minLevel: 1,
    vipOnly: false,
    backdrop: "retro_cosmic_gas_station",
    audioTrack: "cosmic-station-loop"
  },
  "galaxy-vip-lounge": {
    id: "galaxy-vip-lounge",
    name: "Galaxy VIP Lounge",
    minLevel: 50,
    vipOnly: true,
    backdrop: "galaxy_vip_nebula_deck",
    audioTrack: "ambient-relaxing-synth"
  }
};

export const DEFAULTS = {
  skinTone: "porcelain_star",
  eyeColor: "nebula_violet",
  faceStyle: "classic_sparkle"
};

export const SKIN_TONES = [
  { id: "porcelain_star", name: "Porcelain Star", hex: "#FBEAE2" },
  { id: "warm_honey", name: "Warm Honey", hex: "#E4B284" },
  { id: "deep_cocoa", name: "Deep Cocoa", hex: "#6E442B" },
  { id: "moonlit_lavender", name: "Moonlit Lavender", hex: "#C7B8EA" },
  { id: "rose_nebula", name: "Rose Nebula", hex: "#F2A7C6" }
];

export const EYE_COLORS = [
  { id: "nebula_violet", name: "Nebula Violet", hex: "#8A5CF6" },
  { id: "mint_comet", name: "Mint Comet", hex: "#34D399" },
  { id: "solar_amber", name: "Solar Amber", hex: "#F59E0B" },
  { id: "supernova_cyan", name: "Supernova Cyan", hex: "#22D3EE" }
];

export const FACE_STYLES = [
  { id: "classic_sparkle", name: "Classic Sparkle" },
  { id: "dreamy", name: "Dreamy" },
  { id: "starry_wink", name: "Starry Wink" }
];

export const RARITY_XP = {
  Common: 25,
  Rare: 60,
  Epic: 120,
  Legendary: 250,
  Mythic: 500
};

export const GACHA_PITY = {
  legendaryHardPity: 50,
  mythicHardPity: 100
};

export const LEVEL_20_EMOTES = [
  { id: "emote_float_idle", name: "Zero-G Drift", category: "idle", unlockLevel: 20 },
  { id: "emote_supernova_burst", name: "Supernova Cheer", category: "celebratory", unlockLevel: 20 },
  { id: "emote_star_pout", name: "Comet Pout", category: "expressive", unlockLevel: 20 },
  { id: "emote_orbit_sync", name: "Orbit Duo Wave", category: "social_loop", unlockLevel: 20 }
];

export const SKIN_RUNE_STICKERS = [
  { id: "rune_sol_sigil", name: "Solar Sigil", color: "#FDE047", zIndex: 1 },
  { id: "rune_void_glyph", name: "Void Glyph", color: "#38BDF8", zIndex: 2 }
];

export const SPACE_PETS_10 = [
  { id: "galaxy_crystal_glow_deer", name: "Galaxy Crystal Glow Deer", rarity: "Mythic", weight: 5 },
  { id: "twin_baby_penguins", name: "Twin Baby Penguins", rarity: "Legendary", weight: 10 },
  { id: "cosmic_moth", name: "Cosmic Moth", rarity: "Legendary", weight: 12 },
  { id: "cloud_bed_elephant_alien", name: "Elephant Alien on a Cloud Bed", rarity: "Mythic", weight: 5 },
  { id: "alien_cat_genie_bottle", name: "Alien Cat Genie in a Cosmic Bottle", rarity: "Mythic", weight: 5 },
  { id: "moon_pebble_crab", name: "Moon Pebble Crab", rarity: "Common", weight: 20 },
  { id: "star_jelly_wisp", name: "Star Jelly Wisp", rarity: "Rare", weight: 15 },
  { id: "saturn_fox_cub", name: "Saturn Fox Cub", rarity: "Legendary", weight: 10 },
  { id: "comet_snail", name: "Comet Snail", rarity: "Common", weight: 10 },
  { id: "prism_owllet", name: "Prism Owllet", rarity: "Epic", weight: 5 }
];
