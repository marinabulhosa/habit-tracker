import { settings } from "node:cluster";

export const store = {
    settings : {
    theme: "light",
    jsEnabled: true,
    remindersEnebled: true
    },

    habits: [
  {
    id: crypto.randomUUID(),
    name: "Beber água",
    days: [0,1,2,3,4,5,6],
    history: {}
  },
  {
    id: crypto.randomUUID(),
    name: "Estudar programação",
    days: [1,2,3,4,5],
    history: {}
  }
],


    streak: {
        current: 0,
        lastCompletedDate: null
    },

    meta: {
        lastOpenDate: null
    }

};