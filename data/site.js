// All the project text lives here. Edit this file to change what the pages say.

module.exports = {
  appName: 'Quick Cook',
  projectTitle: 'Quick Cooking Guide for Students',
  projectTitleAr: 'دليل الطبخ السريع للطلاب',
  course: 'Modern Programming Language (601316)',

  tagline:
    'Cheap, fast recipes for students, ready in 30 minutes or less with tools you already have.',

  problem:
    'Many students live away from home for the first time, juggle lectures with part-time work, ' +
    'and cook on a tight budget. Most recipe websites assume an oven, a blender and a full spice ' +
    'cupboard, and their recipes take an hour or more. So students fall back on fast food and ' +
    'instant noodles, which cost more and are less healthy.',

  solution:
    'Quick Cook is an interactive guide to budget recipes that take 30 minutes or less and need ' +
    'only basic tools: a pan, a pot, a kettle or a microwave. Every recipe shows its time, an ' +
    'estimated cost per serving and exactly which tools you need before you start.',

  description:
    'Quick Cook is a web application built with Node.js, Express and EJS, with MongoDB added in ' +
    'Phase 2. Phase 1 delivers the public pages: a landing page, project information, a features ' +
    'page whose recipe list is generated from data, a detail page for each recipe, a contact form, ' +
    'a custom 404 page and a shared header/footer layout.',

  techStack: [
    'Node.js',
    'Express',
    'EJS templates',
    'Bootstrap 5',
    'MongoDB + Mongoose (Phase 2)',
  ],

  // TODO: replace with your real team members
  team: [
    { name: 'Team Member 1', studentId: '000000000', role: 'Team leader, Express routes' },
    { name: 'Team Member 2', studentId: '000000000', role: 'EJS views and partials' },
    { name: 'Team Member 3', studentId: '000000000', role: 'Bootstrap styling' },
    { name: 'Team Member 4', studentId: '000000000', role: 'Recipe content and testing' },
  ],

  contact: {
    email: 'quickcook.team@example.com',
    location: 'Faculty of Information Technology',
    hours: 'Sunday to Thursday, 10:00 to 14:00',
  },

  // Navbar links (looped in views/partials/header.ejs)
  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Features', href: '/features' },
    { label: 'Contact', href: '/contact' },
    { label: 'Layout Demo', href: '/layout-demo' },
  ],

  // Phase 1 page list (shown on the Layout Demo page)
  pages: [
    { num: 1, name: 'Home', route: 'GET /', view: 'index.ejs', href: '/' },
    { num: 2, name: 'About', route: 'GET /about', view: 'about.ejs', href: '/about' },
    { num: 3, name: 'Features / Info', route: 'GET /features', view: 'features.ejs', href: '/features' },
    { num: 4, name: 'Recipe Detail', route: 'GET /recipes/:id', view: 'recipe.ejs', href: '/recipes/1' },
    { num: 5, name: 'Contact (static)', route: 'GET /contact', view: 'contact.ejs', href: '/contact' },
    { num: 6, name: '404 / Error', route: 'app.use() catch-all', view: '404.ejs', href: '/this-page-does-not-exist' },
    { num: 7, name: 'Base Layout Demo', route: 'GET /layout-demo', view: 'layout-demo.ejs', href: '/layout-demo' },
  ],
};
