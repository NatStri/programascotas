import React, { useState } from "react";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

const RegistrarDueno = () => {
  const [nombre, setNombre] = useState("");
  const [dni, setDni] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje("");

    try {
      const res = await axios.post(`${API_URL}/duenos/registro`, { nombre, dni });
      setMensaje(res.data.message || "✅ Dueño registrado con éxito");
      setNombre("");
      setDni("");
    } catch (error) {
      console.error(error);
      setMensaje(error.response?.data?.message || "⚠️ Error al registrar dueño");
    }
  };

  return (
    <div>
      <h2>Registrar Propietario</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <input
          placeholder="DNI"
          value={dni}
          onChange={(e) => setDni(e.target.value)}
          required
        />
        <button type="submit">Registrar</button>
      </form>
      {mensaje && <p>{mensaje}</p>}
    </div>
  );
};

export default RegistrarDueno;