import React, { useState } from "react";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;
const RegistrarMascota = ({ token }) => {
  const [form, setForm] = useState({
    nombre: "",
    raza: "",
    edad: "",
    color: "",
    peso: "",
  });
  const [mensaje, setMensaje] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje("");

    try {
      const res = await axios.post(`${API_URL}/mascotas`, form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMensaje(res.data.message || "Mascota registrada con éxito 🐶");
      setForm({ nombre: "", raza: "", edad: "", color: "", peso: "" });
    } catch (error) {
      console.error(error);
      setMensaje(
        error.response?.data?.message || "⚠️ Error al registrar mascota"
      );
    }
  };

  return (
    <div>
      <h2>Registrar Mascota</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="nombre"
          placeholder="Nombre"
          value={form.nombre}
          onChange={handleChange}
          required
        />
        <input
          name="raza"
          placeholder="Raza"
          value={form.raza}
          onChange={handleChange}
          required
        />
        <input
          name="edad"
          placeholder="Edad"
          value={form.edad}
          onChange={handleChange}
          required
        />
        <input
          name="color"
          placeholder="Color"
          value={form.color}
          onChange={handleChange}
          required
        />
        <input
          name="peso"
          placeholder="Peso"
          value={form.peso}
          onChange={handleChange}
          required
        />
        <button type="submit">Registrar</button>
      </form>

      {mensaje && <p>{mensaje}</p>}
    </div>
  );
};

export default RegistrarMascota;