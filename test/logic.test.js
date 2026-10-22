"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const KG = require("../www/logic.js");

test("makeWaves: 12 waves, boss only on the last, harder on higher levels", () => {
  const w0 = KG.makeWaves(0);
  assert.equal(w0.length, 12);
  assert.equal(w0[0].length, 1);                       // wave 1: slimes only
  assert.deepEqual(w0[0][0], { t: "slime", n: 6, gap: 0.77 });
  assert.equal(w0[1][1].t, "runner");                  // runners from wave 2
  assert.equal(w0[3][2].t, "tank");                    // tanks from wave 4 (even waves)
  assert.ok(!w0.some((g, i) => i < 11 && g.some((x) => x.t === "boss")));
  assert.deepEqual(w0[11][0], { t: "boss", n: 1, gap: 2 });
  assert.ok(!w0.flat().some((x) => x.t === "shield" || x.t === "flyer")); // level 0: no shield/flyer
  const w2 = KG.makeWaves(2);
  assert.equal(w2[11][0].n, 2);                        // 2 bosses on level 2
  assert.ok(w2.flat().some((x) => x.t === "shield"));
  assert.ok(w2.flat().some((x) => x.t === "flyer"));
  assert.ok(w2[0][0].n > w0[0][0].n);
  assert.ok(Math.abs(w0[11][1].gap - 0.44) < 1e-9);     // slime gap shrinks each wave, floored at 0.28
  assert.ok(w0.every((g) => g.every((x) => x.gap >= 0.28)));
});

test("enemyHp scaling", () => {
  assert.equal(KG.enemyHp(100, 1, 0), 100);
  assert.ok(Math.abs(KG.enemyHp(100, 2, 0) - 111) < 1e-9);
  assert.ok(Math.abs(KG.enemyHp(100, 1, 1) - 112) < 1e-9);
});

test("towerStats: level multipliers", () => {
  const d = { range: 100, dmg: 10, rate: 1, splash: 0, pspeed: 500, proj: "#fff", sfx: "shoot" };
  assert.equal(KG.towerStats(d, 1).dmg, 10);
  assert.equal(KG.towerStats(d, 1).range, 100);
  assert.ok(Math.abs(KG.towerStats(d, 3).dmg - 19) < 1e-9);
  assert.ok(Math.abs(KG.towerStats(d, 3).range - 120) < 1e-9);
  assert.equal(KG.towerStats(d, 2).sfx, "shoot");
});

test("economy: upgrade / sell / wave bonus", () => {
  assert.equal(KG.upgradeCost(45, 1), 61);
  assert.equal(KG.upgradeCost(45, 3), 110);
  assert.equal(KG.sellValue(100), 60);
  assert.equal(KG.sellValue(45), 27);
  assert.equal(KG.waveBonus(1), 30);
  assert.equal(KG.waveBonus(12), 85);
});

test("damage / score / stars / final score", () => {
  assert.equal(KG.damageAfterArmor(10, 0), 10);
  assert.equal(KG.damageAfterArmor(10, undefined), 10);
  assert.ok(Math.abs(KG.damageAfterArmor(10, 0.4) - 6) < 1e-9);
  assert.equal(KG.killScore(0, 6, 1), 62);
  assert.equal(KG.killScore(undefined, 130, 5), 1310);
  assert.equal(KG.starsFor(0, 1), 3);
  assert.equal(KG.starsFor(2, 15), 2);
  assert.equal(KG.starsFor(2, 11), 1);
  assert.equal(KG.finalScore(1000, 12, 0, true, 3), 1000 + 1440 + 1500);
  assert.equal(KG.finalScore(500, 4, 2, false, 3), 500 + 480 + 800);
});
