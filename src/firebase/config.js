import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCn_ojnQw5r2WwDJTTGmnWFEohZUIqaz34",
  authDomain: "fintrack-7740a.firebaseapp.com",
  projectId: "fintrack-7740a",
  storageBucket: "fintrack-7740a.firebasestorage.app",
  messagingSenderId: "820409859869",
  appId: "1:820409859869:web:46005a6d7f6fa741ea2bf4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
