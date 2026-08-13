# Science Deck

An interactive, browser-based science flashcard application designed for quick concept revision across Physics, Chemistry, and Biology. Built using vanilla web technologies, it features 3D flip card animations, LaTeX math formula rendering, and keyboard-friendly navigation controls.

---

## Overview

Revising core STEM formulas and biological definitions usually means clicking through sluggish web applications loaded with heavy frameworks and tracking scripts. `science-deck` takes the opposite path: a quick, responsive, single-page interface that renders scientific formulas clearly and flips smoothly on any device.

Whether you need to review Ohm's Law, verify the phenotypic ratio of a monohybrid cross, or double-check organic chemistry general formulas, the deck provides a zero-distraction revision session right inside your browser.

---

## How It Works

1. **Card Layout & State**: The application tracks an array of structured question-and-answer objects in JavaScript, maintaining the active index in memory.
2. **3D Flip Mechanism**: Card faces leverage CSS `perspective` and `preserve-3d` transforms. Toggling the `.flipped` CSS class rotates the card 180 degrees along its Y-axis while `backface-visibility: hidden` seamlessly hides the non-active side.
3. **Smooth Transitions**: Switching between cards temporarily strips the flip state with a slight micro-delay (150ms timeout) before updating inner DOM content to prevent visual popping.
4. **Equation Support**: Math formulas are defined in standard LaTeX formatting (e.g., `$V = IR$`), keeping questions clear and precise.

---

## Key Features

* **Interactive 3D Flipping**: Realistic card rotation with smooth cubic-bezier easing.
* **Formula Support**: Formatted for mathematical notation and chemical equations.
* **Smart Navigation**: Next/Previous buttons automatically disable at array bounds to prevent out-of-bounds indexing.
* **Live Progress Tracker**: Keeps exact count of your position in the deck (e.g., `1 / 15`).
* **Zero Build Steps**: Runs directly in any web browser without needing `npm install` or bundlers.

---

## Tech Stack Breakdown

* **HTML5**: Standard markup providing semantic container elements and control buttons.
* **CSS3**: Custom layout utilizing Flexbox, CSS variables, and 3D transforms (`transform-style: preserve-3d`, `rotateY`).
* **JavaScript (ES6+)**: DOM manipulation, event listener binding, state management, and async card updating timeouts.

---

## Prerequisites & Web-Based Quick Start

You don't need to install Node.js, running build scripts, or set up a local web server to run this project.

### Option A: Open directly in GitHub Codespaces
1. Press `,` (comma) on this GitHub repository page or click **Code** > **Codespaces** > **Create codespace on main**.
2. Once the environment loads, right-click `index.html` in the file explorer and select **Open with Live Server** (or use the preview extension).

### Option B: Local Browser Run
1. Download or clone this repository.
2. Double-click `index.html` to launch it directly in Google Chrome, Firefox, Safari, or Edge.

---

## Project Structure

```text
science-deck/
├── .github/
│   └── workflows/
│       └── static-analysis.yml  # Lints code and validates markup on push/PR
├── .gitignore                   # Ignores OS metadata and local editor configurations
├── LICENSE                      # MIT License file
├── README.md                    # Core documentation
├── index.html                   # HTML structure and DOM bindings
├── script.js                    # Card dataset, flip handlers, and state management
└── style.css                    # Visual design, flex layouts, and 3D flip rules
```

## Roadmap

Roadmap
[ ] Add keyboard navigation shortcuts (Left/Right arrows to move, Spacebar to flip).

[ ] Add dynamic MathJax CDN injection for automated client-side LaTeX rendering.

[ ] Implement localized browser localStorage to save card flip progress between sessions.

[ ] Create dynamic topic filter tags (Physics, Chemistry, Biology).

```text "Education is not the learning of facts, but the training of the mind to think." — Albert Einstein```
