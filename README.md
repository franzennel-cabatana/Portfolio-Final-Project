# Franzennel C. Cabataña — Portfolio

A personal portfolio for Franzennel C. Cabataña, a 3rd-year IT student and web
designer. The site presents selected projects, skills, education, contact
information, and creative work.

## Online Viewing

The portfolio site is also available on Render and GithubPages

Render link:
https://franzennels-portfolio.onrender.com

GithubPages link:
https://franzennel-cabatana.github.io/Portfolio-Final-Project/index.html

## Features

- Responsive layout built with HTML, CSS Grid, and Flexbox
- Portfolio content loaded from `data/portfolio.json`
- Project category filters
- Active navigation section highlighting
- Mobile navigation menu
- Email copy button
- Creative artwork and cosplay galleries
- Smooth navigation and reduced-motion support

## Lotus theme

The home and creative pages share the glass panels and gradient navigation in
`css/style.css`. The local Pixelify Sans font is distributed under the SIL
Open Font License in `fonts/OFL.txt`. The pixel lotus, winged heart, bow, star
and petal illustrations are SVG files in `images/`.

Use the bottom-right pause button to stop the petals or resume them. The site
remembers this preference on the same browser when local storage is available.
With reduced motion enabled in system settings, the animation stays off.

## Run Locally

From the project folder, start a local server:

```bash
python -m http.server 3000
```

Then open <http://localhost:3000/> in a browser.

The page is not intended to run reliably by opening `index.html` directly
because the JavaScript fetches local JSON data.


## Project Structure

- `index.html` — Main portfolio page
- `creative.html` — Creative work gallery
- `css/` — Main and creative gallery styles
- `js/` — Portfolio and gallery scripts
- `data/portfolio.json` — Portfolio content
- `images/` — Profile, project, and background images
