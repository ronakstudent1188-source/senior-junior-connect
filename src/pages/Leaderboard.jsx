import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";

function Leaderboard() {
  const [mentors, setMentors] = useState([]);

  useEffect(() => {
    // 🔥 Real-time listener
    const q = query(collection(db, "leaderboard"), orderBy("rating", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc, index) => ({
        id: doc.id,
        rank: index + 1,
        ...doc.data(),
      }));
      setMentors(data);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>College Elites</h2>
      <div style={styles.grid}>
        {mentors.map((m) => (
          <div key={m.id} style={styles.card}>
            <h3 style={styles.name}>#{m.rank} {m.name}</h3>
            <span style={styles.badge}>{m.badge}</span>
            <p style={styles.meta}>
              ⭐ {m.rating} • 🧑‍🤝‍🧑 Mentees: {m.mentees}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "#f5f5f5",
    minHeight: "100vh",
    padding: "40px 20px",
    fontFamily: "Segoe UI, sans-serif",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "20px",
    textAlign: "center",
    color: "#2e7d32",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: 20,
  },
  card: {
    background: "#fff",
    borderRadius: 12,
    padding: 20,
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  name: {
    fontSize: "1.2rem",
    marginBottom: "8px",
    color: "#333",
  },
  badge: {
    background: "#e0f2f1",
    padding: "4px 10px",
    borderRadius: 12,
    fontSize: 12,
    color: "#2e7d32",
  },
  meta: {
    fontSize: 14,
    color: "#666",
    marginTop: 10,
  },
};

export default Leaderboard;
