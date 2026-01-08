import React from "react";
import { db } from "../firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getAuth } from "firebase/auth";

export default function RequestGuidanceButton({ seniorId, topic = "General" }) {
  const handleRequest = async () => {
    try {
      const auth = getAuth();
      const currentUser = auth.currentUser;
      if (!currentUser) {
        alert("You must be logged in to request guidance");
        return;
      }

      await addDoc(collection(db, "requests"), {
        juniorId: currentUser.uid, // ✅ fixed
        seniorId,
        topic,
        status: "pending",
        createdAt: serverTimestamp()
      });

      alert("✅ Guidance request sent!");
    } catch (err) {
      console.error("❌ Error sending request:", err);
      alert("Failed to send request");
    }
  };

  return (
    <button onClick={handleRequest} className="request-btn">
      Request Guidance
    </button>
  );
}
