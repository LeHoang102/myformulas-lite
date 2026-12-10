# Earth pressure coefficients – equations

**At rest** – Jaky (1944), Mayne & Kulhawy (1982):
K0 = (1 − sin φ') · OCR^(sin φ')

**Rankine** – vertical smooth wall, backfill slope β (pressure parallel to the slope):
Ka = cos β · (cos β − √(cos²β − cos²φ')) / (cos β + √(cos²β − cos²φ'))
Kp = cos β · (cos β + √(cos²β − cos²φ')) / (cos β − √(cos²β − cos²φ'))
For β = 0: Ka = tan²(45° − φ'/2), Kp = tan²(45° + φ'/2).

**Coulomb** – wall friction δ, backfill slope β, wall back at θ to the vertical:
Ka = cos²(φ' − θ) / [cos²θ · cos(δ + θ) · (1 + √(sin(φ' + δ) sin(φ' − β) / (cos(δ + θ) cos(θ − β))))²]
Kp = cos²(φ' + θ) / [cos²θ · cos(δ − θ) · (1 − √(sin(φ' + δ) sin(φ' + β) / (cos(δ − θ) cos(θ − β))))²]

The planar Coulomb wedge overestimates Kp when δ > φ'/2; use log-spiral values (Caquot–Kérisel, EN 1997-1
Annex C) for passive resistance in design.

Pressure at depth z (no cohesion, no water): σ'h = K · γ · z (+ K · q for a surcharge q).

Reference values used in the tests: Das, *Principles of Foundation Engineering* (Rankine and Coulomb tables).
