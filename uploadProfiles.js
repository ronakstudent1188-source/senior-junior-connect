// uploadProfiles.js
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { readFileSync } from "fs";

// Paste your Firebase config here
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
