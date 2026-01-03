import { useEffect, useState } from "react";
import { getFirestore, collection, getDocs } from "firebase/firestore";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const db = getFirestore();
      const querySnapshot = await getDocs(collection(db, "users"));
      const userData = querySnapshot.docs.map(doc => doc.data());
      setUsers(userData);
    };

    fetchUsers();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Authorized Users</h2>
      <ul>
        {users.map((user, index) => (
          <li key={index}>
            <strong>{user.name || "No Name"}</strong> — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
