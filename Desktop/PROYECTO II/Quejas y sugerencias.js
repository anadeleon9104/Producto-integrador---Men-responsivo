import React, { useState } from "react";
import toast from "react-hot-toast";

const Feedback = () => {
  const [form, setForm] = useState({ tipo: "", mensaje: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Pendiente revisar una API para enlazar los datos de las respuestas
    toast.success("Tu mensaje ha sido enviado");
    setForm({ tipo: "", mensaje: "" });
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Quejas y Sugerencias</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <select
          name="tipo"
          value={form.tipo}
          onChange={handleChange}
          className="w-full border rounded p-2"
          required
        >
          <option value="">Selecciona tipo</option>
          <option value="queja">Queja</option>
          <option value="sugerencia">Sugerencia</option>
        </select>
        <textarea
          name="mensaje"
          value={form.mensaje}
          onChange={handleChange}
          className="w-full border rounded p-2"
          rows={5}
          placeholder="Escribe tu mensaje aquí."
          required
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Enviar
        </button>
      </form>
    </div>
  );
};

export default Feedback;
