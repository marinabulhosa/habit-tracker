import { today } from "../services/date.js";

export function updateProgress(store) {
  const date = today();

  const total = store.habits.length;
  const done = store.habits.filter(
    h => h.history[date] === true
  ).length;

  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  const bar = document.getElementById("progressBar");
  const text = document.getElementById("progressText");

  bar.style.width = percent + "%";
  text.textContent = `${percent}% concluído`;

  // feedback visual
  bar.style.background =
    percent < 30 ? "#e74c3c" :
    percent < 70 ? "#f1c40f" :
    "#2ecc71";
}
