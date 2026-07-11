# Concept Notes — JavaScript Fundamentals

Short notes in my own words for the concepts used in this project. The runnable versions
live in `js/concepts.js`.

## let, const and var

- `var` is **function-scoped** and can be redeclared — it's the old way and easy to misuse.
- `let` is **block-scoped** and can be reassigned.
- `const` is **block-scoped** and **cannot be reassigned** (though objects it points to can still change inside).

Rule I follow: use `const` by default, `let` when I need to reassign, and avoid `var`.

## Scope

- **Function scope:** a variable is visible anywhere inside the function it's declared in.
- **Block scope:** a variable declared with `let`/`const` inside `{ }` (an `if`, `for`, etc.) is only visible inside those braces.

## Hoisting

Before running code, JavaScript "hoists" declarations to the top of their scope.

- **Function declarations** are fully hoisted, so I can call them before they appear.
- `let` and `const` are hoisted but **not initialised** — using them before their line throws an error (the "temporal dead zone").

## Closure

A closure is a function that "remembers" variables from the scope where it was created,
even after that outer function has finished. This is how the private counter works:

```js
function createCounter() {
  let count = 0;              // private — nothing outside can touch it directly
  return () => ++count;       // this inner function keeps access to `count`
}
const next = createCounter();
next(); // 1
next(); // 2
```

## Arrays and array methods

- `map` → returns a new array with each item transformed.
- `filter` → returns a new array with only items that pass a test.
- `reduce` → boils an array down to a single value.
- `find` → returns the first item that matches.

These don't change the original array, which makes them predictable.

## Objects

Objects store related data as key–value pairs and can hold functions (methods):

```js
const book = {
  title: "Learning JavaScript",
  summary() { return `${this.title}`; }
};
```

## Callbacks

A callback is just a function passed into another function to be called later — for example
the function you give to `addEventListener` or to `array.map`.

## Promises

A Promise represents a value that isn't ready yet. It ends up either **resolved** (success)
or **rejected** (error). You react with `.then()` / `.catch()`, or with `async/await`.

## async / await

`async/await` is syntax that makes Promise code read top-to-bottom like normal steps:

```js
async function load() {
  const data = await fetchData(); // waits here without blocking the page
  console.log(data);
}
```

`await` pauses inside the async function until the Promise settles. Wrap it in `try/catch`
to handle errors.

## Challenge for me

- Add a 6th quiz question and make sure the score still works.
- Make the to-do list also save the current filter to `localStorage`.
- Add a new card to the Concepts Lab demonstrating `Promise.all`.
