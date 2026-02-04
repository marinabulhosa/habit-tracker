import { today } from "../services/date.js";
import { toggleHabit } from "../features/habits.js";
import { updateProgress } from "./progress.js";
import { saveState } from "../services/storage.js";

export function renderApp(store) {
  renderHabits(store);
  renderStreak(store);
  updateProgress(store);
}

function renderHabits(store) {
  const container = document.getElementById("habitsSection");
  container.innerHTML = "";

  const date = today();

  store.habits.forEach(habit => {
    const checked = habit.history[date] === true;

    const item = document.createElement("div");
    item.className = "habit-item";
    item.innerHTML = `
      <label class="${checked ? "checked" : ""}">
        <input type="checkbox" ${checked ? "checked" : ""}>
        ${habit.name}
      </label>
    `;

    item.querySelector("input").addEventListener("change", () => {
      toggleHabit(store, habit.id);
      saveState(store);
      renderApp(store);
    });

    container.appendChild(item);
  });
}

function renderStreak(store) {
  const el = document.getElementById("streakDisplay");
  el.textContent = `🔥 Streak: ${store.streak.current} dia(s)`;
}
