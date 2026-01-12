
# 🔐 Double Authentication Progress Branch

## Overview
This branch advances the mentorship platform’s **double authentication system** while improving security in utility scripts. It ensures progressive, role‑based access control with OTP verification for officials, immediate role assignment for students, and secure handling of profile uploads via environment variables. Built for hackathon demos and recruiter‑ready hygiene, it highlights both innovation and maintainability.

---

## ✨ Features
- 🔒 **Officials**: OTP verification required before role is set
- 🚫 **Navbar hidden** until Firestore role is confirmed (prevents premature access)
- 🎓 **Students**: role saved immediately, Navbar shows after Google sign‑in
- 🔐 **AddMentor route protected** by Firestore role (employee only)
- 🛡️ **Secure refactor**: `uploadProfiles.js` now uses environment variables instead of hardcoded values

---

## 📜 Commit Saga
- **`refactor: secure uploadProfiles.js with env variables`**  
  → Migrated profile upload logic to use environment variables, eliminating hardcoded secrets.
- **`🔒 Refined double authentication flow`**  
  → Officials now require OTP verification, students gain immediate access, and routes are role‑protected.

---

## ⚙️ Setup Instructions
1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd react-crash-2024
   git checkout double-auth-progress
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
- Secure refactor of `uploadProfiles.js` removes hardcoded secrets

---

## 🗺️ Roadmap
- 📊 Add dashboards for seniors and officials
- 📧 Integrate OTP/email delivery via Firebase Functions or SendGrid
- 🛠️ Continue refining role‑based routing and secure utilities

---

## 👤 Author
**Ronak Mathur**  
B.Tech CSE @ BIT Mesra | Hackathon participant | Code Crusader 🛡️
