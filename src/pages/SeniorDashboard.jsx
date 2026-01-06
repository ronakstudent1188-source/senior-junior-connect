import { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection,
  onSnapshot,
  updateDoc,
  doc
} from "firebase/firestore";
import "../styles/senior.css"; // optional CSS
import { getAuth, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function SeniorDashboard() {
  const [requests, setRequests] = useState([]);
  const navigate = useNavigate();

  // 🔹 Listen to requests collection
  useEffect(() => {
    const auth = getAuth();
    const currentUser = auth.currentUser;
    if (!currentUser) return; // safety check

    const unsub = onSnapshot(collection(db, "requests"), (snapshot) => {
      const data = snapshot.docs
        .map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }))
        .filter((req) => req.seniorId === currentUser.uid); // ✅ filter by senior
      setRequests(data);
    });
    return () => unsub();
  }, []);

  // 🔹 Update request status
  const handleUpdate = async (requestId, newStatus) => {
    try {
      await updateDoc(doc(db, "requests", requestId), {
        status: newStatus,
      });
      alert(`Request marked as ${newStatus}`);
    } catch (err) {
      console.error("Error updating request:", err);
      alert("Failed to update status");
    }
  };

  // 🔹 Logout for seniors (since no Navbar)
  const handleLogout = async () => {
    try {
      await signOut(getAuth());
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
              <button onClick={() => handleUpdate(req.id, "accepted")}>
                Accept
              </button>
              <button onClick={() => handleUpdate(req.id, "completed")}>
                Complete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SeniorDashboard;
