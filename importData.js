import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import fs from "fs";

// ✅ Your Firebase config (same as firebase.js)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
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
