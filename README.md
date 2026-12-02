# Quick Cook: Quick Cooking Guide for Students

**Modern Programming Language (601316), Phase 1**
Project 4, دليل الطبخ السريع للطلاب: an interactive guide to cheap, quick recipes that need no complicated tools.

Built with **Node.js, Express and EJS**, styled with **Bootstrap 5**. MongoDB comes in Phase 2.

## Run it

You need Node.js 18 or newer.

```bash
npm install
npm start
```

Then open <http://localhost:3000>.

`npm run dev` restarts the server automatically whenever you save a file.

## Phase 1 pages

| # | Page | URL | View | Concepts used |
|---|------|-----|------|---------------|
| 1 | Home | `/` | `index.ejs` | `app.get('/')`, `res.render()`, EJS variables (`<%= tagline %>`, `<%= recipeCount %>`) |
| 2 | About | `/about` | `about.ejs` | Static route, EJS template, `context` object passed to `res.render()` |
| 3 | Features / Info | `/features` | `features.ejs` | `features` and `recipes` arrays in the context, `<% for %>` loops, partials (`featureCard.ejs`, `recipeCard.ejs`) |
| 4 | Item (Recipe) Detail | `/recipes/:id` e.g. `/recipes/3` | `recipe.ejs` | Route parameter `:id`, `req.params.id`, `res.render()`; unknown ids fall through to the 404 page |
| 5 | Contact (static) | `/contact` | `contact.ejs` | Bootstrap form inside the shared header/footer layout; no POST route yet |
| 6 | 404 / Error | any unknown URL | `404.ejs` | `app.use()` catch-all placed last, `res.status(404).render()` |
| 7 | Base Layout Demo | `/layout-demo` | `layout-demo.ejs` | Partials `header.ejs` and `footer.ejs` pulled in with `<%- include() %>` |

## Project structure

```
quick-cook/
├── app.js                  ← Express app: setup + all routes (each page is labelled)
├── package.json
├── data/
│   ├── site.js             ← project text, team, contact info, navbar links
│   ├── features.js         ← app features (Features page)
│   └── recipes.js          ← recipe data (Features + Recipe Detail pages)
├── public/
│   └── css/style.css       ← custom styles on top of Bootstrap
└── views/
    ├── partials/
    │   ├── header.ejs      ← <head>, CSS links, navbar
    │   ├── footer.ejs      ← footer, Bootstrap JS, closing tags
    │   ├── featureCard.ejs
    │   └── recipeCard.ejs
    ├── index.ejs
    ├── about.ejs
    ├── features.ejs
    ├── recipe.ejs
    ├── contact.ejs
    ├── 404.ejs
    └── layout-demo.ejs
```

## Before you submit

- Put your real team names, student IDs and roles in `data/site.js` (`team`).
- Change the contact email and location in `data/site.js` (`contact`).
- Recipe costs in `data/recipes.js` are rough estimates in JOD. Adjust them if you like.

## Phase 2 notes

- Replace `data/recipes.js` with a Mongoose `Recipe` model and read it with `Recipe.find()` and `Recipe.findById(req.params.id)`.
- Add `app.use(express.urlencoded({ extended: true }))` and an `app.post('/contact', ...)` route, then give the contact form `method="POST" action="/contact"` and remove the script at the bottom of `contact.ejs`.
