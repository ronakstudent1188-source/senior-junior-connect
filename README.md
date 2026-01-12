
# ✨ OTP UI Polish Branch

## Overview
This branch documents the attempt to integrate **Firebase Functions + SendGrid OTP delivery** into the mentorship platform. While blocked by Blaze plan requirements and v7 config migration, the work is preserved as proof of effort and exploration. It also builds on the refined double authentication flow, ensuring progressive access for students and officials.

---

## ✨ Features & Attempts
- 📧 **SendGrid OTP integration (attempted)** via Firebase Functions
- 🔒 Built on refined double authentication flow:
  - Officials require OTP verification before role is set
  - Navbar hidden until Firestore role is confirmed
  - Students gain immediate role assignment after Google sign‑in
- 🛠️ Preserved experimental work for future migration to Blaze plan

---

## 📜 Commit Saga
- **`Attempted Firebase Functions + SendGrid OTP setup`**  
  → Explored OTP delivery via SendGrid, blocked by Blaze plan and config migration. Preserved as proof of effort.
- **`🔒 Refined double authentication flow`**  
  → Officials now require OTP verification, students gain immediate access, and routes are role‑protected.

---

## ⚙️ Setup Instructions
1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd react-crash-2024
   git checkout otp-ui-polish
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
- OTP verification logic ensures officials cannot bypass role assignment
- Firestore role confirmation prevents premature UI access
- `.env` variables used for recruiter‑ready hygiene
- Preserved experimental work for future production migration

---

## 🗺️ Roadmap
- 📊 Migrate OTP delivery to Blaze plan with Firebase Functions
- 📧 Complete SendGrid integration for official OTP emails
- 🔐 Extend OTP/email verification to multiple roles
- 🛠️ Continue refining UI polish for smoother authentication flow

---

## 👤 Author
**Ronak Mathur**  
B.Tech CSE @ BIT Mesra | Hackathon participant | Code Crusader 🛡️
This README emphasizes that the branch is an **exploratory milestone**: you attempted Firebase Functions + SendGrid OTP, documented the blockers, and preserved the work. Judges see proof of effort, recruiters see security hygiene and roadmap clarity.
