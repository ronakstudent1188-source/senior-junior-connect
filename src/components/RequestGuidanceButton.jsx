import React from "react";
import { db, auth } from "../firebase"; // ✅ use shared auth instance
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

export default function RequestGuidanceButton({ seniorId, topic = "General" }) {
  const handleRequest = async () => {
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        alert("You must be logged in to request guidance");
        return;
      }

      await addDoc(collection(db, "requests"), {
        juniorId: currentUser.uid,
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
