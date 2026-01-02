import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import fs from "fs";

// ✅ Your Firebase config (same as firebase.js)
const firebaseConfig = {
  apiKey: "AIzaSyDlaz-2UbQLHJSshVzr6swQeg8LYfoMoAc",
  authDomain: "senior-junior-connect-a4742.firebaseapp.com",
  projectId: "senior-junior-connect-a4742",
  storageBucket: "senior-junior-connect-a4742.appspot.com",
  messagingSenderId: "184388952310",
  appId: "1:184388952310:web:f9cc433222ff5cd95f4cd7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Load JSON file
const data = JSON.parse(fs.readFileSync("leaderboard.json", "utf8"));

async function importData() {
  for (const mentor of data) {
    try {
      await addDoc(collection(db, "leaderboard"), {
        name: mentor.name,
        badge: mentor.badge,
        rating: mentor.rating,
        mentees: mentor.mentees
      });
      console.log(`✅ Added: ${mentor.name}`);
    } catch (error) {
      console.error("❌ Error adding document:", error);
    }
  }
}

importData();
