// counter.js — Counter & Goal Tracker demo.
// Practises: DOM selection, event handling, keeping state in a variable,
// input validation, and updating the page based on state.

export function initCounter() {
  // State: the two numbers this demo cares about
  let count = 0;
  let goal = 10;

  // Grab the elements once, up front
  const valueEl = document.getElementById("counterValue");
  const statusEl = document.getElementById("counterStatus");
  const goalInput = document.getElementById("goalInput");

  const incrementBtn = document.getElementById("incrementBtn");
  const decrementBtn = document.getElementById("decrementBtn");
  const resetBtn = document.getElementById("resetBtn");
  const setGoalBtn = document.getElementById("setGoalBtn");

  // Redraw the number and status message based on current state
  function render() {
    valueEl.textContent = count;

    const reached = count >= goal;
    valueEl.classList.toggle("reached", reached);

    if (reached) {
      statusEl.textContent = `🎉 Goal of ${goal} reached! Well done.`;
      statusEl.className = "status success";
    } else {
      const left = goal - count;
      statusEl.textContent = `Goal is ${goal}. ${left} to go.`;
      statusEl.className = "status";
    }
  }

  incrementBtn.addEventListener("click", () => {
    count++;
    render();
  });

  decrementBtn.addEventListener("click", () => {
    // Don't allow the count to go below zero
    if (count > 0) {
      count--;
      render();
    } else {
      statusEl.textContent = "The counter can't go below zero.";
      statusEl.className = "status error";
    }
  });

  resetBtn.addEventListener("click", () => {
    count = 0;
    render();
  });

  setGoalBtn.addEventListener("click", () => {
    const newGoal = Number(goalInput.value);

    // Reject invalid goals (empty, zero, negative, or not a whole number)
    if (!Number.isInteger(newGoal) || newGoal < 1) {
      statusEl.textContent = "Please enter a whole number of 1 or more for the goal.";
      statusEl.className = "status error";
      return;
    }

    goal = newGoal;
    render();
  });

  render(); // draw the starting state
}
