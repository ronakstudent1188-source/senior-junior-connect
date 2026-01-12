
# 🚀 New Addon: Applications & Utility Branch

## Overview
This branch introduces secure utilities and data‑handling add‑ons for the mentorship platform. It focuses on **safe imports, environment‑based configuration, and seed updates**, ensuring recruiter‑ready hygiene while showcasing hackathon‑level innovation.

---

## ✨ Features
- 🔒 Environment‑based configuration for safer imports (`importData.js`, `uploadProfiles.js`)
- ⚡ Updated seed script (`seed.cjs`) for streamlined data initialization
- 🛡️ Secure refactor to remove hardcoded values and enforce `.env` usage
- 🧩 Utility enhancements designed for extensibility in hackathon demos and production setups

---

## 📜 Commit Saga
- **`refactor: reintroduce safe importData.js and uploadProfiles.js using env variables`**  
  → Migrated scripts to use environment variables, eliminating hardcoded secrets.
- **`chore: update seed.cjs`**  
  → Updated seeding logic for consistent test/demo data.
- **Earlier groundwork commits**  
  → Established base utilities for addon integration.

---

## ⚙️ Setup Instructions
1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd react-crash-2024
   git checkout new-addon-applications-and-utility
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
- All sensitive values are refactored into `.env` files
- `.gitignore` ensures secrets are never committed
- Recruiter‑ready hygiene: clean commit history, safe imports, and documented setup

---

## 🗺️ Roadmap
- 📊 Extend utilities for dynamic role‑based dashboards
- 🔐 Integrate OTP/email verification for officials
- 🛠️ Add CI/CD hooks for automated seeding in hackathon demos

---

## 👤 Author
**Ronak Mathur**  
B.Tech CSE @ BIT Mesra | Hackathon participant | Code Crusader 🛡️
```
