
# 🚀 Senior-Junior Connect – Hosting Testing Branch

This branch represents the finalized and deployed version of the **Senior-Junior Connect** platform, focused on mentorship, role-based access, and Firebase Hosting integration.

---

## ✅ Highlights

- Integrated shared Firebase Auth across all components
- Role-based access for Students, Seniors, and Officials
- Real-time Firestore sync for profiles, requests, and sessions
- Mentor request system with status updates (pending → accepted → completed)
- Leaderboard tracking based on mentor ratings and mentee count
- Session logging and leaderboard updates on completion
- Firebase Hosting deployment tested and verified

---

## 🧪 Demo Strategy

To avoid session conflicts during testing, open **separate browser windows** for each role:

| Role     | Features                                                                 |
|----------|--------------------------------------------------------------------------|
| Student  | Browse mentors, filter by skill/department/rating, send guidance requests |
| Senior   | View incoming requests, accept/complete them, update leaderboard          |
| Official | Add new mentors, manage leaderboard entries                               |

---

## 🛠️ Tech Stack

- React.js (Frontend)
- Firebase (Auth, Firestore, Hosting)
- React Router (Navigation)
- CSS Modules (Styling)

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Login.jsx
│   ├── Home.jsx
│   ├── AddMentor.jsx
│   ├── SeniorDashboard.jsx
│   └── Leaderboard.jsx
├── firebase.js
├── App.js
└── styles/
```

---

## 🚀 Deployment

To deploy updates to Firebase Hosting:

```bash
npm run build
firebase deploy
```

---

## 🧩 Setup Instructions

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd senior-junior-connect
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Firebase:
   - Add your Firebase config to `firebase.js`
   - Enable Firestore, Auth, and Hosting in the Firebase Console

4. Run locally:
   ```bash
   npm start
   ```

---

## 📌 Branch Info

- **Branch**: `hosting-testing`
- **Status**: ✅ Stable & Deployed
- **Last Commit**:  
  `chore(deploy): completed host testing, resolved auth issues, and successfully deployed to production`
