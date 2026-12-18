import {
  ROOMS,
  DEFAULTS,
  SKIN_TONES,
  EYE_COLORS,
  SPACE_PETS_10,
  LEVEL_20_EMOTES,
  GACHA_PITY,
  RARITY_XP
} from "./data/catalog.js";
import { createTradeSession, mutateTradeOffer, confirmTradeStage } from "./trade/tradeEngine.js";
import { drawStarletAvatar } from "./avatar/renderer.js";
import { RoomAudioController } from "./audio/roomAudio.js";

const STORAGE_KEY = "starlet_save_v1";

const defaultState = {
  level: 1,
  xp: 0,
  roomId: "starlight-plaza",
  pityLegendary: 0,
  pityMythic: 0,
  pets: {},
  avatar: {
    skinTone: DEFAULTS.skinTone,
    eyeColor: DEFAULTS.eyeColor,
    faceStyle: DEFAULTS.faceStyle,
    stickers: []
  },
  usernameStyle: {
    font: "sans-serif",
    gradient: "linear-gradient(90deg, #22d3ee, #a855f7)"
  }
};

const audioCtrl = new RoomAudioController();
let state = loadState();
let trade = createTradeSession("demo-trade", { id: "you" }, { id: "partner" });
trade.sides.partner.locked = true;
let rafId = null;

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      ...defaultState,
      ...raw,
      pets: { ...defaultState.pets, ...(raw.pets || {}) },
      avatar: { ...defaultState.avatar, ...(raw.avatar || {}) },
      usernameStyle: { ...defaultState.usernameStyle, ...(raw.usernameStyle || {}) }
    };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function grantXp(amount) {
  state.xp += amount;
  while (state.xp >= state.level * 150) {
    state.xp -= state.level * 150;
    state.level += 1;
  }
  saveState();
}

function rollPets(count = 1) {
  for (let i = 0; i < count; i++) {
    state.pityLegendary += 1;
    state.pityMythic += 1;

    let pool = SPACE_PETS_10;
    if (state.pityMythic >= GACHA_PITY.mythicHardPity) {
      pool = SPACE_PETS_10.filter((p) => p.rarity === "Mythic");
    } else if (state.pityLegendary >= GACHA_PITY.legendaryHardPity) {
      pool = SPACE_PETS_10.filter((p) => p.rarity === "Legendary" || p.rarity === "Mythic");
    }

    const total = pool.reduce((s, p) => s + p.weight, 0);
    let r = Math.random() * total;
    let picked = pool[pool.length - 1];
    for (const pet of pool) {
      r -= pet.weight;
      if (r <= 0) {
        picked = pet;
        break;
      }
    }

    if (picked.rarity === "Mythic") {
      state.pityMythic = 0;
      state.pityLegendary = 0;
    } else if (picked.rarity === "Legendary") {
      state.pityLegendary = 0;
    }

    state.pets[picked.id] = (state.pets[picked.id] || 0) + 1;
    grantXp(RARITY_XP[picked.rarity] || 50);
  }
  saveState();
  render();
}

function enterRoom(roomId) {
  const room = ROOMS[roomId];
  if (!room) return;
  if (state.level < room.minLevel) {
    alert(`Requires Level ${room.minLevel} (you are Lv.${state.level}).`);
    return;
  }
  state.roomId = roomId;
  saveState();
  audioCtrl.playTrack(room.audioTrack);
  render();
}

function renderAvatarFrame() {
  const ctx = document.getElementById("avatarCanvas").getContext("2d");
  ctx.clearRect(0, 0, 320, 320);
  const skinHex = SKIN_TONES.find((s) => s.id === state.avatar.skinTone)?.hex;
  const eyeHex = EYE_COLORS.find((e) => e.id === state.avatar.eyeColor)?.hex;
  const activeEmote = state.level >= 20 ? "emote_float_idle" : null;
  drawStarletAvatar(ctx, { ...state.avatar, skinHex, eyeHex }, 160, 160, activeEmote);
  rafId = requestAnimationFrame(renderAvatarFrame);
}

function render() {
  const room = ROOMS[state.roomId] || ROOMS["starlight-plaza"];
  document.getElementById("playerBadge").textContent = `Lv.${state.level} (${state.xp}/${state.level * 150} XP)`;
  document.getElementById("roomBadge").textContent = room.name;
  document.getElementById("roomStage").dataset.backdrop = room.backdrop;

  const roomBar = document.getElementById("roomBar");
  roomBar.innerHTML = "";
  Object.values(ROOMS).forEach((r) => {
    const btn = document.createElement("button");
    const locked = state.level < r.minLevel;
    btn.textContent = locked ? `🔒 ${r.name} (Lv.${r.minLevel})` : r.name;
    btn.disabled = locked;
    btn.onclick = () => enterRoom(r.id);
    roomBar.appendChild(btn);
  });

  const emoteList = document.getElementById("emoteList");
  emoteList.innerHTML = "";
  LEVEL_20_EMOTES.forEach((em) => {
    const btn = document.createElement("button");
    const unlocked = state.level >= em.unlockLevel;
    btn.textContent = unlocked ? em.name : `🔒 ${em.name} (Lv.20)`;
    btn.disabled = !unlocked;
    emoteList.appendChild(btn);
  });

  document.getElementById("pityText").textContent =
    `Pity — Leg: ${state.pityLegendary}/${GACHA_PITY.legendaryHardPity} · Mythic: ${state.pityMythic}/${GACHA_PITY.mythicHardPity}`;

  const petInv = document.getElementById("petInventory");
  petInv.innerHTML =
    Object.entries(state.pets)
      .map(([id, qty]) => `<li>${id} x${qty}</li>`)
      .join("") || "<li>No pets yet</li>";

  const nameTag = document.getElementById("nameTag");
  nameTag.style.fontFamily = state.usernameStyle.font;
  nameTag.style.backgroundImage = state.usernameStyle.gradient;

  document.getElementById("tradeStatus").textContent =
    `State: ${trade.state} | You locked=${trade.sides.you.locked} confirmed=${trade.sides.you.confirmed}`;
}

document.getElementById("pull1Btn").onclick = () => rollPets(1);
document.getElementById("pull10Btn").onclick = () => rollPets(10);
document.getElementById("levelUpBtn").onclick = () => {
  grantXp(150 * state.level);
  render();
};
document.getElementById("muteBtn").onclick = (e) => {
  const muted = audioCtrl.toggleMute();
  e.target.textContent = muted ? "Audio: Muted" : "Audio: On";
};
document.getElementById("tradeLockBtn").onclick = () => {
  confirmTradeStage(trade, "you", "LOCK");
  render();
};
document.getElementById("tradeConfirmBtn").onclick = () => {
  confirmTradeStage(trade, "you", "FINAL");
  render();
};
document.getElementById("tradeMutateBtn").onclick = () => {
  mutateTradeOffer(trade, "you", [{ id: "sd_outfit_1", qty: 1 }]);
  render();
};

render();
if (!rafId) renderAvatarFrame();
