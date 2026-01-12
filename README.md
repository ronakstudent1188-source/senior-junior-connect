
# 🔗 Backend Integration Branch

## Overview
This branch integrates **mentor and profile datasets** into Firestore, laying the foundation for backend data management in the mentorship platform. It focuses on importing legacy data, preparing new datasets, and ensuring recruiter‑ready hygiene with environment‑based scripts.

---

## ✨ Features
- 📥 Imported **legacy mentor data** into Firestore using `importData.js`
- 🗂️ Added **profile datasets** for future Firestore imports
- 🔒 Secure backend integration with environment variables (no hardcoded secrets)
- ⚡ Foundation for scalable backend data handling in hackathon demos and production setups

---

## 📜 Commit Saga
- **`Imported legacy mentor data into Firestore using importData.js`**  
  → Migrated existing mentor records into Firestore for persistence and role‑based access.
- **`Added profiles datasets for future Firestore import`**  
  → Prepared new datasets to expand backend functionality.
- **Earlier groundwork commits**  
  → Established base backend integration scripts.

---

## ⚙️ Setup Instructions
1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd react-crash-2024
   git checkout backend-integration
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
- Environment variables ensure recruiter‑ready hygiene
- `.gitignore` updated to prevent accidental commits of sensitive files
- Backend scripts refactored to avoid hardcoded secrets

---

## 🗺️ Roadmap
- 📊 Expand Firestore integration with student/senior datasets
- 🔐 Add role‑based backend logic for officials and mentors
- 🛠️ Automate dataset imports via CI/CD pipelines

---

## 👤 Author
**Ronak Mathur**  
B.Tech CSE @ BIT Mesra | Hackathon participant | Code Crusader 🛡️
