import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

const ListaMascotas = ({ token }) => {
  const [mascotas, setMascotas] = useState([]);
  const [mensaje, setMensaje] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      setMensaje("⚠️ Debes iniciar sesión para ver las mascotas.");
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const res = await axios.get(`${API_URL}/mascotas`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMascotas(res.data);
        setMensaje("");
      } catch (error) {
        console.error(error);
        setMensaje(error.response?.data?.error || "Error al cargar las mascotas");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  if (loading) return <p>Cargando mascotas...</p>;

  return (
    <div>
      <h2>Listado de Mascotas</h2>
      {mensaje && <p>{mensaje}</p>}
      {mascotas.length > 0 ? (
        <table border="1">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Raza</th>
              <th>Edad</th>
              <th>Color</th>
              <th>Peso</th>
            </tr>
          </thead>
          <tbody>
            {mascotas.map((m) => (
              <tr key={m.id}>
                <td>{m.nombre}</td>
                <td>{m.raza}</td>
                <td>{m.edad}</td>
                <td>{m.color}</td>
                <td>{m.peso}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        !mensaje && <p>No hay mascotas registradas.</p>
      )}
    </div>
  );
};

export default ListaMascotas;