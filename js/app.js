// app.js — the entry point.
// It sets up the tab navigation and starts each demo by calling its init function.
// Each demo lives in its own module so the code stays organised.

import { initCounter } from "./counter.js";
import { initTodo } from "./todo.js";
import { initQuiz } from "./quiz.js";
import { initConcepts } from "./concepts.js";

// ---------- Tab navigation ----------
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".demo");

function showTab(name) {
  tabs.forEach((tab) => {
    const isActive = tab.dataset.tab === name;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  panels.forEach((panel) => {
    const isActive = panel.id === name;
    panel.classList.toggle("is-active", isActive);
    panel.hidden = !isActive; // hidden panels are removed from the layout
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => showTab(tab.dataset.tab));
});

// ---------- Start every demo ----------
// Each init function wires up the events for its own section.
initCounter();
initTodo();
initQuiz();
initConcepts();
