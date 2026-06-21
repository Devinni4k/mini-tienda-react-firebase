import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

/*
Configuración de Firebase
*/
const firebaseConfig = {
  apiKey: "AIzaSyCnrSohdON7aFoP3U7jbaDPU7_cYkdYFs8",
  authDomain: "minitienda-5aaba.firebaseapp.com",
  projectId: "minitienda-5aaba",
  storageBucket: "minitienda-5aaba.firebasestorage.app",
  messagingSenderId: "532584562875",
  appId: "1:532584562875:web:8378d2e07b1603952fe99e",
};

/*
 Inicializamos la app de Firebase
*/
const app = initializeApp(firebaseConfig);

/*
  Conectamos Firestore a la app
*/
const db = getFirestore(app);

/*
  Exporta la base de datos para usarla en React
*/
export { db };