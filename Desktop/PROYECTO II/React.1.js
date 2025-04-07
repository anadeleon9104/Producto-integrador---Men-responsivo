import React, { useState, useEffect } from "react";

const estados = ["Backlog", "En proceso", "Terminado"];

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!newTask.trim()) return;
    const id = Date.now();
    setTasks([...tasks, { id, title: newTask.trim(), status: "Backlog" }]);
    setNewTask("");
  };

  const cambiarEstado = (id, direccion) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        const index = estados.indexOf(task.status);
        const nuevoEstado = estados[index + direccion];
        return nuevoEstado ? { task, status: nuevoEstado } : task;
      }
      return task;
    }));
  };

  const eliminarTarea = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">📋 Tablero Scrum - Proyecto React</h1>
      <div className="mb-4 max-w-xl mx-auto flex gap-2">
        <input
          className="flex-1 p-2 rounded border border-gray-300"
          placeholder="Nueva tarea"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={addTask} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Añadir
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {estados.map((estado) => (
          <div key={estado} className="bg-white p-4 rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-3 border-b pb-2">{estado}</h2>
            {tasks.filter(t => t.status === estado).map(task => (
              <div key={task.id} className="bg-blue-100 p-3 rounded mb-3 flex justify-between items-center">
                <span>{task.title}</span>
                <div className="flex gap-1">
                  <button
                    onClick={() => cambiarEstado(task.id, -1)}
                    className="text-sm bg-gray-300 px-2 py-1 rounded hover:bg-gray-400"
                  >◀</button>
                  <button
                    onClick={() => cambiarEstado(task.id, 1)}
                    className="text-sm bg-gray-300 px-2 py-1 rounded hover:bg-gray-400"
                  >▶</button>
                  <button
                    onClick={() => eliminarTarea(task.id)}
                    className="text-sm bg-red-400 text-white px-2 py-1 rounded hover:bg-red-500"
                  >✖</button>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
