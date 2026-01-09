const admin = require("firebase-admin");
const fs = require("fs");

// Load service account key
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
 projectId: process.env.FIREBASE_PROJECT_ID
});

const db = admin.firestore();
const data = JSON.parse(fs.readFileSync("seedData.json", "utf8"));

async function seedSeniors() {
  for (const s of data.seniors) {
    const doc = {
      name: s.name,
      badge: s.badge,
      averageRating: s.averageRating,
      ratingCount: s.ratingCount,
      ratingSum: s.ratingSum,
      mentees: s.mentees
    };
    await db.collection("seniors").doc(s.id.toString()).set(doc, { merge: true });
    console.log(`Seeded senior ${s.id}: ${s.name}`);
  }
}

seedSeniors()
  .then(() => {
    console.log("Seeding complete.");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Seeding failed:", err);
    process.exit(1);
  });
