# MILDLY. — Unhelpful Fake Merch Store

A deliberately unhelpful, single-page mock merchandise store. Browse a catalog of "mildly" disappointing products, sort and filter them in ways that don't really help, and step through a checkout flow. It's a front-end-only project built for fun and as a UI/UX experiment.

## Features

- **Product catalog** with six items, each with an illustration, SKU, price, tags, and description
- **Sort and filter controls** that behave in intentionally unhelpful ways, with commentary on each sort
- **Filter pills** that let you narrow products by attribute
- **Multi-step checkout** flow
- **Toast notifications** for feedback (no browser `alert()` calls)
- **Responsive layout** with a custom visual style

## Project Structure

```
.
├── index.html   # Page markup: header, catalog, and checkout sections
├── styles.css   # All styling, including layout, typography, and responsive rules
└── app.js       # Product data, rendering, sorting, filtering, and checkout logic
```

## Getting Started

No build step or dependencies are required.

1. Clone the repository:
   ```bash
   git clone https://github.com/tanishkaash/Tanishka.git
   cd Tanishka
   ```
2. Open `index.html` in a browser.

Optionally, serve it locally so the page behaves like a normal site:

```bash
# Python 3
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript (no frameworks)
- Google Fonts: Fraunces, Space Grotesk, DM Mono

## Customizing

Products are defined in the `PRODUCTS` array at the top of `app.js`. To add or change an item, edit or add an entry with the fields `id`, `sku`, `name`, `price`, `popularity`, `emotionalWeight`, `tags`, `filters`, `variant`, `description`, and `svg`.

## License
