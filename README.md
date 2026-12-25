<div align="center">

# ✳ PIXELTHEORY

### ART, BY ALGORITHM.

A creative coding playground exploring the space where mathematics meets imagination.

[**Explore the repository**](https://github.com/kylie-69/PixelTheory)

![Status](https://img.shields.io/badge/status-active-9f83c8?style=flat-square)
![Made with](https://img.shields.io/badge/made%20with-p5.js-ed225d?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-c6a8ff?style=flat-square)

</div>

---

## The idea

PixelTheory is an ongoing collection of generative artworks. Each experiment begins with a small set of rules — geometry, recursion, randomness, movement — and lets the computer discover the details.

**Not drawn by hand. Discovered by code.**

## The collection

| No. | Experiment | What it explores |
|:--:|---|---|
| 01 | **Chromatic Orbit** | Orbital geometry, particles and interaction |
| 02 | **Fractal Garden** | Recursive branching inspired by nature |
| 03 | **Liquid Lines** | Flow fields and vector movement |
| 04 | **Soft Frequencies** | Oscillation and layered waveforms |

## Try it

1. Clone this repository.
2. Open `index.html` in a modern browser, or use VS Code Live Server.
3. Choose an experiment and interact with its canvas.

### Canvas controls

| Action | Control |
|---|---|
| Change the artwork | Select an experiment card |
| Randomize the current artwork | Press `R` or click **Regenerate** |
| Export as a PNG | Press `S` or click **Save artwork** |
| Influence the artwork | Move or drag your pointer |

## Built with

- HTML5 and CSS3
- Vanilla JavaScript
- [p5.js](https://p5js.org/) for creative coding and canvas rendering

No build step, package installation, or API key required.

## Run locally

```bash
git clone https://github.com/kylie-69/PixelTheory.git
cd PixelTheory
python -m http.server 8000
```

Visit `http://localhost:8000`.

## Publish with GitHub Pages

A GitHub Actions workflow is included at `.github/workflows/deploy.yml`.

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. The workflow will deploy the site on the next push to `main`. You can also run it manually from the **Actions** tab.

When deployment succeeds, the website will be available at:

`https://kylie-69.github.io/PixelTheory/`

## Project structure

```text
PixelTheory/
├── .github/workflows/deploy.yml
├── index.html       # Main experience and layout
├── style.css        # Visual design and responsive styles
├── sketch.js        # Four generative art experiments
├── favicon.svg      # Project mark
├── LICENSE          # MIT license
└── README.md        # Project guide
```

---

<div align="center">

*Made of logic and a little chaos.*

**PIXELTHEORY © 2026**

</div>
