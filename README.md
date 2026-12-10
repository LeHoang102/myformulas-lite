# myformulas-lite

Simple, readable civil engineering calculations from **[myformulas.net](https://myformulas.net)** – written to be
**learned from**. Every tool is one short JavaScript file with the formulas, the references and tests against
textbook values. Use it to understand a method, check a hand calculation, or build your own simple tool.

> **For learning.** This is not a design package. Results must be checked by a qualified engineer before they are used
> for design. The full tools – step-by-step reports, PDFs, sketches, DXF, design combinations – are on
> [myformulas.net](https://myformulas.net).

## Tools

| Tool | Status |
|------|--------|
| Beam design forces – simply supported, cantilever, continuous equal spans (UDL / one point load) | ✅ |
| Earth pressure coefficients – K0, Rankine, Coulomb | ✅ |
| Rectangular RC section capacity · steel section capacity · bolt / weld groups · lifting eye | ⏳ |
| Gravity wall · cantilever wall · single-strut wall · shallow footing · pile capacity | ⏳ |

What each tool covers – and what it deliberately leaves out – is in **[SCOPE.md](SCOPE.md)**.

## Use

No dependencies. Node 18+ or any modern browser.

```bash
git clone https://github.com/LeHoang102/myformulas-lite.git
cd myformulas-lite
npm test                       # runs the checks against textbook values
node examples/node-example.mjs
```

```js
import { designForces, earthPressure } from "myformulas-lite";

const r = designForces({ type: "continuous", n: 3, L: 6, w: 25 });   // 3 spans of 6 m, 25 kN/m
r.Mmin.value   // −90 kNm over the inner supports (−0.1 wL²)
r.reactions    // [{x: 0, R: 60}, {x: 6, R: 165}, ...]

earthPressure({ phi: 30, delta: 20 })
// { K0: 0.5, rankine: { Ka: 0.333, Kp: 3 }, coulomb: { Ka: 0.297, Kp: 6.105, notes: [...] } }
```

Browser demo: open `examples/index.html` through any local web server (`npx serve` or `python -m http.server`), or
see the live demo on GitHub Pages.

## Units and signs

kN, m, kNm, kN/m, kPa, degrees. Sagging moment positive, downward load positive, reactions positive upward.

## Method notes

- [docs/design-forces.md](docs/design-forces.md) – stiffness method in 60 lines
- [docs/earth-pressure.md](docs/earth-pressure.md) – K0, Rankine and Coulomb equations

## Contributing

Corrections and new test cases are welcome – see [CONTRIBUTING.md](CONTRIBUTING.md). Please quote the reference
(book, standard clause) for any formula you add.

## Licence

Code: [MIT](LICENSE). The name **My Formulas** and its logo are not covered by the licence.
