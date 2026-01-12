import { useEffect, useState } from "react";
import { db } from "../firebase"; // ✅ shared Firestore instance
import { collection, getDocs } from "firebase/firestore";

function UserList() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "users"));
        const userData = querySnapshot.docs
          .map((doc) => doc.data())
          .sort((a, b) => (a.name || "").localeCompare(b.name || ""));
        setUsers(userData);
      } catch (err) {
        console.error("Error fetching users:", err);
        setError("Failed to load users. Please check Firestore setup.");
      }
    };

    fetchUsers();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Authorized Users</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul>
        {users.map((user, index) => (
          <li key={index}>
            <strong>{user.name || "No Name"}</strong> — {user.email || "No Email"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
