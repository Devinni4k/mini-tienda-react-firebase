import { useEffect, useState } from "react";
import { db } from "../services/firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

export default function MisOrdenes() {

  // Estado donde guardamos todas las órdenes del usuario
  const [ordenes, setOrdenes] = useState([]);

  // Se ejecuta una sola vez cuando carga la pantalla
  useEffect(() => {
    obtenerOrdenes();
  }, []);

  // Obtener órdenes desde Firestore
  const obtenerOrdenes = async () => {
    try {

      // obtenemos el usuario logueado desde localStorage
      const userId = localStorage.getItem("userId");

      // pedimos TODAS las órdenes de Firestore
      const querySnapshot = await getDocs(collection(db, "ordenes"));

      // convertimos los datos a array usable
      const items = querySnapshot.docs
        .map((doc) => ({
          id: doc.id,
          ...doc.data()
        }))
        // filtramos SOLO las órdenes del usuario actual
        .filter((orden) => orden.userId === userId);

      // guardamos en estado
      setOrdenes(items);

    } catch (error) {
      console.error("Error cargando órdenes:", error);
    }
  };

  //Eliminar una orden de Firestore
  const eliminarOrden = async (id) => {
    try {

      // 🔥 borramos el documento por su ID
      await deleteDoc(doc(db, "ordenes", id));

      console.log("Orden eliminada:", id);

      // actualizamos la lista sin recargar
      setOrdenes((prev) => prev.filter((o) => o.id !== id));

    } catch (error) {
      console.error("Error eliminando orden:", error);
    }
  };

  return (
    <div style={styles.container}>

      <h1 style={styles.title}> Mis Órdenes</h1>

      {/* Recorremos todas las órdenes */}
      {ordenes.map((orden) => {

        // convertir string JSON → array de productos
        let productos = [];

        try {
          productos = JSON.parse(orden.productos);
        } catch (error) {
          console.error("Error al parsear productos:", error);
          productos = [];
        }

        // calcular total de la orden
        const total = productos.reduce(
          (acc, p) => acc + p.precio * p.cantidad,
          0
        );

        return (
          <div key={orden.id} style={styles.card}>

            {/* ID corto de la orden */}
            <h3>Orden #{orden.id.slice(0, 6)}</h3>

            {/* Lista de productos */}
            {productos.map((p, i) => (
              <div key={i} style={styles.line}>
                <span>{p.nombre} x{p.cantidad}</span>
                <span>${p.precio * p.cantidad}</span>
              </div>
            ))}

            {/* total */}
            <h4>Total: ${total}</h4>

            {/* botón eliminar */}
            <button
              style={styles.deleteBtn}
              onClick={() => eliminarOrden(orden.id)}
            >
              Eliminar orden
            </button>

          </div>
        );
      })}

    </div>
  );
}

/* ESTILOS */
const styles = {
  container: {
    padding: "40px",
    fontFamily: "Arial",
    background: "#f5f6fa",
    minHeight: "100vh"
  },

  title: {
    textAlign: "center",
    marginBottom: "20px"
  },

  card: {
    background: "white",
    padding: "20px",
    marginBottom: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
  },

  line: {
    display: "flex",
    justifyContent: "space-between",
    padding: "5px 0",
    borderBottom: "1px dashed #ddd"
  },

  deleteBtn: {
    marginTop: "10px",
    padding: "8px 12px",
    background: "black",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};