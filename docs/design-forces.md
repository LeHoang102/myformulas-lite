# Beam design forces – method

**Direct stiffness method**, Euler–Bernoulli beam elements with two degrees of freedom per node (deflection v,
rotation θ). For an element of length l and stiffness EI:

```
        EI   [ 12    6l   −12    6l  ]
  k  = ───   [ 6l   4l²   −6l   2l² ]
        l³   [ −12  −6l    12   −6l  ]
             [ 6l   2l²   −6l   4l² ]
```

1. Each span is divided into 24 elements; a node is added under the point load.
2. A UDL w on an element becomes consistent nodal loads `[wl/2, wl²/12, wl/2, −wl²/12]`.
3. Supports fix v (pinned) – or v and θ at the fixed end of a cantilever.
4. Solve **K u = F** for the free DOFs (Gaussian elimination).
5. Element end forces `f = k uₑ + fₑ`; inside the element
   `V(s) = V₁ − w s`, `M(s) = M₁ + V₁ s − w s²/2`, and the peak moment is found where V(s) = 0.
6. Deflection inside an element: Hermite shape functions plus the fixed-end UDL shape `w s²(l − s)²/(24EI)`.

Because the element equations are exact for point loads and UDLs, the results equal the classical formulas
(wL²/8, −0.1wL² for three spans, …) – see `test/design-forces.test.js`.

References: Kassimali, *Matrix Analysis of Structures*; Hibbeler, *Structural Analysis* (beam tables for the tests).
