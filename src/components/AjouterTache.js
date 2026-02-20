import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { ajouterTache } from "../redux/tachesSlice";

export default function AjouterTache() {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) return;

    dispatch(
      ajouterTache({
        id: Date.now(),
        description,
        isDone: false,
      })
    );

    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Nouvelle tâche..."
        className="flex-1 p-3 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-300 transition shadow-sm"
      />
      <button
        type="submit"
        className="bg-purple-500 hover:bg-purple-600 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition transform hover:scale-105"
      >
        Ajouter
      </button>
    </form>
  );
}