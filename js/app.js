import { store } from "./state/store";
import { loadState, saveState } from "./services/storage.js";
import { checkDailyReset } from "./services/date.js";
import { renderApp } from "./ui/render.js";
import { applyTheme } from "./ui/theme.js";

document.addEventListener("DOMContentLoaded", () => {
    loadState(store);

    checkDailyReset(store);

    applyTheme(store.settings.theme);

    renderApp(store);

    saveState(store);
});
