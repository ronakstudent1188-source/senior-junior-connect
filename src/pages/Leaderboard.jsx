import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { baseStyles as styles } from "../styles";  // ✅ import shared styles

function Leaderboard() {
  const [mentors, setMentors] = useState([]);

  useEffect(() => {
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

export default Leaderboard;
