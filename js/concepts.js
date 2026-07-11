// concepts.js — Concepts Lab.
// Each concept is a small runnable example. We build a card for each one with a
// "Run" button; clicking it runs the example and prints the result on the page
// (and logs the same thing to the console).

export function initConcepts() {
  const area = document.getElementById("conceptsArea");

  // Each concept has a title, a short description, and a run() function that
  // returns a string to display as its output.
  const concepts = [
    {
      title: "let, const and var",
      description:
        "let and const are block-scoped; var is function-scoped. const can't be reassigned.",
      run() {
        const fixed = "I cannot be reassigned";
        let changeable = "start";
        changeable = "changed";
        // Trying `fixed = ...` here would throw a TypeError.
        return `const fixed = "${fixed}"\nlet changeable = "${changeable}"`;
      },
    },
    {
      title: "Function scope vs block scope",
      description:
        "A variable declared with let inside an if-block does not leak outside it.",
      run() {
        let outputLines = [];
        if (true) {
          let insideBlock = "only visible inside the block";
          outputLines.push(`Inside block: ${insideBlock}`);
        }
        // `insideBlock` does not exist here, so we can't read it.
        outputLines.push("Outside block: insideBlock is not accessible");
        return outputLines.join("\n");
      },
    },
    {
      title: "Hoisting",
      description:
        "Function declarations are hoisted, so you can call them before they appear in the code.",
      run() {
        // greet() is called before it's defined — this works because of hoisting.
        return greet("world");

        function greet(name) {
          return `Hello, ${name}! (this function was called before it was defined)`;
        }
      },
    },
    {
      title: "Closure (private counter)",
      description:
        "A closure lets an inner function remember variables from the outer function even after it returns.",
      run() {
        function createCounter() {
          let count = 0; // stays private inside the closure
          return function () {
            count++;
            return count;
          };
        }
        const next = createCounter();
        return `Calling the counter three times: ${next()}, ${next()}, ${next()}`;
      },
    },
    {
      title: "Arrays and array methods",
      description: "map, filter and reduce transform arrays without changing the original.",
      run() {
        const numbers = [1, 2, 3, 4, 5, 6];
        const doubled = numbers.map((n) => n * 2);
        const evens = numbers.filter((n) => n % 2 === 0);
        const total = numbers.reduce((sum, n) => sum + n, 0);
        return `original: [${numbers}]\nmap x2:   [${doubled}]\nfilter evens: [${evens}]\nreduce sum:   ${total}`;
      },
    },
    {
      title: "Objects",
      description: "Objects group related data and behaviour using key–value pairs.",
      run() {
        const book = {
          title: "Learning JavaScript",
          pages: 320,
          summary() {
            return `${this.title} has ${this.pages} pages.`;
          },
        };
        return `${book.summary()}\nAccessing a property: book.title = "${book.title}"`;
      },
    },
    {
      title: "Callbacks",
      description: "A callback is a function passed into another function to run later.",
      run() {
        function processNumber(value, callback) {
          return callback(value);
        }
        const squared = processNumber(5, (n) => n * n);
        return `processNumber(5, square) → ${squared}`;
      },
    },
    {
      title: "A basic Promise",
      description:
        "A Promise represents a value that arrives later. This one resolves after a short delay.",
      async run() {
        const wait = (ms) =>
          new Promise((resolve) => setTimeout(() => resolve("Promise resolved!"), ms));
        const result = await wait(400);
        return `${result} (after waiting 400ms)`;
      },
    },
    {
      title: "async / await",
      description:
        "async/await is a cleaner way to work with Promises that reads like normal step-by-step code.",
      async run() {
        function fetchUsername(id) {
          return new Promise((resolve) =>
            setTimeout(() => resolve(`user_${id}`), 300)
          );
        }
        const name = await fetchUsername(42);
        return `Awaited result: ${name}`;
      },
    },
  ];

  // Build a card for each concept
  concepts.forEach((concept) => {
    const card = document.createElement("div");
    card.className = "concept";

    const heading = document.createElement("h3");
    heading.textContent = concept.title;

    const desc = document.createElement("p");
    desc.textContent = concept.description;

    const runBtn = document.createElement("button");
    runBtn.className = "btn btn-primary";
    runBtn.textContent = "Run example";

    const output = document.createElement("pre");
    output.className = "concept-output";
    output.hidden = true;

    runBtn.addEventListener("click", async () => {
      output.hidden = false;
      output.textContent = "Running…";
      // run() may be sync or async; await handles both cases.
      const result = await concept.run();
      output.textContent = result;
      console.log(`[${concept.title}]`, result);
    });

    card.append(heading, desc, runBtn, output);
    area.appendChild(card);
  });
}
