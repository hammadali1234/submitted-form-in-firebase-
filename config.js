import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signOut,
  deleteUser,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAJc4toJbb6-tetpL0h8OT_OdFHTmdnxWI",
  authDomain: "login-page-dfe99.firebaseapp.com",
  projectId: "login-page-dfe99",
  storageBucket: "login-page-dfe99.firebasestorage.app",
  messagingSenderId: "137647903953",
  appId: "1:137647903953:web:9e116774b93f4a8858a1f0",
  measurementId: "G-HPPHYEVQWX",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth, createUserWithEmailAndPassword, signOut, deleteUser };
