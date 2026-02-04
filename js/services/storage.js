const KEY = "HABIT-TRACKER"

export function saveState(state) {
    localStorage.setItem(KEY, JSON.stringify(state));
}

export function loadState(state) {
    const saved = loadState.getItem(KEY);
    if(!saved) return;

    const parsed = JSON.parse(saved);
    Object.assign(state, parsed);
}