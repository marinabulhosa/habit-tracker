export function today() {
    return new Date().toISOString().split("T")[0];
}

export function checkDailyReset(store) {
    const todayDate = today();

    if(store.meta.lastOpenDate === todayDate) return;

    //novo dia
    store.habits.forEach( habit => {
        habit.history[todayDate] = false;
    });
     
    store.meta.lastOpenDate = todayDate;
}