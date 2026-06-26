# Another Coffee

A cinematic premium coffee website built as a polished static front-end for a modern cafe, coffee menu, and retail coffee product experience.

![Another Coffee Preview](preview.png)

## Links

- Live Demo: https://picartweb.com/coffee/
- Portfolio: https://picartweb.com/projects
- GitHub repo: https://github.com/PicartWeb/coffe-beans

## Overview

Another Coffee is a dark, editorial-style cafe homepage with oversized typography, orange coffee-house accents, scroll movement, product cards, and a fully clickable menu system. The site is designed to feel premium, cinematic, and portfolio-ready while staying simple to run and customize.

The project is static and lightweight. It does not require a backend, database, package manager, or build step.

## Highlights

- Premium full-screen coffee hero
- Dark cinematic visual direction
- Large responsive typography
- Coffee, dessert, snack, capsule, and retail product sections
- Clickable product and category cards
- Accessible product/menu modal
- English and German language switcher
- Selected language saved in `localStorage`
- Scroll progress indicator
- Scroll-triggered reveal animation
- Parallax background movement
- Heading slide and scale movement
- Product hover tilt and image motion
- Responsive desktop, tablet, and mobile layout
- Reduced-motion support
- Clean Picart Web footer credit

## Menu Content

### Coffee

- Espresso - CHF 4.50
- Flat White - CHF 5.90
- Iced Latte - CHF 6.50
- Filter Coffee - CHF 5.50

### Desserts

- Tiramisu - CHF 7.90
- Butter Croissant - CHF 3.80
- Chocolate Cake - CHF 6.90
- Cheesecake - CHF 7.50

### Snacks

- Avocado Toast - CHF 12.50
- Focaccia Sandwich - CHF 11.90
- Granola Bowl - CHF 9.80
- Toast & Egg - CHF 10.50

### Retail / Capsules

- House Espresso Beans 250g - CHF 14.90
- 1kg Coffee Bag - CHF 34.90
- Capsule Box 10 pcs - CHF 7.90
- Capsule Box 30 pcs - CHF 21.90

## Pages

- `index.html` - homepage, menu, featured products, shop CTA, contact section, modal, and footer
- `test.html` - optional local testing file

## Tech Stack

- HTML5
- CSS3
- JavaScript
- Font Awesome
- Google Fonts

## Run Locally

Open `index.html` directly in a browser, or use a local static server.

```bash
# Node.js
npx serve .

# PHP
php -S localhost:8000
```

Then open:

```text
http://localhost:8000
```

## Folder Structure

```text
.
├── css/
│   └── style.css
├── images/
│   └── image assets
├── js/
│   └── script.js
├── index.html
├── LICENSE
├── picartwebzi.png
├── preview.png
├── README.md
└── test.html
```

## Customization

- Edit page structure and static fallback text in `index.html`.
- Edit menu items, translations, modal text, prices, and product descriptions in `js/script.js`.
- Edit colors, typography, spacing, responsive behavior, and animation timing in `css/style.css`.
- Replace remote image URLs with local files if the website should work fully offline.
- Keep `picartwebzi.png` in the root folder for the favicon and Picart Web footer credit.

## Credits

Website by Picart Web.

- Portfolio: https://picartweb.com/projects
- Website: https://picartweb.com

## License

See [LICENSE](LICENSE).
