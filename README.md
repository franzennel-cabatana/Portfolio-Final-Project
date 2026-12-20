# Lotus Portfolio

Franzennel C. Cabataña · IT 110 · Caraga State University

[Source repository](https://github.com/franzennel-cabatana/Final-Project) · [GitHub Pages address once enabled](https://franzennel-cabatana.github.io/Final-Project/)

This portfolio features [AirLink](https://airlink-frontend-n4tg.onrender.com/), [Rent-A-Cos](https://github.com/franzennel-cabatana/Rent-A-Cos), and [Home Protection System](https://github.com/franzennel-cabatana/CSC126Midterms). Creative Work has separate Art and Cosplay galleries.

## Run locally

Run `python3 -m http.server 3000` from this folder and open http://localhost:3000/. Both pages use HTTP to fetch data/portfolio.json.

## Features

Semantic HTML5, responsive CSS Grid and Flexbox, vanilla JavaScript and JSON. The homepage includes a mobile menu, active navigation, project filters, a copy-email button and smooth scrolling with reduced-motion support. The script checks the HTTP response and displays loading and error messages.

## Editing content

Update personalInfo, skills, education, projects and socialLinks in data/portfolio.json. To demonstrate dynamic rendering, duplicate one project object in the array, change its title and link, save and refresh. Its card and category appear automatically. Use trusted content.

Save art in images/art/ and cosplay photos in images/cosplay/. Add each entry to creativeWork.artwork or creativeWork.cosplay respectively. For example, after saving a drawing as images/art/lotus.webp, use

```json
{"title":"Lotus study","image":"images/art/lotus.webp","alt":"A pink lotus drawn in colored pencil"}
```

Optional caption and credit fields appear beneath the title. Use only images you have permission to publish.

## Credits

OpenAI generated the lotus background and assisted with code and illustrations. Project logos come from the linked AirLink site and Rent-A-Cos repository.
