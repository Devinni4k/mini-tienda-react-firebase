# Mini Tienda en Línea - React + Firebase

## Descripción del proyecto

Este proyecto es una mini tienda en línea desarrollada con React y Firebase Firestore como base de datos.  
Permite a los usuarios iniciar sesión con su correo, visualizar productos, agregarlos a un carrito y generar órdenes que se almacenan en Firestore.

---

## Funcionalidades

### Login de usuario
- El usuario ingresa su correo electrónico.
- Si el usuario existe en Firestore, inicia sesión.
- Si no existe, se crea automáticamente en la colección `usuarios`.
- El `userId` se guarda en `localStorage`.

---

### Catálogo de productos
- Productos obtenidos desde la colección `productos` en Firestore.
- Cada producto incluye:
  - Nombre
  - Precio
  - Imagen
- Permite seleccionar cantidad y agregar al carrito.

---

### Carrito de compras
- Permite agregar múltiples productos.
- Calcula subtotal y total automáticamente.
- Permite incrementar cantidades.
- Muestra ticket de compra en tiempo real.

---

### Órdenes
- Al confirmar compra, se guarda una orden en Firestore en la colección `ordenes`.
- Los productos se guardan usando `JSON.stringify`.
- El usuario se asocia a la orden mediante `userId`.

---

### Vista de órdenes
- Muestra todas las órdenes del usuario logueado.
- Convierte los productos usando `JSON.parse`.
- Permite eliminar órdenes.

---

## Base de datos (Firestore)

Se utilizaron las siguientes colecciones:

- `usuarios`
- `productos`
- `ordenes`

---

## Evidencia de Firestore

![Firestore DB](./public/firestore.png)

---

## Tecnologías utilizadas

- React
- Vite
- Firebase Firestore
- JavaScript (ES6+)
- HTML + CSS inline

---

## Cómo ejecutar el proyecto

```bash
npm install
npm run dev

---

## Repositorio

🔗 https://github.com/Devinni4k/mini-tienda-react-firebase.git

---

Autor

Proyecto desarrollado como práctica final de React + Firebase.

---