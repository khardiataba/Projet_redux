import React, { useState } from "react";
import { useSelector } from "react-redux";
import Tache from "./Tache";

export default function ListeTaches() {
  const taches = useSelector((state) => state.taches);
  const [filter, setFilter] = useState("all");

  const filteredTaches = taches.filter((t) => {
    if (filter === "done") return t.isDone;
    if (filter === "not_done") return !t.isDone;
    return true;
  });

  return (
    <div>
      {/* Boutons de filtre doux */}
      <div className="mb-4 flex gap-3 justify-center">
        {["all", "done", "not_done"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full font-medium transition ${
              filter === f
                ? "bg-purple-500 text-white shadow-md"
                : "bg-purple-100 text-purple-700 hover:bg-purple-200"
            }`}
          >
            {f === "all"
              ? "Toutes"
              : f === "done"
              ? "Terminées"
              : "Non terminées"}
          </button>
        ))}
      </div>

      {/* Liste des tâches */}
      <div>
        {filteredTaches.length === 0 ? (
          <p className="text-center text-gray-400">Aucune tâche</p>
        ) : (
          filteredTaches.map((tache) => <Tache key={tache.id} tache={tache} />)
        )}
      </div>
    </div>
  );
}