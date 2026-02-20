import React from "react";
import AjouterTache from "./components/AjouterTache";
import ListeTaches from "./components/ListeTaches";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-start justify-center py-10">
      <div className="w-full max-w-xl p-8 bg-white rounded-2xl shadow-lg">
        {/* Titre */}
        <h1 className="text-3xl font-extrabold mb-8 text-center text-purple-700">
          Checkpoint Redux - Liste de Tâches
        </h1>

        {/* Formulaire d'ajout */}
        <AjouterTache />

        {/* Liste des tâches */}
        <ListeTaches />
      </div>
    </div>
  );
}

export default App;