import React from "react";
import { db, ts } from "../firebase";   // db = Firestore instance, ts = serverTimestamp
import { addDoc, collection } from "firebase/firestore";

export default function RequestGuidanceButton({ juniorId, seniorId, topic = "General" }) {
  const handleRequest = async () => {
    try {
      await addDoc(collection(db, "requests"), {
        juniorId,
        seniorId,
        topic,
        status: "pending",
        createdAt: ts()
      });
      alert("Guidance request sent!");
    } catch (err) {
      console.error("Error sending request:", err);
      alert("Failed to send request");
    }
  };

  return (
    <button onClick={handleRequest}>
      Request Guidance
    </button>
  );
}
