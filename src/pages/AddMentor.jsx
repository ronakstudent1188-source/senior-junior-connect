import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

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

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Add Mentor</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          name="dept"
          placeholder="Department"
          value={form.dept}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          name="skill"
          placeholder="Skill"
          value={form.skill}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          name="rating"
          type="number"
          step="0.1"
          placeholder="Rating"
          value={form.rating}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          name="slots"
          type="number"
          placeholder="Slots"
          value={form.slots}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          name="badge"
          placeholder="Badge"
          value={form.badge}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          name="mentees"
          type="number"
          placeholder="Mentees"
          value={form.mentees}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Add Mentor</button>
      </form>
    </div>
  );
}

const styles = {
  page: {
    background: '#f5f5f5',
    minHeight: '100vh',
    padding: '40px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    fontFamily: 'Segoe UI, sans-serif'
  },
  title: {
    fontSize: '2rem',
    marginBottom: '20px',
    color: '#2e7d32'
  },
  form: {
    background: '#fff',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    width: '100%',
    maxWidth: '400px'
  },
  input: {
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '1rem',
    boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
  },
  button: {
    padding: '12px 16px',
    background: '#2e7d32',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'background 0.2s'
  }
};

export default AddMentor;
