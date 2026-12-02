const path = require('path');
const express = require('express');

const site = require('./data/site');
const features = require('./data/features');
const recipes = require('./data/recipes');

const app = express();
const PORT = process.env.PORT || 3000;


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve CSS / images from the /public folder
app.use(express.static(path.join(__dirname, 'public')));


app.use((req, res, next) => {
  res.locals.appName = site.appName;
  res.locals.course = site.course;
  res.locals.navLinks = site.navLinks;
  res.locals.currentPath = req.path;
  res.locals.year = new Date().getFullYear();
  next();
});


// Page 1 — Home
// Concepts: Express route (GET /), res.render(), EJS variables

app.get('/', (req, res) => {
  res.render('index', {
    title: 'Home',
    tagline: site.tagline,
    problem: site.problem,
    solution: site.solution,
    recipeCount: recipes.length,
    maxMinutes: Math.max(...recipes.map((r) => r.minutes)),
    minCost: Math.min(...recipes.map((r) => r.costPerServing)),
  });
});


// Page 2 — About
// Concepts: static route, EJS template, context object

app.get('/about', (req, res) => {
  const context = {
    title: 'About',
    projectTitle: site.projectTitle,
    projectTitleAr: site.projectTitleAr,
    description: site.description,
    problem: site.problem,
    techStack: site.techStack,
    team: site.team,
  };
  res.render('about', context);
});


// Page 3 — Features / Info
// Concepts: arrays in the context, <% for %> loops, partials

app.get('/features', (req, res) => {
  res.render('features', {
    title: 'Features & Recipes',
    features,
    recipes,
  });
});


// Page 4 — Item (recipe) detail
// Concepts: route parameter (:id), req.params, res.render()

app.get('/recipes/:id', (req, res, next) => {
  const recipe = recipes.find((r) => String(r.id) === req.params.id);

  // Unknown id (e.g. /recipes/99) → skip to the 404 handler below
  if (!recipe) return next();

  res.render('recipe', {
    title: recipe.title,
    recipe,
    paramId: req.params.id,
  });
});

// Page 5 — Contact (static)
// Concepts: EJS form, shared layout (header/footer), Bootstrap styling.
// There is no POST route yet; the form gets connected in Phase 2.

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact', contact: site.contact });
});


// Page 7 — Base layout demo
// Concepts: EJS partials (header.ejs, footer.ejs) with <%- include() %>

app.get('/layout-demo', (req, res) => {
  res.render('layout-demo', { title: 'Layout Demo', pages: site.pages });
});


// Page 6 — 404 / Error
// Concepts: app.use() catch-all, res.status(404).render()
// app.use() with no path runs for any request no route above answered,
// so this MUST stay after all the other routes.

app.use((req, res) => {
  res.status(404).render('404', {
    title: 'Page Not Found',
    url: req.originalUrl,
  });
});

app.listen(PORT, () => {
  console.log(`${site.appName} is running at http://localhost:${PORT}`);
});
