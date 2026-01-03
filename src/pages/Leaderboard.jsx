import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import "../styles/leaderboard.css"; // ✅ external CSS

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
    <div className="leaderboard-page">
      <h2 className="leaderboard-title">College Elites</h2>
      <div className="leaderboard-grid">
        {mentors.map((m) => (
          <div key={m.id} className="leaderboard-card">
            <h3 className="leaderboard-name">#{m.rank} {m.name}</h3>
            <span className="leaderboard-badge">{m.badge}</span>
            <p className="leaderboard-meta">
              ⭐ {m.rating} • 🧑‍🤝‍🧑 Mentees: {m.mentees}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Leaderboard;
