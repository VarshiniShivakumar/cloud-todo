// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBSDB0GsjwXl0Bcp1FMBt_QKrK6HiuwR-o",
  authDomain: "cloud-todo-varshini.firebaseapp.com",
  projectId: "cloud-todo-varshini",
  storageBucket: "cloud-todo-varshini.firebasestorage.app",
  messagingSenderId: "212268367298",
  appId: "1:212268367298:web:96815530de92b8a4856a5b"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Exports
export const db = getFirestore(app);
export const auth = getAuth(app);
