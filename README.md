# JavaScript Fundamentals Dashboard

A single-page dashboard with **four vanilla-JavaScript demos**: a counter, a to-do list,
a quiz, and a "Concepts Lab" that runs small examples of core JavaScript ideas.

Built with HTML, CSS, and JavaScript **ES modules** — no frameworks or build tools.

## Project purpose

Practise the building blocks of JavaScript: variables and scope, closures, the DOM,
event handling, arrays and objects, `localStorage`, and Promises — all inside small,
interactive demos that are easy to explain.

## Concepts practised

- DOM selection and manipulation (`getElementById`, `createElement`, `textContent`)
- Event handling and **event delegation**
- Keeping and updating state in variables
- Arrays and array methods (`map`, `filter`, `reduce`, `find`)
- Objects and methods
- Closures (a private counter)
- Scope (function vs block) and hoisting
- `localStorage` for saving data between visits
- Callbacks, Promises, and `async/await`
- Splitting code into **ES modules** with `import` / `export`

## Features

**1. Counter & Goal Tracker** — increment, decrement, reset, set a custom goal, blocks
invalid values, and shows a status message when the goal is reached.

**2. To-Do List** — add tasks, mark complete, delete, filter (all / active / completed),
saves to `localStorage`, and rejects empty input.

**3. Quiz** — five original questions, a current-question indicator, live score, answer
feedback, and a restart button.

**4. Concepts Lab** — click "Run example" on any card to execute a small snippet and see
its output on the page (and in the console).

## Folder structure

```
devweekends-javascript-fundamentals/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js        # entry point + tab navigation
│   ├── counter.js    # counter demo
│   ├── todo.js       # to-do list demo
│   ├── quiz.js       # quiz demo
│   └── concepts.js   # concepts lab
├── README.md
├── CONCEPT_NOTES.md
└── .gitignore
```

## How to run it

This project uses **ES modules**, which browsers only load over `http://` — not directly
from the `file://` system. So use a local server:

**Recommended — VS Code Live Server**
1. Open the folder in VS Code.
2. Install the *Live Server* extension.
3. Right-click `index.html` → **Open with Live Server**.

**Alternative — any static server**, for example:
```bash
# Python 3
python -m http.server 8000
# then open http://localhost:8000
```

> If you open `index.html` directly with a double-click, the browser will block the module
> imports for security reasons and the demos won't load. Live Server fixes this.

## What I learned

- How to break a project into ES modules and connect them with `import`/`export`.
- The difference between function scope and block scope, and how hoisting works.
- How closures keep data private inside a function.
- How to persist data with `localStorage` and read it back safely.
- How Promises and `async/await` let me work with things that happen later.

## Screenshots

_Add screenshots after running the dashboard:_

- `![Counter demo](screenshots/counter.png)`
- `![To-do demo](screenshots/todo.png)`
- `![Quiz demo](screenshots/quiz.png)`

## Live deployment

_Add the live URL here after deploying (GitHub Pages / Netlify / Vercel):_

- Live site: _coming soon_
