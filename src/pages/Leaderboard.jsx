import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

function Leaderboard() {
  const [leaders, setLeaders] = useState([]);

  useEffect(() => {
    const fetchLeaders = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "leaderboard"));
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setLeaders(data);
      } catch (error) {
        console.error("Error fetching leaderboard:", error);
      }
    };

    fetchLeaders();
  }, []);

  return (
    <div style={styles.page}>
      {/* Hero Section */}
      <header style={styles.hero}>
        <h1 style={styles.heroTitle}>College Elites</h1>
        <p style={styles.heroSubtitle}>
          Celebrating top mentors and their impact
        </p>
      </header>

      {/* Grid of Seniors */}
      <div style={styles.grid}>
        {leaders.map((senior, index) => (
          <div key={senior.id} style={styles.card}>
            <div style={styles.rank}>#{index + 1}</div>
            <h3 style={styles.name}>{senior.name}</h3>
            <span style={styles.badge}>{senior.badge}</span>
            <p style={styles.meta}>
              ⭐ {senior.rating} • 👥 Mentees: {senior.mentees}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: { background: "#f5f5f5", minHeight: "100vh", padding: "20px" },
  hero: { textAlign: "center", marginBottom: "30px" },
  heroTitle: { fontSize: "2.5rem", margin: "10px 0", color: "#2e7d32" }, // emerald green
  heroSubtitle: { fontSize: "1.2rem", color: "#555" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: 20,
  },
  card: {
    background: "#fff",
    borderRadius: 12,
    padding: 20,
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    transition: "transform 0.2s",
    cursor: "pointer",
  },
  rank: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#f9a825",
    marginBottom: 8,
  }, // gold rank
  name: { margin: "8px 0 4px", fontSize: "1.2rem", color: "#333" },
  badge: {
    display: "inline-block",
    background: "#e0f2f1",
    padding: "6px 12px",
    borderRadius: 16,
    fontSize: 13,
    color: "#2e7d32",
    marginBottom: 10,
  }, // emerald badge
  meta: { fontSize: 14, color: "#666" },
};

export default Leaderboard;
