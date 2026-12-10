// Run: node examples/node-example.mjs
import { designForces, earthPressure } from "../src/index.js";

const beam = designForces({ type: "continuous", n: 3, L: 6, w: 25, EI: 2.1e5 });
console.log("3-span beam, 25 kN/m:");
console.log("  max sagging M =", beam.Mmax.value.toFixed(1), "kNm at x =", beam.Mmax.x.toFixed(2), "m");
console.log("  max hogging M =", beam.Mmin.value.toFixed(1), "kNm");
console.log("  reactions     =", beam.reactions.map((r) => r.R.toFixed(1)).join(", "), "kN");

const k = earthPressure({ phi: 32, delta: 21, beta: 10 });
console.log("φ' = 32°: K0 =", k.K0.toFixed(3), " Ka (Rankine) =", k.rankine.Ka.toFixed(3), " Ka (Coulomb) =", k.coulomb.Ka.toFixed(3));
