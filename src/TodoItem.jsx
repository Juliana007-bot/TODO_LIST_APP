import { useState } from "react";

export default function TodoItem({ tarea, toggleComplete, eliminarTarea, editarTarea }) {
  const [modoEdicion, setModoEdicion] = useState(false);
  const [nuevoTexto, setNuevoTexto] = useState(tarea.text);

  const guardarEdicion = () => {
    if (nuevoTexto.trim()) {
      editarTarea(tarea.id, nuevoTexto);
      setModoEdicion(false);
    }
  };

  return (
    <div className="flex justify-between items-center p-3 bg-white shadow-sm rounded">
      <div className="flex items-center gap-2">
        <input
          className="form-checkbox h-5 w-5 text-blue-600"
          type="checkbox"
          checked={tarea.completed}
          onChange={toggleComplete}
        />

        {modoEdicion ? (
          <input
            type="text"
            value={nuevoTexto}
            onChange={(e) => setNuevoTexto(e.target.value)}
            className="border border-gray-300 rounded px-2 py-1"
          />
        ) : (
          <span
            className={
              tarea.completed ? "line-through text-gray-400" : "text-gray-800"
            }
          >
            {tarea.text}
          </span>
        )}
      </div>

      <div className="flex gap-2">
        {modoEdicion ? (
          <button
            className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
            onClick={guardarEdicion}
          >
            Guardar
          </button>
        ) : (
          <button
            className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
            onClick={() => setModoEdicion(true)}
          >
            Editar
          </button>
        )}

        <button
          className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
          onClick={eliminarTarea}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
