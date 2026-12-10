import { test } from "node:test";
import assert from "node:assert/strict";
import { designForces } from "../src/structural/design-forces.js";

const near = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} vs ${b}`);

test("simply supported, UDL: wL²/8, wL/2, 5wL⁴/384EI", () => {
  const r = designForces({ type: "simple", L: 6, w: 10, EI: 20000 });
  near(r.Mmax.value, 45); near(r.Vmax, 30);
  near(r.reactions[0].R, 30); near(r.reactions[1].R, 30);
  near(r.deflectionMax_mm, 5 * 10 * 6 ** 4 / (384 * 20000) * 1000);
});

test("simply supported, point load at a: Pab/L", () => {
  const r = designForces({ type: "simple", L: 8, P: { F: 100, span: 1, a: 2 } });
  near(r.Mmax.value, 100 * 2 * 6 / 8); near(r.Mmax.x, 2);
  near(r.reactions[0].R, 75); near(r.reactions[1].R, 25);
});

test("cantilever, UDL: −wL²/2, wL", () => {
  const r = designForces({ type: "cantilever", L: 3, w: 12, EI: 10000 });
  near(r.Mmin.value, -54); near(r.reactions[0].R, 36); near(r.reactions[0].M, -54);
  near(r.deflectionMax_mm, 12 * 3 ** 4 / (8 * 10000) * 1000);
});

test("two equal spans, UDL: −wL²/8 over the support, 1.25wL middle reaction, 9wL²/128 in span", () => {
  const r = designForces({ type: "continuous", n: 2, L: 5, w: 20 });
  near(r.Mmin.value, -20 * 25 / 8); near(r.reactions[1].R, 1.25 * 20 * 5);
  near(r.Mmax.value, 9 * 20 * 25 / 128, 1e-3);
});

test("three equal spans, UDL: −0.1wL² over the inner supports, 0.08wL² in the end spans", () => {
  const r = designForces({ type: "continuous", n: 3, L: 4, w: 10 });
  near(r.Mmin.value, -0.1 * 10 * 16); near(r.Mmax.value, 0.08 * 10 * 16, 1e-3);
  near(r.reactions[0].R, 0.4 * 10 * 4); near(r.reactions[1].R, 1.1 * 10 * 4);
});

test("two spans, point load at mid-span 1: support moment −3PL/32", () => {
  const r = designForces({ type: "continuous", n: 2, L: 6, P: { F: 64, span: 1, a: 3 } });
  near(r.Mmin.value, -3 * 64 * 6 / 32); near(r.Mmax.value, 13 * 64 * 6 / 64);
});

test("equilibrium: reactions = total load", () => {
  const r = designForces({ type: "continuous", n: 4, L: 7, w: 8, P: { F: 50, span: 3, a: 2.5 } });
  near(r.reactions.reduce((s, x) => s + x.R, 0), r.total_load);
});

test("input checks", () => {
  assert.throws(() => designForces({ type: "continuous", n: 9, L: 5, w: 1 }));
  assert.throws(() => designForces({ type: "simple", L: 5, P: { F: 10, span: 1, a: 7 } }));
});
