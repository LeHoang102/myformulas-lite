# Scope of myformulas-lite

The lite library is a **teaching version** of ten myformulas.net tools: the formulas a student or engineer needs to
understand the method and build a simple version of their own. The full tools (step-by-step reports, PDFs, sketches,
DXF, design combinations, more cases) stay on [myformulas.net](https://myformulas.net).

Status: ✅ in this release · ⏳ planned

| # | Tool | File | Status |
|---|------|------|--------|
| A1 | Beam design forces | `src/structural/design-forces.js` | ✅ v0.1 |
| A2 | Rectangular RC section capacity | `src/structural/rc-rect.js` | ⏳ v0.2 |
| A3 | Structural steel section capacity | `src/structural/steel-section.js` | ⏳ v0.2 |
| A4 | Bolt / weld group and lifting eye | `src/structural/bolt-weld.js`, `lifting-eye.js` | ⏳ v0.3 |
| B1 | Earth pressure coefficients | `src/geotechnical/earth-pressure.js` | ✅ v0.1 |
| B2 | Gravity wall | `src/geotechnical/gravity-wall.js` | ⏳ v0.4 |
| B3 | Cantilever (embedded) wall | `src/geotechnical/cantilever-wall.js` | ⏳ v0.5 |
| B4 | Single-strut wall | `src/geotechnical/strut-wall.js` | ⏳ v0.5 |
| B5 | Shallow footing | `src/geotechnical/footing.js` | ⏳ v0.4 |
| B6 | Pile axial capacity | `src/geotechnical/pile.js` | ⏳ v0.5 |

Common to every tool – **not** in the lite version: step-by-step calculation reports, PDF / print layout, input
sketches, DXF export, Eurocode design approaches and load combinations, saved projects, member features.

---

## A. Structural

### A1. Beam design forces ✅
- **In:** simply supported, cantilever, continuous beam with 2–6 **equal spans**; one load case = full UDL on all spans
  and/or **one point load**; reactions, max sagging / hogging moment, max shear, deflection (if EI given), V / M / v
  diagram points.
- **Out:** trusses and frames, unequal spans, partial UDLs, load patterns and envelopes, moving loads, combinations.

### A2. Rectangular RC section capacity (EN 1992-1-1) ⏳
- **In:** b, h, cover, top / bottom bars, f_ck, f_yk; bending resistance M_Rd (singly / doubly reinforced, parabola-
  rectangle or rectangular block), axial resistance, **N–M capacity curve**, shear resistance V_Rd,c and V_Rd,s
  (capacity values only), reinforcement content checks A_s,min / A_s,max (9.2.1.1, 9.5.2).
- **Out:** detailed calculation steps, **crack width**, deflection, biaxial bending, slenderness / second order,
  torsion, detailing rules beyond A_s,min / A_s,max.

### A3. Structural steel section capacity (EN 1993-1-1) ⏳
- **In:** I / H, RHS / SHS, CHS, channel, angle from their dimensions; **section classification** (Table 5.2);
  **section properties** (A, I_y, I_z, W_el, W_pl, i, A_v); **plastic / elastic capacities** N_pl,Rd, N_t,Rd,
  M_c,Rd (W_pl for class 1–2, W_el for class 3), V_pl,Rd.
- **Out:** detailed steps, flexural / torsional / **lateral-torsional buckling**, class 4 effective sections, combined
  N + M + V interaction, section catalogues (properties are computed from the dimensions entered).

### A4. Bolt / weld group and lifting eye (EN 1993-1-8) ⏳
- **In:** bolt group under eccentric in-plane shear (elastic / instantaneous-centre-free method), bolt shear and
  bearing resistance (Table 3.4); fillet weld group under eccentric shear, simplified method 4.5.3.3; lifting eye
  (padeye): pin shear and bearing, net section and tear-out, eye geometry (3.13, Table 3.9).
- **Out:** slip-resistant and pre-loaded bolts, prying, block tearing, out-of-plane weld moments, dynamic / fatigue,
  lifting-equipment codes (DNV, ASME BTH-1).

## B. Geotechnical

### B1. Earth pressure coefficients ✅
- **In:** K0 (Jaky; Mayne & Kulhawy with OCR), Ka / Kp by **Rankine** (sloping backfill) and **Coulomb** (wall
  friction δ, backfill slope β, wall batter θ), horizontal components, warning on Coulomb Kp for δ > φ'/2.
- **Out:** log-spiral / Caquot–Kérisel tables, seismic (Mononobe–Okabe), cohesion terms (added in B2–B4).

### B2. Gravity wall (factor of safety method) ⏳
- **In:** wall geometry (trapezoid, toe / heel), one backfill soil, surcharge, water table behind the wall; Rankine or
  Coulomb thrust; FOS against **sliding, overturning, bearing** (eccentricity, Meyerhof effective width).
- **Out:** EC7 partial factors, multiple soils, global stability, seismic, structural design of the wall.

### B3. Cantilever (embedded) wall – max 3 soil layers ⏳
- **In:** up to 3 layers (γ, c', φ'), excavation depth, water level both sides, surcharge; free-earth (fixed-earth by
  the simplified 1.2 × d₀ rule) embedment with FOS on passive resistance, maximum bending moment and its depth.
- **Out:** soil–structure interaction (springs), seepage pressures, berms, staged excavation, wall section design.

### B4. Single-strut (propped) wall – max 3 soil layers ⏳
- **In:** as B3 plus strut level; **free-earth support** method – embedment for moment equilibrium about the strut
  with FOS on passive, strut force, maximum moment.
- **Out:** multi-strut walls, apparent earth pressure envelopes, SSI, strut / waler design.

### B5. Shallow footing (FOS method, 1 soil layer) ⏳
- **In:** strip / rectangular / circular footing, depth, one soil (c', φ', γ), water table, vertical + horizontal
  load and eccentricity; bearing capacity (Terzaghi / Meyerhof / Vesić factors with shape, depth, inclination) and
  allowable bearing = q_ult / FOS; sliding FOS.
- **Out:** layered soils, settlement, EC7 Annex D partial factors, punching on soft layers.

### B6. Pile axial capacity (FOS method, max 3 soil layers) ⏳
- **In:** bored or driven pile, diameter, length, up to 3 layers; shaft friction by **α-method** (clay) and
  **β / K·tanδ method** (sand), end bearing (9c_u, N_q σ'_v with a limit), allowable load = Q_ult / FOS (and separate
  shaft / base factors).
- **Out:** pile groups, negative skin friction, lateral load, settlement, SPT / CPT correlations, EC7 model factors.
