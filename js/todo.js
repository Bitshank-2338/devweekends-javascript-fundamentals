// todo.js — To-Do List demo.
// Practises: arrays of objects, array methods (map/filter), rendering a list,
// event delegation, localStorage for persistence, and input validation.

export function initTodo() {
  const STORAGE_KEY = "devweekends-todos";

  // Each task looks like: { id: number, text: string, done: boolean }
  let tasks = loadTasks();
  let filter = "all"; // "all" | "active" | "completed"

  const form = document.getElementById("todoForm");
  const input = document.getElementById("todoInput");
  const listEl = document.getElementById("todoList");
  const statusEl = document.getElementById("todoStatus");
  const emptyEl = document.getElementById("todoEmpty");
  const filterButtons = document.querySelectorAll("#todo .chip");

  function loadTasks() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      // If storage is unavailable or corrupted, just start empty
      return [];
    }
  }

  function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  // Return only the tasks that match the current filter
  function visibleTasks() {
    if (filter === "active") return tasks.filter((t) => !t.done);
    if (filter === "completed") return tasks.filter((t) => t.done);
    return tasks;
  }

  function render() {
    const shown = visibleTasks();
    listEl.innerHTML = "";

    shown.forEach((task) => {
      const li = document.createElement("li");
      li.className = "todo-item" + (task.done ? " done" : "");
      li.dataset.id = task.id;

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.done;
      checkbox.setAttribute("aria-label", `Mark "${task.text}" complete`);

      const span = document.createElement("span");
      span.className = "todo-text";
      span.textContent = task.text;

      const del = document.createElement("button");
      del.className = "todo-delete";
      del.textContent = "×";
      del.setAttribute("aria-label", `Delete "${task.text}"`);

      li.append(checkbox, span, del);
      listEl.appendChild(li);
    });

    // Show the empty message only when nothing is visible
    emptyEl.hidden = shown.length > 0;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();

    // Reject empty input
    if (text === "") {
      statusEl.textContent = "Please type a task before adding it.";
      statusEl.className = "status error";
      return;
    }

    tasks.push({ id: Date.now(), text, done: false });
    saveTasks();
    render();

    input.value = "";
    input.focus();
    statusEl.textContent = "Task added.";
    statusEl.className = "status success";
  });

  // Event delegation: one listener on the list handles all items
  listEl.addEventListener("click", (event) => {
    const li = event.target.closest(".todo-item");
    if (!li) return;
    const id = Number(li.dataset.id);

    if (event.target.matches(".todo-delete")) {
      tasks = tasks.filter((t) => t.id !== id);
      saveTasks();
      render();
    } else if (event.target.matches('input[type="checkbox"]')) {
      const task = tasks.find((t) => t.id === id);
      if (task) task.done = event.target.checked;
      saveTasks();
      render();
    }
  });

  // Filter buttons
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      render();
    });
  });

  render();
}
