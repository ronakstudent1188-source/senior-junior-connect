import { useState } from "react";
import { auth, provider } from "../firebase";
import { signInWithPopup } from "firebase/auth";

function Login() {
  // Local demo state (optional, pre-backend)
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLocalLogin = (e) => {
    e.preventDefault();
    if (username && password) {
      alert(`Welcome, ${username}! You are now logged in (local demo).`);
    } else {
      alert("Please enter both username and password.");
    }
  };

  // ✅ Backend integration: Google sign-in
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      alert(`Welcome, ${user.displayName}! You are now logged in (Google).`);
      console.log("User info:", user); // Debug: see full user object in console
    } catch (error) {
      console.error("Google login failed:", error);
      alert("Google login failed. Check console for details.");
    }
  };

  return (
    <div style={styles.page}>
      {/* Hero Section */}
      <header style={styles.hero}>
        <h1 style={styles.heroTitle}>Login</h1>
        <p style={styles.heroSubtitle}>
          Access mentorship and guidance by logging in
        </p>
      </header>

      {/* Local Login Card (demo) */}
      <form style={styles.card} onSubmit={handleLocalLogin}>
        <input
          type="text"
          placeholder="👤 Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
        />
        <input
          type="password"
          placeholder="🔒 Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          Login
        </button>
      </form>

      <hr style={{ width: "100%", maxWidth: 400, margin: "20px 0" }} />

      {/* Firebase Google Login */}
      <button onClick={handleGoogleLogin} style={styles.googleButton}>
        Sign in with Google
      </button>
    </div>
  );
}

const styles = {
  page: {
    background: "#f5f5f5",
    minHeight: "100vh",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  hero: { textAlign: "center", marginBottom: "30px" },
  heroTitle: { fontSize: "2.5rem", margin: "10px 0", color: "#2e7d32" }, // emerald green
  heroSubtitle: { fontSize: "1.2rem", color: "#555" },
  card: {
    background: "#fff",
    borderRadius: 12,
    padding: 30,
    width: "100%",
    maxWidth: 400,
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  input: {
    padding: "12px 14px",
    borderRadius: 8,
    border: "1px solid #ddd",
    fontSize: "1rem",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  },
  button: {
    padding: "12px 14px",
    background: "#f9a825",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: "1rem",
    transition: "background 0.2s",
  }, // gold button
  googleButton: {
    padding: "12px 14px",
    background: "#4285F4", // Google blue
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: "1rem",
    transition: "background 0.2s",
    width: "100%",
    maxWidth: 400,
  },
};

export default Login;
