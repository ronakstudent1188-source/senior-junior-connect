
# 🔒 New Feature: Refined Double Authentication Flow

## Overview
This branch introduces a **refined double authentication system** for the mentorship platform. It ensures progressive, role‑based access control with OTP verification for officials, immediate role assignment for students, and protected routes for sensitive features. Built for hackathon demos and recruiter‑ready hygiene, it highlights both innovation and security.

---

## ✨ Features
- 🛡️ **Officials**: OTP verification required before role is set
- 🚫 **Navbar hidden** until Firestore role is confirmed (prevents premature access)
- 🎓 **Students**: role saved immediately, Navbar shows after Google sign‑in
- 🔐 **AddMentor route protected** by Firestore role (employee only)
- 🎯 Progressive access: student view by default, official view unlocked only after OTP

---

## 📜 Commit Saga
- **`🔒 Refined double authentication flow`**  
  → Officials now require OTP verification, students gain immediate access, and routes are role‑protected.
- **Earlier groundwork commits**  
  → Established base authentication and Google sign‑in integration.

---

## ⚙️ Setup Instructions
1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd react-crash-2024
   git checkout new-feature
   ```
2. Create a `.env` file at project root:
   ```env
   VITE_FIREBASE_API_KEY=your-key
   VITE_FIREBASE_AUTH_DOMAIN=your-domain
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   VITE_FIREBASE_APP_ID=your-app-id
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

---

## 🛡️ Security & Hygiene
- OTP verification ensures officials cannot bypass role assignment
- Firestore role confirmation prevents premature UI access
- `.env` variables used for recruiter‑ready hygiene
- Clean commit history for easier review

---

## 🗺️ Roadmap
- 📊 Add dashboards for seniors and officials
- 🔐 Extend OTP/email verification to multiple roles
- 🛠️ Continue refining role‑based routing for production readiness

---

## 👤 Author
**Ronak Mathur**  
B.Tech CSE @ BIT Mesra | Hackathon participant | Code Crusader 🛡️
