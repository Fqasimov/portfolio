# Portfolio

A one-page portfolio in Vue 3 + Vite. You stand inside a sphere lined with screenshots of every project: it drifts on its own, and scroll, drag or the arrow keys spin it. A centre card cycles through the projects in front of chrome rings, and Work, About and Contact open behind a black curtain.

Live: https://fqasimov.github.io/portfolio/

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

## Where things live

| File | What it holds |
| --- | --- |
| `src/projects.js` | Every project: name, line, blurb, live URL and repository. Add or reorder projects here. |
| `src/shots/` | Homepage screenshots (`name.jpg`) and a section further down (`name-b.jpg`), 1200×750. |
| `src/sphere.js` | The Three.js scene: curved tiles on the sphere, grid lines, chrome rings, inertia and hover. |
| `src/motion.js` | Spring physics (Remotion's mass/stiffness/damping model) and the ease-out curves. |
| `src/composables/useView.js` | Hash routing (`#work`, `#about`, `#contact`) and the curtain between views. |
| `src/components/` | One Vue component per part of the page. |

Motion follows Emil Kowalski's design-engineering rules (strong custom ease-out, springs for anything interruptible, press feedback) and respects `prefers-reduced-motion`: the sphere stops drifting and transitions become instant.

## Projects and where they are hosted

| Project | Live site | Source |
| --- | --- | --- |
| Yazilnow | https://yazilnow.az | `Fqasimov/barbers` |
| Freshness to your home | https://freshness.az | `Fqasimov/freshnesstoyourhome` |
| Saint Aslan | https://fqasimov.github.io/saintaslan/ | `gh-pages` branch |
| Noor Textile | https://fqasimov.github.io/noor_textile/ | `gh-pages` branch |
| Joli Collection | https://fqasimov.github.io/portfolio/work/joli-collection/ | private repo, so its build is served from this site |
| Ishique | https://fqasimov.github.io/ishique/ | `gh-pages` branch |
| Tag Cake | https://fqasimov.github.io/tag-cake/ | `gh-pages` branch |
| Nata Laundry | https://fqasimov.github.io/natalaundry/ | `gh-pages` branch (from the `website` branch) |
| The United Crafts | https://fqasimov.github.io/unitedcrafts.az/ | `gh-pages` branch |
| Best Boya | coming soon | `Fqasimov/bestboya` |
