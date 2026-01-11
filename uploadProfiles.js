// uploadProfiles.js
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { readFileSync } from "fs";

// Paste your Firebase config here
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

// Load profiles.json
const profiles = JSON.parse(readFileSync("./profiles.json", "utf8"));

async function uploadProfiles() {
  for (const profile of profiles) {
    await addDoc(collection(db, "profiles"), profile);
    console.log(`✅ Uploaded: ${profile.name}`);
  }
  console.log("🎉 All profiles uploaded!");
}

uploadProfiles();
