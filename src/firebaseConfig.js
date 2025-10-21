// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDBxPGP8hj2HBLZz6aTNMFfZvmEyD59QSs",
  authDomain: "loginnextjs-9f009.firebaseapp.com",
  projectId: "loginnextjs-9f009",
  storageBucket: "loginnextjs-9f009.firebasestorage.app",
  messagingSenderId: "980953604833",
  appId: "1:980953604833:web:56f5c42229f3061dcfcda0",
  measurementId: "G-SL7XXDLSQS"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
