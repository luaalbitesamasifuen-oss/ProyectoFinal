// Import Firebase
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Configuración de tu proyecto
const firebaseConfig = {
  apiKey: "AIzaSyDBQQ5i9dYTWycWCN71xMNWn3qQdnn7vFA",
  authDomain: "primer-proyecto-37d2c.firebaseapp.com",
  projectId: "primer-proyecto-37d2c",
  storageBucket: "primer-proyecto-37d2c.firebasestorage.app",
  messagingSenderId: "595510687369",
  appId: "1:595510687369:web:e6dd0c0cd2f6f1222db858"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar Firestore para usarlo en tu dashboard
export const db = getFirestore(app);