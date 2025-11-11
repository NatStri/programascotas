import React, { useState } from "react";
import RegistrarDueno from "./components/RegistrarDueno.jsx";
import LoginDueno from "./components/LoginDueno.jsx";
import RegistrarMascota from "./components/RegistrarMascota.jsx";
import ListaMascotas from "./components/ListaMascotas.jsx";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  return (
    <div style={{ padding: 20 }}>
      <h1>🐾 Sistema de Gestión de Mascotas</h1>
      {!token ? (
        <>
          <RegistrarDueno />
          <hr />
          <LoginDueno setToken={setToken} />
        </>
      ) : (
        <>
          <RegistrarMascota token={token} />
          <hr />
          <ListaMascotas token={token} />
        </>
      )}
    </div>
  );
}

export default App;