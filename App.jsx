import React, { useState } from "react";
import RegistrarDueno from "./src/components/RegistrarDueno.jsx";
import LoginDueno from "./src/components/LoginDueno.jsx";
import RegistrarMascota from "./src/components/RegistrarMascota.jsx";
import ListaMascotas from "./src/components/ListaMascotas.jsx";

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