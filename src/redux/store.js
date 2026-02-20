// src/redux/store.js

import { configureStore } from "@reduxjs/toolkit"; // Redux Toolkit
import tachesReducer from "./tachesSlice";         // Import du reducer des tâches

// Création du store Redux avec configureStore
const store = configureStore({
  reducer: {
    taches: tachesReducer, // on lie le slice "taches" au store
  },
});

export default store;