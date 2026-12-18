export function createTradeSession(tradeId, playerA, playerB) {
  return {
    id: tradeId,
    state: "OFFER",
    sides: {
      [playerA.id]: { items: [], locked: false, confirmed: false },
      [playerB.id]: { items: [], locked: false, confirmed: false }
    },
    lastWarning: ""
  };
}

export function mutateTradeOffer(trade, actorId, nextItems) {
  const side = trade.sides[actorId];
  if (!side) return trade;
  side.items = nextItems;
  for (const s of Object.values(trade.sides)) {
    s.locked = false;
    s.confirmed = false;
  }
  trade.state = "OFFER";
  trade.lastWarning = "Offer changed — both confirmations were reset for safety.";
  return trade;
}

export function confirmTradeStage(trade, actorId, stage) {
  const side = trade.sides[actorId];
  if (!side) return trade;
  if (stage === "LOCK") side.locked = true;
  if (stage === "FINAL" && side.locked) side.confirmed = true;

  const sides = Object.values(trade.sides);
  if (sides.every((s) => s.locked) && trade.state === "OFFER") {
    trade.state = "FINAL_CONFIRM";
  }
  if (sides.every((s) => s.locked && s.confirmed)) {
    trade.state = "COMPLETED";
    trade.lastWarning = "Demo trade completed (local simulation).";
  }
  return trade;
}
