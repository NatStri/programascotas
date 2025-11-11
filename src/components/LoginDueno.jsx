import React, { useState } from "react";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

const LoginDueno = ({ setToken }) => {
  const [dni, setDni] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje("");

    try {
      const res = await axios.post(`${API_URL}/duenos/login`, { dni });

      setToken(res.data.token);
      localStorage.setItem("token", res.data.token);

      setMensaje("✅ Login exitoso");
      setDni("");
    } catch (error) {
      console.error(error);
      setMensaje(error.response?.data?.error || "⚠️ Error en login");
    }
  };

  return (
    <div>
      <h2>Login de Propietario</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="DNI"
          value={dni}
          onChange={(e) => setDni(e.target.value)}
          required
        />
        <button type="submit">Ingresar</button>
      </form>
      {mensaje && <p>{mensaje}</p>}
    </div>
  );
};

export default LoginDueno;