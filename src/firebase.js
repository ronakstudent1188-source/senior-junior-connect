// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDlaz-2UbQLHJSshVzr6swQeg8LYfoMoAc",
  authDomain: "senior-junior-connect-a4742.firebaseapp.com",
  projectId: "senior-junior-connect-a4742",
  storageBucket: "senior-junior-connect-a4742.appspot.com", // ✅ corrected domain
  messagingSenderId: "184388952310",
  appId: "1:184388952310:web:f9cc433222ff5cd95f4cd7",
  measurementId: "G-EP8WXWS3R5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services you’ll use
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
