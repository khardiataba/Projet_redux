// src/redux/tachesSlice.js

import { createSlice } from "@reduxjs/toolkit";

// État initial : tableau vide de tâches
const initialState = [
  // Exemple de tâche (optionnel)
  // { id: 1, description: "Apprendre Redux Toolkit", isDone: false }
];

// Création du slice Redux
const tachesSlice = createSlice({
  name: "taches",       // Nom du slice
  initialState,         // État initial
  reducers: {           // Actions pour modifier l'état
    // Action pour ajouter une nouvelle tâche
    ajouterTache: (state, action) => {
      // action.payload contient l'objet tâche {id, description, isDone}
      state.push(action.payload);
    },
    // Action pour basculer le statut d'une tâche (terminée / non terminée)
    toggleTache: (state, action) => {
      const tache = state.find((t) => t.id === action.payload); // chercher la tâche par ID
      if (tache) tache.isDone = !tache.isDone; // inverser le statut
    },
    // Action pour modifier la description d'une tâche
    modifierTache: (state, action) => {
      const { id, description } = action.payload;
      const tache = state.find((t) => t.id === id);
      if (tache) tache.description = description; // modifier la description
    },
  },
});

// Exporter les actions pour les utiliser dans les composants
export const { ajouterTache, toggleTache, modifierTache } = tachesSlice.actions;

// Exporter le reducer pour le store
export default tachesSlice.reducer;