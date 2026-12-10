# How to publish myformulas-lite (owner's checklist)

This file is for the owner. It can stay in the repo – it is useful to anyone maintaining the project.

## 0. What goes public – and what never does
- **Public:** only this folder (`myformulas-lite`) – a new, separate repository.
- **Never public:** the `myformulas-site` repository (keep it private), `.env` files, Netlify / Supabase / Google
  keys, the session secret, the guest / member logic, the full engines, customer or member data.
- **Standards:** formulas, clause numbers and design values (e.g. γ_M0 = 1.0) are fine. Do **not** paste text,
  figures or tables copied from EN / BS / JRA / ASCE documents – they are copyrighted. Cite the clause instead.
- **Section tables:** compute properties from dimensions; do not copy manufacturers' catalogue PDFs.
- **Before the first push**, search the folder: `git grep -nIE "secret|token|apikey|password|supabase|netlify"`.

## 1. Create the repository (5 minutes)
1. github.com → **New repository** → name `myformulas-lite`, **Public**, no README / licence (they are in the folder).
2. On your computer:
   ```bash
   cd myformulas-lite
   git init -b main
   git add .
   git commit -m "myformulas-lite v0.1.0: beam design forces, earth pressure coefficients"
   git remote add origin https://github.com/LeHoang102/myformulas-lite.git
   git push -u origin main
   ```
   (or `gh repo create LeHoang102/myformulas-lite --public --source . --push`)
3. Repository **About** (gear icon): description, website `https://myformulas.net`, topics
   `civil-engineering structural-engineering geotechnical-engineering eurocode education javascript`.

## 2. Settings
- **Issues** on; **Discussions** on (questions go there, bugs in Issues).
- **Branches → main:** require a pull request and the `test` check before merging.
- **Actions:** the workflow in `.github/workflows/test.yml` runs `npm test` on Node 18 / 20 / 22 for every push.
- **Pages:** Settings → Pages → Deploy from branch `main`, folder `/ (root)`. Demo:
  `https://lehoang102.github.io/myformulas-lite/examples/`.

## 3. First release
- GitHub → Releases → **Draft a new release** → tag `v0.1.0`, title "v0.1.0 – beam design forces, earth pressure",
  notes from `CHANGELOG.md`.
- Optional – **Zenodo** (zenodo.org, sign in with GitHub, switch the repo on): every release gets a DOI, so students
  and papers can cite it. `CITATION.cff` gives GitHub's "Cite this repository" button.

## 4. Optional – npm package
```bash
npm view myformulas-lite        # "404" = the name is free
npm login
npm publish --access public
```
Then anyone can `npm install myformulas-lite`. Publish again for each release after bumping `version` in
`package.json` (semantic versioning: 0.x while the API can still change).

## 5. Tell people
- myformulas.net: an "Open source" link in the footer / References page pointing to the repo.
- LinkedIn post with the demo link; r/StructuralEngineering, r/geotechnicalengineering, Eng-Tips forums;
  university lecturers you know (it suits coursework).

## 6. Keeping it going
- One tool per release, in the order of SCOPE.md (v0.2 RC + steel, v0.3 bolt / weld + lifting eye, v0.4 gravity wall
  + footing, v0.5 cantilever + strut wall + pile, v1.0 when the API is stable).
- Every formula has a reference comment; every tool has tests against a textbook or hand-calculated value.
- Pull requests: accept only with tests and a reference. Keep the scope lite – features that belong to the full tool
  stay on myformulas.net.
- The lite code is written fresh for teaching; never copy the site engines into it.
