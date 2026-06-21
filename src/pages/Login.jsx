import { useState } from "react";
import { db } from "../services/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

export default function Login({ onLoginSuccess }) {
  // 📌 Estado del email
  const [email, setEmail] = useState("");

  // 🚀 Función de login
  const handleLogin = async () => {
    if (!email) {
      alert("Por favor escribe un correo");
      return;
    }

    try {
      console.log("🔐 Iniciando login...");

      // 📦 Referencia al usuario usando email como ID
      const userRef = doc(db, "usuarios", email);

      // 🔍 Buscar si existe el usuario
      const userSnap = await getDoc(userRef);

      let userId = email;

      if (!userSnap.exists()) {
        // 🆕 Si no existe → lo creamos
        console.log("🆕 Usuario no existe, creando...");

        await setDoc(userRef, {
          email: email
        });

        console.log("✔ Usuario creado");
      } else {
        // 👤 Si existe → lo usamos
        console.log("👤 Usuario encontrado");
      }

      // 💾 Guardar usuario en localStorage
      localStorage.setItem("userId", userId);

      // ✔ Aviso visual
      alert("Login exitoso ✔");

      // 🚀 NOTIFICAR A APP.JSX QUE EL LOGIN FUNCIONÓ
      if (onLoginSuccess) {
        onLoginSuccess();
      }

    } catch (error) {
      console.error("❌ Error en login:", error);
      alert("Error en login");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>Mini Tienda de Ropa</h1>

        {/* 📩 Input email */}
        <input
          type="email"
          placeholder="correo@ejemplo.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        {/* 🔘 Botón login */}
        <button onClick={handleLogin} style={styles.button}>
          Entrar
        </button>
      </div>
    </div>
  );
}

// 🎨 Estilos simples tipo app moderna
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f3f6fb",
    fontFamily: "Arial",
  },
  card: {
    background: "white",
    padding: "40px",
    borderRadius: "12px",
    width: "320px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "6px",
  },
  button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#0078d4",
    color: "white",
    border: "none",
    cursor: "pointer",
    borderRadius: "6px",
  },
};