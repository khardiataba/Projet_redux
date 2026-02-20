import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTache, modifierTache } from "../redux/tachesSlice";

export default function Tache({ tache }) {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [newDescription, setNewDescription] = useState(tache.description);

  const handleToggle = () => dispatch(toggleTache(tache.id));
  const handleEdit = () => {
    if (editMode && newDescription.trim()) {
      dispatch(modifierTache({ id: tache.id, description: newDescription }));
    }
    setEditMode(!editMode);
  };

  return (
    <div className="flex items-center justify-between p-3 mb-2 bg-purple-50 rounded-xl shadow-sm hover:shadow-md transition">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={tache.isDone}
          onChange={handleToggle}
          className="w-5 h-5 accent-purple-500"
        />
        {editMode ? (
          <input
            type="text"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            className="border-b border-purple-300 focus:outline-none focus:ring-1 focus:ring-purple-300 bg-transparent"
          />
        ) : (
          <span
            className={`${
              tache.isDone ? "line-through text-gray-400" : "text-gray-700"
            } font-medium`}
          >
            {tache.description}
          </span>
        )}
      </div>
      <button
        onClick={handleEdit}
        className="text-purple-600 font-semibold hover:text-purple-800 transition"
      >
        {editMode ? "Enregistrer" : "Modifier"}
      </button>
    </div>
  );
}