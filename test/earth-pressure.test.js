import { test } from "node:test";
import assert from "node:assert/strict";
import { k0, rankine, coulomb } from "../src/geotechnical/earth-pressure.js";

const near = (a, b, tol = 1e-3) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);

test("K0 – Jaky and over-consolidation", () => {
  near(k0(30), 0.5);
  near(k0(30, 4), 0.5 * Math.pow(4, 0.5));          // = 1.0
});

test("Rankine – level backfill: tan²(45 ∓ φ/2)", () => {
  const r = rankine(30);
  near(r.Ka, 1 / 3); near(r.Kp, 3);
});

test("Rankine – sloping backfill β = 20°, φ = 30° (Das table: Ka = 0.414)", () => {
  near(rankine(30, 20).Ka, 0.414, 2e-3);
});

test("Coulomb reduces to Rankine for δ = β = θ = 0", () => {
  const c = coulomb(30);
  near(c.Ka, 1 / 3); near(c.Kp, 3);
});

test("Coulomb – φ = 30°, δ = 20°, vertical wall, level backfill (Das: Ka = 0.297)", () => {
  near(coulomb(30, 20).Ka, 0.297, 1e-3);
});

test("Coulomb passive with δ > φ/2 carries a warning", () => {
  assert.equal(coulomb(30, 20).notes.length, 1);
});

test("input checks", () => {
  assert.throws(() => rankine(25, 30));
  assert.throws(() => k0(30, 0.5));
});
