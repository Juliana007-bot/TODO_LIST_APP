import { useState } from "react";
import TodoItem from "./Todoitem";

export default function App() {
  const [tareas, setTareas] = useState([]);
  const [input, setInput] = useState("");

  const agregarTarea = () => {
    if (input.trim()) {
      setTareas([...tareas, { id: Date.now(), text: input, completed: false }]);
    }
    setInput("");
  };

  const toggleComplete = (id) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, completed: !tarea.completed } : tarea
      )
    );
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  };

  // 🔵 Nueva función para editar tarea
  const editarTarea = (id, nuevoTexto) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, text: nuevoTexto } : tarea
      )
    );
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4 text-center">Todo list</h1>
      <div className="flex gap-2 mb-4">
        <input
          value={input}
          type="text"
          placeholder="Agregar nueva tarea"
          className="flex-1 p border border-gray-300 rounded"
          onChange={(e) => {
            setInput(e.target.value);
          }}
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={agregarTarea}
        >
          Agregar
        </button>
      </div>
      <div className="space-y-3">
        {tareas.map((tarea) => (
          <TodoItem
            key={tarea.id}
            tarea={tarea}
            toggleComplete={() => toggleComplete(tarea.id)}
            eliminarTarea={() => eliminarTarea(tarea.id)}
            editarTarea={editarTarea} // 👈 pasamos función
          />
        ))}
      </div>
    </div>
  );
}
