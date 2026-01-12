import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { getAuth, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import "../styles/addmentor.css"; // ✅ external CSS

function AddMentor() {
  const [form, setForm] = useState({
    name: "",
    dept: "",
    skill: "",
    rating: "",
    slots: "",
    badge: "",
    mentees: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // ✅ Write to profiles (for Homepage)
      await addDoc(collection(db, "profiles"), {
        name: form.name,
        dept: form.dept,
        skill: form.skill,
        rating: parseFloat(form.rating),
        slots: parseInt(form.slots)
      });

      // ✅ Write to leaderboard (for Leaderboard)
      await addDoc(collection(db, "leaderboard"), {
        name: form.name,
        badge: form.badge,
        rating: parseFloat(form.rating),
        mentees: parseInt(form.mentees)
      });

      alert("✅ Mentor added successfully!");
      setForm({
        name: "",
        dept: "",
        skill: "",
        rating: "",
        slots: "",
        badge: "",
        mentees: ""
      });
    } catch (error) {
      console.error("❌ Error adding mentor:", error);
    }
  };

  // 🔹 Logout for employees (since no Navbar)
 const handleLogout = async () => {
  try {
    const auth = getAuth();
    await signOut(auth);
    window.location.href = "/login";
  } catch (err) {
    console.error("Logout error:", err);
  }
};

  return (
    <div className="mentor-page">
      <div className="mentor-header">
        <h2 className="mentor-title">Add Mentor</h2>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>

      <form onSubmit={handleSubmit} className="mentor-form">
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
          className="mentor-input"
        />
        <input
          name="dept"
          placeholder="Department"
          value={form.dept}
          onChange={handleChange}
          required
          className="mentor-input"
        />
        <input
          name="skill"
          placeholder="Skill"
          value={form.skill}
          onChange={handleChange}
          required
          className="mentor-input"
        />
        <input
          name="rating"
          type="number"
          step="0.1"
          placeholder="Rating"
          value={form.rating}
          onChange={handleChange}
          required
          className="mentor-input"
        />
        <input
          name="slots"
          type="number"
          placeholder="Slots"
          value={form.slots}
          onChange={handleChange}
          required
          className="mentor-input"
        />
        <input
          name="badge"
          placeholder="Badge"
          value={form.badge}
          onChange={handleChange}
          required
          className="mentor-input"
        />
        <input
          name="mentees"
          type="number"
          placeholder="Mentees"
          value={form.mentees}
          onChange={handleChange}
          required
          className="mentor-input"
        />
        <button type="submit" className="mentor-button">Add Mentor</button>
      </form>
    </div>
  );
}

export default AddMentor;
