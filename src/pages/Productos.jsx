import { useEffect, useState } from "react";
import { db } from "../services/firebase";
import { collection, getDocs, addDoc } from "firebase/firestore";

export default function Productos() {

  // Lista de productos traídos desde Firestore
  const [productos, setProductos] = useState([]);

  // Carrito de compras
  const [carrito, setCarrito] = useState([]);

  // Total general del carrito
  const total = carrito.reduce((acc, item) => {
    return acc + item.precio * item.cantidad;
  }, 0);

  // Cargar productos al montar el componente
  useEffect(() => {
    obtenerProductos();
  }, []);

  // Obtener productos desde Firestore
  const obtenerProductos = async () => {
    try {
      console.log("📡 Cargando productos...");

      const querySnapshot = await getDocs(collection(db, "productos"));

      const items = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      console.log("✔ Productos cargados:", items);

      setProductos(items);

    } catch (error) {
      console.error("❌ Error cargando productos:", error);
    }
  };

  // Agregar producto al carrito
  const agregarAlCarrito = (producto) => {

    console.log("Agregando:", producto.nombre);

    // verificar si ya existe en carrito
    const existe = carrito.find(item => item.id === producto.id);

    if (existe) {

      // si existe, aumentamos cantidad
      const nuevoCarrito = carrito.map(item =>
        item.id === producto.id
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      );

      setCarrito(nuevoCarrito);

    } else {

      // si no existe, lo agregamos con cantidad 1
      setCarrito([
        ...carrito,
        { ...producto, cantidad: 1 }
      ]);
    }
  };

  //Limpiar carrito
  const limpiarCarrito = () => {
    setCarrito([]);
    console.log("🧹 Carrito limpiado");
  };

  // Enviar orden a Firestore
  const ingresarOrden = async () => {

    try {
      console.log("Enviando orden...");

      const userId = localStorage.getItem("userId");

      if (carrito.length === 0) {
        alert("El carrito está vacío");
        return;
      }

      const productosString = JSON.stringify(carrito);

      await addDoc(collection(db, "ordenes"), {
        userId: userId,
        productos: productosString
      });

      alert("Orden enviada ✔");

      // 🧹 limpiar carrito después de enviar orden
      setCarrito([]);

    } catch (error) {
      console.error(" Error al guardar orden:", error);
    }
  };

  <button
    onClick={limpiarCarrito}
    style={{
      marginTop: "10px",
      padding: "10px",
      width: "100%",
      background: "white",
      color: "black",
      border: "1px solid black",
      borderRadius: "8px",
      cursor: "pointer"
    }}
  >
    Limpiar carrito
  </button>

  return (
    <div style={styles.container}>

      {/* Título */}
      <h1 style={styles.title}>Mini Tienda de Ropa</h1>

      {/* ================= PRODUCTOS ================= */}
      <div style={styles.grid}>

        {productos.map((producto) => (
          <div key={producto.id} style={styles.card}>

            {/* Imagen del producto */}
            <img
              src={producto.imagen}
              alt={producto.nombre}
              style={styles.image}
            />

            {/* Nombre */}
            <h3>{producto.nombre}</h3>

            {/* Precio */}
            <p>${producto.precio}</p>

            {/* Botón carrito */}
            <button
              style={styles.button}
              onClick={() => agregarAlCarrito(producto)}
            >
              Agregar al carrito
            </button>

          </div>
        ))}

      </div>

      {/* ================= TICKET ================= */}
      <div style={styles.ticket}>

        <h2>Ticket de compra</h2>

        {/* Items del carrito */}
        {carrito.map((item, index) => (
          <div key={index} style={styles.line}>
            <span>
              {item.nombre} x{item.cantidad}
            </span>
            <span>
              ${item.precio * item.cantidad}
            </span>
          </div>
        ))}

        <hr />

        {/* Total */}
        <div style={styles.total}>
          <p>Subtotal: ${total}</p>
          <h3>Total: ${total}</h3>
        </div>

      </div>

      {/* Botón finalizar compra */}
      <button
        onClick={ingresarOrden}
        style={{
          marginTop: "20px",
          padding: "12px",
          width: "100%",
          background: "black",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold"
        }}
      >
        Ingresar orden
      </button>

    </div>
  );
}

// Estilos simples tipo tienda moderna
const styles = {
  container: {
    padding: "40px",
    fontFamily: "Arial",
    background: "#f5f6fa",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  title: {
    textAlign: "center",
    marginBottom: "30px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    width: "100%",
    maxWidth: "1000px"
  },
  card: {
    background: "white",
    padding: "15px",
    borderRadius: "14px",
    textAlign: "center",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    transition: "0.2s",
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px"
  },
button: {
  marginTop: "10px",
  padding: "10px",
  width: "100%",
  background: "#000000",
  color: "white",
  border: "none",
  cursor: "pointer",
  borderRadius: "8px",
  fontWeight: "bold"
},

  //ticket de compra

  ticket: {
    marginTop: "40px",
    background: "white",
    padding: "20px",
    borderRadius: "16px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
    maxWidth: "420px",
    width: "100%"
  },

  line: {
    display: "flex",
    justifyContent: "space-between",
    padding: "6px 0",
    borderBottom: "1px dashed #ddd",
    fontSize: "14px"
  },

  total: {
    textAlign: "right",
    marginTop: "10px",
    fontSize: "16px",
    fontWeight: "bold"
  },

  buttonBase: {
    background: "black",
    color: "white",
    border: "1px solid black",
    padding: "10px 14px",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.2s ease",
    fontWeight: "bold",
  },

  buttonHover: {
    transform: "scale(1.05)",
    boxShadow: "0 6px 15px rgba(0,0,0,0.2)"
  },

  buttonActive: {
    background: "white",
    color: "black"
  }


};

