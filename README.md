
# 🧩 Branch M — Mainline Integration & Cleanup

## Overview
This branch (`M`) represents a **merge alignment with `main`** and incorporates critical fixes for routing and component rendering. It ensures the mentorship platform remains stable, maintainable, and recruiter‑ready while staying hackathon‑friendly for demos.

---

## ✨ Features
- 🔄 **Merged latest changes from `main`** to keep the branch aligned with upstream development
- 🛠️ **Routing fixes** for Home and AddMentor components
- ⚡ Improved component rendering for consistent user experience
- 🧹 Cleanup and integration for safer repo hygiene

---

## 📜 Commit Saga
- **`Merge branch 'main'`**  
  → Integrated upstream changes from `main` into `M` for alignment and stability.
- **`Fix routing and component rendering for Home and AddMentor`**  
  → Corrected navigation flow and ensured components render properly.
- **Earlier groundwork commits**  
  → Established base cleanup and safe‑keep practices.

---

## ⚙️ Setup Instructions
1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd react-crash-2024
   git checkout M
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
- `.gitignore` updated to prevent accidental commits of sensitive files
- Environment variables ensure recruiter‑ready hygiene
- Clean branch history for easier review and collaboration

---

## 🗺️ Roadmap
- 📊 Add dashboards for seniors and officials
- 🔐 Extend double authentication flow into this branch
- 🛠️ Continue cleanup and refactor for production readiness

---

## 👤 Author
**Ronak Mathur**  
B.Tech CSE @ BIT Mesra | Hackathon participant | Code Crusader 🛡️
