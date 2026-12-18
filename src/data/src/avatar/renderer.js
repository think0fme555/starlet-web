import { SKIN_RUNE_STICKERS } from "../data/catalog.js";

export function drawStarletAvatar(ctx, avatar, x = 160, y = 160, activeEmote = null) {
  ctx.save();
  const bob = activeEmote ? Math.sin(performance.now() * 0.008) * 6 : 0;
  ctx.translate(x, y + bob);

  // Clipped head + stickers (prevents z-fighting/bleed)
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, 56, 0, Math.PI * 2);
  ctx.clip();

  ctx.fillStyle = avatar.skinHex || "#FBEAE2";
  ctx.fillRect(-70, -70, 140, 140);

  const stickers = (avatar.stickers || [])
    .map((id) => SKIN_RUNE_STICKERS.find((s) => s.id === id))
    .filter(Boolean)
    .sort((a, b) => a.zIndex - b.zIndex);

  stickers.forEach((sticker, idx) => {
    ctx.strokeStyle = sticker.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-32 + idx * 14, 24, 6, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.restore();

  // Eyes
  ctx.fillStyle = avatar.eyeHex || "#8A5CF6";
  if (avatar.faceStyle === "dreamy") {
    ctx.beginPath();
    ctx.arc(-18, -4, 8, 0, Math.PI);
    ctx.arc(18, -4, 8, 0, Math.PI);
    ctx.fill();
  } else if (avatar.faceStyle === "starry_wink") {
    ctx.beginPath();
    ctx.arc(-18, -4, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#2b1d4a";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(10, -4);
    ctx.lineTo(26, -4);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(-18, -4, 8, 0, Math.PI * 2);
    ctx.arc(18, -4, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mouth
  ctx.strokeStyle = "#3b2645";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 18, 10, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  ctx.restore();
}
