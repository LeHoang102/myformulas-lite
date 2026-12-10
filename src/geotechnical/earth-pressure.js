/**
 * Earth pressure coefficients – at rest (K0), active (Ka) and passive (Kp) by Rankine and Coulomb.
 *
 * Angles in degrees:
 *   phi   effective angle of shearing resistance φ'
 *   beta  backfill slope above horizontal β (positive upwards away from the wall)
 *   theta angle of the wall back with the vertical θ (Coulomb only; sign as in Das, Principles of Foundation
 *         Engineering – check the figure there before using a non-zero value)
 *   delta wall friction angle δ
 *
 * References
 *   Jaky (1944): K0 = 1 − sin φ'
 *   Mayne & Kulhawy (1982): K0,oc = (1 − sin φ') · OCR^(sin φ')
 *   Rankine (1857): inclined backfill, pressure parallel to the slope
 *   Coulomb (1776): planar wedge with wall friction (closed form as in Das, Eq. for Ka and Kp)
 */

const rad = (d) => (d * Math.PI) / 180;

/** At-rest coefficient, normally or over-consolidated sand / clay (horizontal ground). */
export function k0(phi, OCR = 1) {
  if (!(phi > 0 && phi < 90)) throw new Error("φ' must be between 0 and 90°.");
  if (!(OCR >= 1)) throw new Error("OCR must be ≥ 1.");
  const s = Math.sin(rad(phi));
  return (1 - s) * Math.pow(OCR, s);
}

/** Rankine coefficients for a vertical, smooth wall with backfill slope β ≤ φ. */
export function rankine(phi, beta = 0) {
  if (!(phi > 0 && phi < 90)) throw new Error("φ' must be between 0 and 90°.");
  if (Math.abs(beta) > phi) throw new Error("Rankine: the backfill slope β cannot exceed φ'.");
  const cb = Math.cos(rad(beta)), r = Math.sqrt(cb * cb - Math.cos(rad(phi)) ** 2);
  const Ka = (cb * (cb - r)) / (cb + r), Kp = (cb * (cb + r)) / (cb - r);
  /* pressure acts parallel to the slope: horizontal component K·cos β */
  return { Ka, Kp, Ka_h: Ka * cb, Kp_h: Kp * cb, direction_deg: beta };
}

/** Coulomb coefficients with wall friction δ, wall batter θ and backfill slope β. */
export function coulomb(phi, delta = 0, beta = 0, theta = 0) {
  if (!(phi > 0 && phi < 90)) throw new Error("φ' must be between 0 and 90°.");
  if (beta > phi) throw new Error("Coulomb: the backfill slope β cannot exceed φ'.");
  const f = rad(phi), d = rad(delta), b = rad(beta), t = rad(theta);
  const ra = Math.sqrt((Math.sin(f + d) * Math.sin(f - b)) / (Math.cos(d + t) * Math.cos(t - b)));
  const Ka = Math.cos(f - t) ** 2 / (Math.cos(t) ** 2 * Math.cos(d + t) * (1 + ra) ** 2);
  const rp = Math.sqrt((Math.sin(f + d) * Math.sin(f + b)) / (Math.cos(d - t) * Math.cos(t - b)));
  if (rp >= 1) throw new Error("Coulomb passive: no solution for these angles.");
  const Kp = Math.cos(f + t) ** 2 / (Math.cos(t) ** 2 * Math.cos(d - t) * (1 - rp) ** 2);
  const notes = [];
  if (delta > phi / 2) notes.push("Coulomb Kp is unconservative for δ > φ'/2 (planar wedge); use a log-spiral method (e.g. Caquot–Kérisel / EN 1997-1 Annex C) for passive resistance.");
  /* the resultant is inclined at δ to the normal of the wall back: horizontal components */
  return { Ka, Kp, Ka_h: Ka * Math.cos(d + t), Kp_h: Kp * Math.cos(d - t), notes };
}

/** All three in one call – convenient for tables. */
export function earthPressure({ phi, OCR = 1, beta = 0, theta = 0, delta = 0 }) {
  const out = { K0: k0(phi, OCR) };
  try { out.rankine = rankine(phi, beta); } catch (e) { out.rankine = { error: e.message }; }
  try { out.coulomb = coulomb(phi, delta, beta, theta); } catch (e) { out.coulomb = { error: e.message }; }
  return out;
}
