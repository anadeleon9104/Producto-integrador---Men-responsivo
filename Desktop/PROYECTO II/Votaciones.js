import React, { useState } from "react";
import toast from "react-hot-toast";

const Voting = () => {
  const [voto, setVoto] = useState("");
  const [votado, setVotado] = useState(false);

  const handleVote = () => {
    if (!voto) return toast.error("Selecciona una opción");
    // Me falta revisar como guardar los votos en una base de datos
    toast.success("Tu voto ha sido registrado");
    setVotado(true);
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Votación comunitaria</h1>
      {!votado ? (
        <div className="space-y-4">
          <p>¿Estás de acuerdo con implementar cámaras de seguridad?</p>
          <div className="flex flex-col space-y-2">
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="voto"
                value="si"
                onChange={(e) => setVoto(e.target.value)}
              />
              <span>Sí</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="voto"
                value="no"
                onChange={(e) => setVoto(e.target.value)}
              />
              <span>No</span>
            </label>
          </div>
          <button
            onClick={handleVote}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Votar
          </button>
        </div>
      ) : (
        <div className="text-green-700 font-semibold">Gracias por votar 🎉</div>
      )}
    </div>
  );
};

export default Voting;
