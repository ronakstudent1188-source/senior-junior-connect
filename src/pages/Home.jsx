import { useState, useEffect, useMemo } from "react";
import { db } from "../firebase";
import {
  collection,
  onSnapshot,
  addDoc,
  serverTimestamp
} from "firebase/firestore";
import "../styles/home.css"; // external CSS
import { getAuth } from "firebase/auth";

function Home() {
  const [profiles, setProfiles] = useState([]);
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("All");
  const [minRating, setMinRating] = useState(0);
  const [requests, setRequests] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🔹 Load seniors (profiles) from Firestore
  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, "profiles"),
      (snapshot) => {
        const data = snapshot.docs.map((doc) => {
          const d = doc.data();
          return {
            id: doc.id,
            name: d.name ?? "Unknown",
            dept: d.dept ?? "General",
            skill: d.skill ?? "",
            rating: Number(d.rating ?? 0),
            slots: Number(d.slots ?? 0),
            uid: d.uid ?? null   // ✅ include UID from Firestore
          };
        });
        setProfiles(data);
        setLoading(false);
      },
      (err) => {
        console.error("Error fetching profiles:", err);
        setError("Could not load profiles. Check Firestore setup.");
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  // 🔹 Departments dropdown
  const departments = useMemo(() => {
    const set = new Set(profiles.map((p) => p.dept).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, [profiles]);

  // 🔹 Filter seniors by search, dept, rating
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const min = Number(minRating) || 0;
    return profiles.filter((p) => {
      const nameMatch = (p.name || "").toLowerCase().includes(q);
      const skillMatch = (p.skill || "").toLowerCase().includes(q);
      const matchesQuery = q === "" ? true : nameMatch || skillMatch;
      const matchesDept = dept === "All" ? true : p.dept === dept;
      const matchesRating = p.rating >= min;
      return matchesQuery && matchesDept && matchesRating;
    });
  }, [query, dept, minRating, profiles]);

  // 🔹 Handle request guidance
  const handleRequest = async (id) => {
    const profile = profiles.find((p) => p.id === id);
    if (!profile) return;

    const used = requests[id] || 0;
    if (used >= profile.slots) {
      alert(`No slots left for ${profile.name}. Try another senior.`);
      return;
    }

    const auth = getAuth();
    const currentUser = auth.currentUser;
    if (!currentUser) {
      alert("You must be logged in to request guidance");
      return;
    }

    try {
      // Write request into Firestore
      await addDoc(collection(db, "requests"), {
        juniorId: currentUser.uid,
        seniorId: profile.uid,   // ✅ use UID instead of id
        topic: "General Guidance",
        status: "pending",
        createdAt: serverTimestamp(),
      });

      setRequests((prev) => ({ ...prev, [id]: used + 1 }));
      alert(`Request sent to ${profile.name}!`);
    } catch (err) {
      console.error("Error sending request:", err);
      alert("Failed to send request");
    }
  };

  return (
    <div className="home-page">
      <header className="home-hero">
        <h1 className="home-heroTitle">Find Your Senior</h1>
        <p className="home-heroSubtitle">
          Guidance, mentorship, and support from the best in college
        </p>
      </header>

      {/* 🔹 Filters */}
      <div className="home-filters">
        <input
          type="text"
          placeholder="🔍 Search by name or skill"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="home-input"
        />

        <select
          value={dept}
          onChange={(e) => setDept(e.target.value)}
          className="home-select"
        >
          {departments.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        <select
          value={minRating}
          onChange={(e) => setMinRating(e.target.value)}
          className="home-select"
        >
          <option value={0}>Rating: All</option>
          <option value={4.0}>Rating: 4.0+</option>
          <option value={4.5}>Rating: 4.5+</option>
        </select>
      </div>

      {/* 🔹 Profiles grid */}
      {loading && <p className="home-empty">Loading profiles…</p>}
      {error && <p className="home-empty">{error}</p>}

      {!loading && !error && (
        <div className="home-grid">
          {filtered.length === 0 ? (
            <p className="home-empty">
              😕 No seniors match your search. Try changing filters.
            </p>
          ) : (
            filtered.map((p) => (
              <div key={p.id} className="home-card">
                <div className="home-avatar">{p.name.charAt(0)}</div>
                <h3 className="home-name">{p.name}</h3>
                <span className="home-badge">{p.dept}</span>
                <p className="home-skill">{p.skill}</p>
                <p className="home-meta">
                  ⭐ {p.rating} • 🎓 Slots:{" "}
                  {Math.max(0, p.slots - (requests[p.id] || 0))}
                </p>
                <button
                  className="home-button"
                  onClick={() => handleRequest(p.id)}
                  disabled={(requests[p.id] || 0) >= p.slots}
                >
                  {(requests[p.id] || 0) >= p.slots
                    ? "No slots left"
                    : "Request Guidance"}
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default Home;
