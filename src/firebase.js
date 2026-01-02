// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDlaz-2UbQLHJSshVzr6swQeg8LYfoMoAc",
  authDomain: "senior-junior-connect-a4742.firebaseapp.com",
  projectId: "senior-junior-connect-a4742",
  storageBucket: "senior-junior-connect-a4742.firebasestorage.app",
  messagingSenderId: "184388952310",
  appId: "1:184388952310:web:f9cc433222ff5cd95f4cd7",
  measurementId: "G-EP8WXWS3R5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);