/**
 * Design forces of beams – simply supported, cantilever, continuous with equal spans.
 *
 * Method: direct stiffness method with Euler–Bernoulli beam elements (2 DOF per node: deflection v, rotation θ).
 * Each span is divided into small elements, a node is placed under every point load, and a UDL is applied as
 * consistent nodal loads. Shear and moment inside an element follow from its end forces and the UDL on it,
 * so the results are exact for these load types (no discretisation error).
 *
 * Units: lengths m, forces kN, moments kNm, UDL kN/m, EI kNm². Sign convention: sagging moment positive,
 * downward loads positive, reactions positive upward, deflection positive downward.
 *
 * Scope of the lite version: one load case – a full UDL on all spans, or one point load (optionally both).
 * Load patterns, combinations and envelopes are left to the user (see SCOPE.md).
 */

/** Solve A x = b (A symmetric, small) by Gaussian elimination with partial pivoting. */
function solve(A, b) {
  const n = b.length, M = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    if (Math.abs(M[p][c]) < 1e-12) throw new Error("The beam is a mechanism – check the supports.");
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = c + 1; r < n; r++) {
      const f = M[r][c] / M[c][c];
      for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k];
    }
  }
  const x = new Array(n).fill(0);
  for (let r = n - 1; r >= 0; r--) {
    let s = M[r][n];
    for (let k = r + 1; k < n; k++) s -= M[r][k] * x[k];
    x[r] = s / M[r][r];
  }
  return x;
}

/** Element stiffness matrix (local = global for a horizontal beam). */
function kElem(EI, L) {
  const a = 12 * EI / L ** 3, b = 6 * EI / L ** 2, c = 4 * EI / L, d = 2 * EI / L;
  return [[a, b, -a, b], [b, c, -b, d], [-a, -b, a, -b], [b, d, -b, c]];
}

/**
 * @param {object} p
 * @param {"simple"|"cantilever"|"continuous"} p.type
 * @param {number} p.L       span length (m); for "continuous" every span has this length
 * @param {number} [p.n=1]   number of spans (continuous: 2–6)
 * @param {number} [p.w=0]   UDL on all spans (kN/m, downward +)
 * @param {object} [p.P]     one point load { F (kN), span (1-based), a (m from the left support of that span) }
 * @param {number} [p.EI]    flexural stiffness (kNm²) – only needed for deflections
 * @param {number} [p.points=21] output points per span
 */
export function designForces(p) {
  const type = p.type || "simple";
  const L = +p.L, n = type === "continuous" ? Math.round(p.n || 2) : 1, w = +(p.w || 0);
  if (!(L > 0)) throw new Error("Span L must be > 0.");
  if (type === "continuous" && (n < 2 || n > 6)) throw new Error("Continuous beam: 2 to 6 spans.");
  const P = p.P && +p.P.F ? { F: +p.P.F, span: Math.round(p.P.span || 1), a: +p.P.a } : null;
  if (P && (P.span < 1 || P.span > n || !(P.a >= 0 && P.a <= L))) throw new Error("Point load must lie on the beam.");
  const EI = p.EI > 0 ? +p.EI : 1;            /* forces do not depend on EI (prismatic beam) */
  const total = n * L, ne = 24;               /* elements per span */

  /* node positions: span subdivisions + point load position */
  const xs = new Set();
  for (let s = 0; s < n; s++) for (let k = 0; k <= ne; k++) xs.add(+(s * L + k * L / ne).toFixed(9));
  const xP = P ? (P.span - 1) * L + P.a : null;
  if (P) xs.add(+xP.toFixed(9));
  const X = [...xs].sort((a, b) => a - b), N = X.length, dof = 2 * N;

  const K = Array.from({ length: dof }, () => new Array(dof).fill(0)), F = new Array(dof).fill(0);
  for (let e = 0; e < N - 1; e++) {
    const le = X[e + 1] - X[e], k = kElem(EI, le), id = [2 * e, 2 * e + 1, 2 * e + 2, 2 * e + 3];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) K[id[i]][id[j]] += k[i][j];
    const fe = [w * le / 2, w * le * le / 12, w * le / 2, -w * le * le / 12];   /* consistent UDL loads (downward) */
    for (let i = 0; i < 4; i++) F[id[i]] -= fe[i];                              /* global v is upward */
  }
  if (P) F[2 * X.findIndex((x) => Math.abs(x - xP) < 1e-8)] -= P.F;

  /* supports */
  const fixed = new Set(), supX = [];
  const at = (x) => X.findIndex((v) => Math.abs(v - x) < 1e-8);
  if (type === "cantilever") { fixed.add(0); fixed.add(1); supX.push(0); }
  else for (let s = 0; s <= n; s++) { fixed.add(2 * at(s * L)); supX.push(s * L); }

  const free = [...Array(dof).keys()].filter((i) => !fixed.has(i));
  const u = new Array(dof).fill(0);
  const sol = solve(free.map((i) => free.map((j) => K[i][j])), free.map((i) => F[i]));
  free.forEach((i, k) => { u[i] = sol[k]; });

  /* reactions R = K u − F at the restrained DOFs */
  const react = supX.map((x) => {
    const i = 2 * at(x), Rv = K[i].reduce((s, kij, j) => s + kij * u[j], 0) - F[i];
    const r = { x, R: Rv };
    if (type === "cantilever") r.M = -(K[i + 1].reduce((s, kij, j) => s + kij * u[j], 0) - F[i + 1]);
    return r;
  });

  /* internal forces along every element */
  const out = [], EL = [];
  for (let e = 0; e < N - 1; e++) {
    const le = X[e + 1] - X[e], k = kElem(EI, le), ue = [u[2 * e], u[2 * e + 1], u[2 * e + 2], u[2 * e + 3]];
    const fe = [w * le / 2, w * le * le / 12, w * le / 2, -w * le * le / 12];
    const f = k.map((r, i) => r.reduce((s, kij, j) => s + kij * ue[j], 0) + fe[i]);   /* end forces on the element */
    const V1 = f[0], M1 = -f[1];
    const vUp = (s) => { const r = s / le, h1 = 1 - 3 * r * r + 2 * r ** 3, h2 = le * (r - 2 * r * r + r ** 3), h3 = 3 * r * r - 2 * r ** 3, h4 = le * (r ** 3 - r * r);
      return h1 * ue[0] + h2 * ue[1] + h3 * ue[2] + h4 * ue[3] - w * s * s * (le - s) ** 2 / (24 * EI); };   /* exact: Hermite + fixed-end UDL shape */
    const sample = (s) => ({ x: X[e] + s, V: V1 - w * s, M: M1 + V1 * s - w * s * s / 2, v: -vUp(s) });
    EL.push({ x0: X[e], le, sample });
    out.push(sample(0));
    if (w !== 0 && V1 / w > 1e-9 && V1 / w < le - 1e-9) out.push(sample(V1 / w));   /* zero shear inside: peak moment */
    if (e === N - 2) out.push(sample(le));
  }

  const per = Math.max(2, Math.round(p.points || 21));
  const pick = [];
  for (let s = 0; s < n; s++) for (let k = 0; k < per; k++) {
    const x = s * L + k * L / (per - 1);
    const el = EL.find((q) => x <= q.x0 + q.le + 1e-9) || EL[EL.length - 1], o = el.sample(Math.min(el.le, Math.max(0, x - el.x0)));
    pick.push({ x: +x.toFixed(4), V: o.V, M: o.M, v: p.EI > 0 ? o.v * 1000 : null });
  }

  const Ms = out.map((o) => o.M), Vs = out.map((o) => Math.abs(o.V));
  /* shear just left of an internal support or under a point load: include the value before the jump */
  for (let e = 1; e < N - 1; e++) {
    const le = X[e] - X[e - 1], k = kElem(EI, le), ue = [u[2 * e - 2], u[2 * e - 1], u[2 * e], u[2 * e + 1]];
    const fe = [w * le / 2, w * le * le / 12, w * le / 2, -w * le * le / 12];
    const f = k.map((r, i) => r.reduce((s, kij, j) => s + kij * ue[j], 0) + fe[i]);
    Vs.push(Math.abs(f[0] - w * le));
  }
  const iMax = Ms.indexOf(Math.max(...Ms)), iMin = Ms.indexOf(Math.min(...Ms));
  const dmax = p.EI > 0 ? Math.max(...out.map((o) => Math.abs(o.v))) * 1000 : null;
  return {
    input: { type, L, n, w, P, EI: p.EI || null },
    reactions: react,
    Mmax: { value: Math.max(0, Ms[iMax]), x: out[iMax].x },
    Mmin: { value: Math.min(0, Ms[iMin]), x: out[iMin].x },
    Vmax: Math.max(...Vs),
    deflectionMax_mm: dmax,
    total_load: w * total + (P ? P.F : 0),
    diagram: pick,
  };
}
