import { today } from "../services/date.js";

export function toggleHabit(store, habitId) {
  const habit = store.habits.find(h => h.id === habitId);
  if (!habit) return;

  const date = today();
  habit.history[date] = !habit.history[date];
}

import { updateStreak } from "../features/streak.js";

item.querySelector("input").addEventListener("change", () => {
  toggleHabit(store, habit.id);
  updateStreak(store);
  saveState(store);
  renderApp(store);
});

