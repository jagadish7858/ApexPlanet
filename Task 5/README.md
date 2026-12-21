# Task 5: Final Project and Optimization (ApexStore)

## Objective
Build a complete capstone e-commerce web application optimized for performance, responsiveness, and cross-browser compatibility.

## Features & Optimizations
- **Full E-Commerce Flow**: Live search (debounced), category filtering, interactive cart drawer with quantity controls, `localStorage` persistence, and checkout flow.
- **Performance**:
  - Minified production assets (`styles.min.css` and `app.min.js`), with readable source files in `src/`.
  - Native image lazy loading (`loading="lazy"`) and inline SVG data URIs to eliminate extra HTTP requests.
  - Deferred JavaScript loading (`defer`) for faster first contentful paint.
- **Cross-Browser & Mobile Responsive**: System font stack, standard CSS Flexbox/Grid, and responsive breakpoints tested across desktop and mobile viewports.

## How to Run
Open `index.html` in any modern web browser.
