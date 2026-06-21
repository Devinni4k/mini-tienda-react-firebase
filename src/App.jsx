import { useState } from "react";
import Login from "./pages/Login";
import Productos from "./pages/Productos";
import MisOrdenes from "./pages/MisOrdenes";

function App() {

  // Estado que verifica si el usuario ya inició sesión
  // Si existe userId en localStorage, entra directo
  const [isLogged, setIsLogged] = useState(
    localStorage.getItem("userId") !== null
  );

  // Controla qué pantalla se está mostrando
  // "productos" = tienda
  // "ordenes" = historial de compras
  const [view, setView] = useState("productos");

  // Se ejecuta cuando el login fue exitoso
  const handleLoginSuccess = () => {
    setIsLogged(true);        // activa sesión
    setView("productos");     // manda directo a tienda
  };

  // Función opcional para cerrar sesión (mejor para entrega)
  const logout = () => {
    localStorage.removeItem("userId"); // elimina sesión guardada
    setIsLogged(false);                // vuelve a login
  };

  return (
    <div>

      {/* ================= LOGIN ================= */}
      {!isLogged && (
        <Login onLoginSuccess={handleLoginSuccess} />
      )}

      {/* ============== APP LOGUEADA ============== */}
      {isLogged && (
        <div>

          {/*HEADER SIMPLE DE NAVEGACIÓN */}
          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            margin: "20px"
          }}>

            {/* Botón ir a productos */}
            <button
              onClick={() => setView("productos")}
              style={{
                background: view === "productos" ? "black" : "white",
                color: view === "productos" ? "white" : "black",
                border: "1px solid black",
                padding: "10px",
                cursor: "pointer"
              }}
            >
              Productos
            </button>

            {/* Botón ir a órdenes */}
            <button
              onClick={() => setView("ordenes")}
              style={{
                background: view === "ordenes" ? "black" : "white",
                color: view === "ordenes" ? "white" : "black",
                border: "1px solid black",
                padding: "10px",
                cursor: "pointer"
              }}
            >
              Mis órdenes
            </button>

            {/* Botón cerrar sesión */}
            <button
              onClick={logout}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "10px",
                cursor: "pointer"
              }}
            >
              Logout
            </button>

          </div>

          {/* ================= VISTAS ================= */}

          {/* Vista de productos */}
          {view === "productos" && <Productos />}

          {/* Vista de órdenes */}
          {view === "ordenes" && <MisOrdenes />}

        </div>
      )}

    </div>
  );
}

export default App;