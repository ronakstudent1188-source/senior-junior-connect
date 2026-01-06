import { useState } from "react";
import { useNavigate } from "react-router-dom";
import whitelist from "./student.json";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import "../styles/auth.css"; // ✅ external CSS

function SignupDoubleAuth() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [isOfficial, setIsOfficial] = useState(false);
  const [isSenior, setIsSenior] = useState(false); // ✅ new senior checkbox
  const [otpCode, setOtpCode] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [otpExpires, setOtpExpires] = useState(null);
  const [otpRequested, setOtpRequested] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async () => {
    const typedEmail = email.trim().toLowerCase();

    // Step 1: Check whitelist
    if (isOfficial) {
  if (!whitelist.employeeEmails.includes(typedEmail)) {
    setStatus("blocked");
    return;
  }
} else if (isSenior) {
  if (!whitelist.seniorEmails.includes(typedEmail)) {
    setStatus("blocked");
    return;
  }
} else {
  if (!whitelist.allowedEmails.includes(typedEmail)) {
    setStatus("blocked");
    return;
  }
}



    try {
      const auth = getAuth();
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);

      const user = result.user;
      const googleEmail = user.email.toLowerCase();

      // Step 2: Compare typed email with Google email
      if (typedEmail !== googleEmail) {
        setStatus("error");
        console.error("Email mismatch: typed vs Google account");
        await auth.signOut();
        return;
      }

      // Officials → generate OTP and pause
      if (isOfficial) {
        const code = Math.floor(100000 + Math.random() * 900000);
        setOtpCode(String(code));
        setOtpExpires(Date.now() + 2 * 60 * 1000); // 2 minutes
        setOtpRequested(true);
        alert(`Your OTP: ${code}`);
        return; // officials stop here, wait for OTP
      }


   // Students or Seniors → save immediately
await setDoc(doc(db, "users", user.uid), {
  email: user.email,
  name: user.displayName,
  role: isSenior ? "senior" : "student", // ✅ senior role if checked
  createdAt: serverTimestamp(),
});

console.log("User saved to Firestore:", user.email);
setStatus("allowed");

// ✅ Navigate based on role
if (isSenior) {
  navigate("/senior-dashboard"); // seniors go to their dashboard
} else {
  navigate("/home"); // students go to home
}

    } catch (error) {
      console.error("Google Auth Error:", error);
      setStatus("error");
    }
  };

  const handleVerifyOtp = async () => {
    if (Date.now() > otpExpires) {
      setStatus("error");
      alert("OTP expired. Please sign in again.");
      return;
    }
    if (otpInput !== otpCode) {
      setStatus("error");
      alert("Invalid OTP. Please try again.");
      return;
    }

    try {
      const auth = getAuth();
      const user = auth.currentUser;
      await setDoc(doc(db, "users", user.uid), {
        email: user.email,
        name: user.displayName,
        role: "employee",
        createdAt: serverTimestamp(),
      });
      setStatus("allowed");
      navigate("/addmentor");
    } catch (err) {
      console.error("Error saving official:", err);
      setStatus("error");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">🔐 Double Authentication</h2>
        <p className="auth-subtitle">
          Enter your registered email and confirm with Google
        </p>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="auth-input"
        />

        <label className="auth-checkbox">
          <input
            type="checkbox"
            checked={isOfficial}
            onChange={(e) => setIsOfficial(e.target.checked)}
          />
          I am a college official
        </label>

        <label className="auth-checkbox">
          <input
            type="checkbox"
            checked={isSenior}
            onChange={(e) => setIsSenior(e.target.checked)}
          />
          I am a senior
        </label>

        {isOfficial && otpRequested && (
          <div className="auth-otp-block">
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="Enter 6-digit OTP"
              value={otpInput}
              onChange={(e) => setOtpInput(e.target.value)}
              className="auth-input"
            />
            <button onClick={handleVerifyOtp} className="auth-button">
              Verify OTP
            </button>
            <p className="auth-note">OTP expires in 2 minutes.</p>
          </div>
        )}

        <button onClick={handleSignup} className="auth-button">
          Sign in with Google
        </button>

        {status === "blocked" && (
          <p className="auth-error">❌ Not authorized</p>
        )}
        {status === "allowed" && (
          <p className="auth-success">
            ✅ Authorized, signed in & saved to Firestore
          </p>
        )}
        {status === "error" && (
          <p className="auth-warning">
            ⚠️ Google sign‑in failed or email mismatch
          </p>
        )}
      </div>
    </div>
  );
}

export default SignupDoubleAuth;
