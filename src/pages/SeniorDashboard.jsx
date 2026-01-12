import { useState, useEffect } from "react";
import { db, auth } from "../firebase"; // ✅ import shared auth
import {
  collection,
  onSnapshot,
  updateDoc,
  doc,
  serverTimestamp,
  addDoc,
  increment,
  query,
  where,
  getDocs
} from "firebase/firestore";
import "../styles/senior.css";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function SeniorDashboard() {
  const [requests, setRequests] = useState([]);
  const navigate = useNavigate();

  // 🔹 Listen to requests collection, filtered by logged-in senior
  useEffect(() => {
    const currentUser = auth.currentUser; // ✅ use shared auth
    if (!currentUser) return;

    const unsub = onSnapshot(collection(db, "requests"), (snapshot) => {
      const data = snapshot.docs
        .map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }))
        .filter((req) => req.seniorId === currentUser.uid);
      setRequests(data);
    });

    return () => unsub();
  }, []);

  // 🔹 Update request status with timestamps
  const handleUpdate = async (req, newStatus) => {
    try {
      const updateData = { status: newStatus };

      if (newStatus === "accepted") {
        updateData.acceptedAt = serverTimestamp();
      }

      if (newStatus === "completed") {
        updateData.completedAt = serverTimestamp();

        // ✅ Log into sessions collection
        await addDoc(collection(db, "sessions"), {
          seniorId: req.seniorId,
          juniorId: req.juniorId,
          topic: req.topic,
          requestId: req.id,
          completedAt: serverTimestamp()
        });

        // ✅ Safely update leaderboard using query
        if (req.seniorId) {
          const q = query(collection(db, "leaderboard"), where("seniorId", "==", req.seniorId));
          const snap = await getDocs(q);
          snap.forEach(async (docSnap) => {
            await updateDoc(docSnap.ref, { mentees: increment(1) });
          });
        }
      }

      // ✅ Always update request status last
      await updateDoc(doc(db, "requests", req.id), updateData);
      alert(`Request marked as ${newStatus}`);
    } catch (err) {
      console.error("Error updating request:", err);
      alert("Failed to update status");
    }
  };

  // 🔹 Logout for seniors
  const handleLogout = async () => {
    try {
      await signOut(auth); // ✅ use shared auth
      navigate("/login");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <div className="senior-dashboard">
      <div className="dashboard-header">
        <h2>Senior Dashboard</h2>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>

      {requests.length === 0 ? (
        <p>No requests yet.</p>
      ) : (
        <ul>
          {requests.map((req) => (
            <li key={req.id} className="request-card">
              <p><strong>Junior:</strong> {req.juniorId}</p>
              <p><strong>Topic:</strong> {req.topic}</p>
              <p><strong>Status:</strong> {req.status}</p>

              {req.status === "pending" && (
                <button onClick={() => handleUpdate(req, "accepted")}>
                  Accept
                </button>
              )}

              {req.status === "accepted" && (
                <button onClick={() => handleUpdate(req, "completed")}>
                  Complete
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SeniorDashboard;
