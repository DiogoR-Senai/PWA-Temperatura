// firebaseConfig.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.1.3/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/9.1.3/firebase-database.js";

// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDrbcoYgtQOgCjr0IEjMZneODWX8iDYHdI",
  authDomain: "fir-1-96ed1.firebaseapp.com",
  databaseURL: "https://fir-1-96ed1-default-rtdb.firebaseio.com",
  projectId: "fir-1-96ed1",
  storageBucket: "fir-1-96ed1.firebasestorage.app",
  messagingSenderId: "725089655542",
  appId: "1:725089655542:web:5e7c8e9310b001ff56aad7"
};

// Inicialização do Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Exporta apenas o banco de dados
export { database };